import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".avif"]);
const ignoredNames = new Set([".DS_Store"]);

function parseArgs(argv) {
  const args = { apply: false, database: "data/database.sqlite", uploads: "uploads/interviews" };
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value === "--apply") args.apply = true;
    else if (value === "--source") args.source = argv[++index];
    else if (value === "--database") args.database = argv[++index];
    else if (value === "--uploads") args.uploads = argv[++index];
    else throw new Error(`Unknown argument: ${value}`);
  }
  if (!args.source) throw new Error("Missing required --source <Obsidian interview directory>");
  return args;
}

function compareNames(left, right) {
  return left.localeCompare(right, "zh-CN", { numeric: true, sensitivity: "base" });
}

function listFiles(root, predicate = () => true) {
  const files = [];
  const walk = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true }).sort((a, b) => compareNames(a.name, b.name))) {
      if (ignoredNames.has(entry.name) || entry.name.startsWith(".")) continue;
      const absolutePath = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(absolutePath);
      else if (entry.isFile() && predicate(absolutePath)) files.push(absolutePath);
    }
  };
  walk(root);
  return files;
}

function findVaultRoot(sourceRoot) {
  let current = path.resolve(sourceRoot);
  while (path.dirname(current) !== current) {
    if (path.basename(current) === "Documents") return current;
    current = path.dirname(current);
  }
  return path.dirname(path.dirname(sourceRoot));
}

function buildImageIndex(vaultRoot) {
  const byBasename = new Map();
  for (const filePath of listFiles(vaultRoot, (candidate) => IMAGE_EXTENSIONS.has(path.extname(candidate).toLowerCase()))) {
    const basename = path.basename(filePath).normalize("NFC");
    const matches = byBasename.get(basename) ?? [];
    matches.push(filePath);
    byBasename.set(basename, matches);
  }
  return byBasename;
}

function normalizeTarget(rawTarget) {
  return decodeURIComponent(rawTarget.trim().replace(/^<|>$/g, "")).normalize("NFC");
}

function resolveImage(sourceFile, rawTarget, roots, imageIndex) {
  const target = normalizeTarget(rawTarget);
  if (/^(?:https?:|data:|blob:|\/uploads\/)/i.test(target)) return { remote: target };
  const directCandidates = [
    path.resolve(path.dirname(sourceFile), target),
    path.resolve(roots.sourceRoot, target),
    path.resolve(roots.codingRoot, target),
    path.resolve(roots.vaultRoot, target),
  ];
  for (const candidate of directCandidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return { local: candidate };
  }

  const basename = path.basename(target).normalize("NFC");
  const basenameMatches = imageIndex.get(basename) ?? [];
  if (basenameMatches.length === 1) return { local: basenameMatches[0] };
  if (basenameMatches.length > 1) {
    const normalizedSuffix = target.split(/[\\/]/).filter(Boolean).join(path.sep);
    const suffixMatches = basenameMatches.filter((candidate) => candidate.endsWith(normalizedSuffix));
    if (suffixMatches.length === 1) return { local: suffixMatches[0] };

    const hashes = new Map();
    for (const candidate of basenameMatches) {
      const hash = crypto.createHash("sha256").update(fs.readFileSync(candidate)).digest("hex");
      hashes.set(hash, candidate);
    }
    if (hashes.size === 1) return { local: basenameMatches[0] };
    return { ambiguous: basenameMatches };
  }
  return { missing: target };
}

function assetDestination(sourcePath, uploadRoot) {
  const bytes = fs.readFileSync(sourcePath);
  const hash = crypto.createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  const extension = path.extname(sourcePath).toLowerCase();
  return {
    bytes,
    filename: `${hash}${extension}`,
    absolutePath: path.join(uploadRoot, `${hash}${extension}`),
    publicUrl: `/uploads/interviews/${hash}${extension}`,
  };
}

function transformMarkdown(sourceFile, content, context) {
  const referencedAssets = new Map();
  const errors = [];

  const replaceImage = (rawTarget, altText) => {
    const resolution = resolveImage(sourceFile, rawTarget, context.roots, context.imageIndex);
    if (resolution.remote) return `![${altText}](${resolution.remote})`;
    if (resolution.missing) {
      errors.push(`${sourceFile}: missing image ${resolution.missing}`);
      return `![${altText}](${rawTarget})`;
    }
    if (resolution.ambiguous) {
      errors.push(`${sourceFile}: ambiguous image ${rawTarget}\n  ${resolution.ambiguous.join("\n  ")}`);
      return `![${altText}](${rawTarget})`;
    }
    const destination = assetDestination(resolution.local, context.uploadRoot);
    referencedAssets.set(destination.filename, { sourcePath: resolution.local, ...destination });
    return `![${altText}](${destination.publicUrl})`;
  };

  let next = content.replace(/!\[\[([^\]]+)\]\]/g, (full, payload) => {
    const [targetPart, aliasPart] = payload.split("|");
    if (!IMAGE_EXTENSIONS.has(path.extname(targetPart.trim()).toLowerCase())) return full;
    const alt = aliasPart && !/^\d+(?:x\d+)?$/.test(aliasPart.trim())
      ? aliasPart.trim()
      : path.basename(targetPart.trim(), path.extname(targetPart.trim()));
    return replaceImage(targetPart, alt);
  });

  next = next.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g, (full, alt, target) => {
    if (/^(?:https?:|data:|blob:|\/uploads\/)/i.test(target)) return full;
    return replaceImage(target, alt || path.basename(target, path.extname(target)));
  });

  return { content: next, referencedAssets, errors };
}

function buildTree(directory, context) {
  const entries = fs.readdirSync(directory, { withFileTypes: true })
    .filter((entry) => !ignoredNames.has(entry.name) && !entry.name.startsWith("."))
    .sort((a, b) => compareNames(a.name, b.name));

  const nodes = [];
  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      const children = buildTree(absolutePath, context);
      if (children.length > 0) nodes.push({ title: entry.name, isFolder: true, children, sourcePath: absolutePath });
      continue;
    }
    if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== ".md") continue;
    const rawContent = fs.readFileSync(absolutePath, "utf8");
    const transformed = transformMarkdown(absolutePath, rawContent, context);
    for (const [key, asset] of transformed.referencedAssets) context.assets.set(key, asset);
    context.errors.push(...transformed.errors);
    nodes.push({
      title: path.basename(entry.name, path.extname(entry.name)),
      isFolder: false,
      content: transformed.content,
      sourcePath: absolutePath,
    });
  }
  return nodes;
}

function countTree(nodes) {
  let folders = 0;
  let documents = 0;
  for (const node of nodes) {
    if (node.isFolder) {
      folders += 1;
      const nested = countTree(node.children);
      folders += nested.folders;
      documents += nested.documents;
    } else documents += 1;
  }
  return { folders, documents };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const sourceRoot = path.resolve(args.source);
  const databasePath = path.resolve(args.database);
  const uploadRoot = path.resolve(args.uploads);
  if (!fs.existsSync(sourceRoot) || !fs.statSync(sourceRoot).isDirectory()) throw new Error(`Source directory not found: ${sourceRoot}`);
  if (!fs.existsSync(databasePath)) throw new Error(`Database not found: ${databasePath}`);

  const roots = { sourceRoot, codingRoot: path.dirname(sourceRoot), vaultRoot: findVaultRoot(sourceRoot) };
  const context = { roots, imageIndex: buildImageIndex(roots.vaultRoot), uploadRoot, assets: new Map(), errors: [] };
  const tree = buildTree(sourceRoot, context);
  const counts = countTree(tree);

  const summary = {
    mode: args.apply ? "apply" : "dry-run",
    sourceRoot,
    databasePath,
    uploadRoot,
    folders: counts.folders,
    documents: counts.documents,
    referencedLocalImages: context.assets.size,
    errors: context.errors,
  };
  console.log(JSON.stringify(summary, null, 2));
  if (context.errors.length > 0) throw new Error(`Import validation failed with ${context.errors.length} image resolution error(s)`);
  if (!args.apply) return;

  fs.mkdirSync(uploadRoot, { recursive: true });
  for (const asset of context.assets.values()) {
    if (!fs.existsSync(asset.absolutePath)) fs.writeFileSync(asset.absolutePath, asset.bytes);
  }

  const db = new Database(databasePath);
  const backupDirectory = path.join(path.dirname(databasePath), "backups");
  fs.mkdirSync(backupDirectory, { recursive: true });
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupPath = path.join(backupDirectory, `database.before-interview-import.${timestamp}.sqlite`);
  await db.backup(backupPath);

  const insert = db.prepare("INSERT INTO docs (parentId, title, isFolder, content, sortOrder) VALUES (?, ?, ?, ?, ?)");
  const insertNodes = (nodes, parentId = null) => {
    nodes.forEach((node, index) => {
      const result = insert.run(parentId, node.title, node.isFolder ? 1 : 0, node.isFolder ? null : node.content, index + 1);
      if (node.isFolder) insertNodes(node.children, Number(result.lastInsertRowid));
    });
  };
  const replaceDocs = db.transaction(() => {
    db.prepare("DELETE FROM docs").run();
    try { db.prepare("DELETE FROM sqlite_sequence WHERE name = 'docs'").run(); } catch {}
    insertNodes(tree);
  });
  replaceDocs();

  const importedCount = db.prepare("SELECT COUNT(*) AS count FROM docs").get().count;
  db.close();
  console.log(JSON.stringify({ ok: true, backupPath, importedRows: importedCount, ...counts, images: context.assets.size }, null, 2));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
