import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

const DEFAULT_HOST = "root@8.153.147.78";
const DEFAULT_DATABASE = "data/database.sqlite";
const REMOTE_UPLOAD_ROOT = "/opt/personal-portfolio/shared/uploads";

function parseArgs(argv) {
  const args = { apply: false, host: DEFAULT_HOST, database: DEFAULT_DATABASE };
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value === "--apply") args.apply = true;
    else if (value === "--host") args.host = argv[++index];
    else if (value === "--database") args.database = argv[++index];
    else throw new Error(`Unknown argument: ${value}`);
  }
  return args;
}

function ssh(host, command, encoding = "utf8") {
  return execFileSync(
    "ssh",
    [
      "-i",
      path.join(process.env.HOME, ".ssh/codex_remote"),
      "-o",
      "IdentitiesOnly=yes",
      "-o",
      "BatchMode=yes",
      host,
      command,
    ],
    { encoding, maxBuffer: 32 * 1024 * 1024 },
  );
}

function extractLocalUploads(posts) {
  const references = new Set();
  const pattern = /\/uploads\/[^\s)"'>]+/g;
  for (const post of posts) {
    for (const field of [post.snippet ?? "", post.content ?? ""]) {
      for (const match of field.matchAll(pattern)) references.add(match[0].split(/[?#]/, 1)[0]);
    }
  }
  return [...references].sort();
}

function resolveUploadPath(reference) {
  const relativePath = reference.replace(/^\/uploads\//, "");
  if (!relativePath || relativePath.includes("..") || path.isAbsolute(relativePath)) {
    throw new Error(`Unsafe upload path: ${reference}`);
  }
  return {
    localPath: path.resolve("uploads", relativePath),
    remotePath: path.posix.join(REMOTE_UPLOAD_ROOT, relativePath),
  };
}

function shellQuote(value) {
  return `'${value.replaceAll("'", `'\\''`)}'`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const databasePath = path.resolve(args.database);
  if (!fs.existsSync(databasePath)) throw new Error(`Database not found: ${databasePath}`);

  const rawPosts = ssh(args.host, "curl -fsS http://127.0.0.1:31001/api/posts");
  const posts = JSON.parse(rawPosts);
  if (!Array.isArray(posts)) throw new Error("Production /api/posts did not return an array");

  const requiredColumns = ["id", "title", "snippet", "date", "readTime", "content", "category", "sortOrder"];
  for (const post of posts) {
    for (const column of requiredColumns) {
      if (!(column in post)) throw new Error(`Production post ${post.id ?? "unknown"} is missing ${column}`);
    }
  }

  const uploadReferences = extractLocalUploads(posts);
  const summary = {
    mode: args.apply ? "apply" : "dry-run",
    host: args.host,
    databasePath,
    posts: posts.length,
    localUploadReferences: uploadReferences.length,
    titles: posts.map((post) => post.title),
  };
  console.log(JSON.stringify(summary, null, 2));
  if (!args.apply) return;

  const uploadFiles = uploadReferences.map((reference) => {
    const locations = resolveUploadPath(reference);
    const bytes = ssh(args.host, `cat -- ${shellQuote(locations.remotePath)}`, null);
    if (!Buffer.isBuffer(bytes) || bytes.length === 0) throw new Error(`Empty production upload: ${reference}`);
    return { ...locations, bytes };
  });

  const db = new Database(databasePath);
  const backupDirectory = path.join(path.dirname(databasePath), "backups");
  fs.mkdirSync(backupDirectory, { recursive: true });
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupPath = path.join(backupDirectory, `database.before-blog-sync.${timestamp}.sqlite`);
  await db.backup(backupPath);

  const insert = db.prepare(`
    INSERT INTO posts (id, title, snippet, date, readTime, content, category, sortOrder)
    VALUES (@id, @title, @snippet, @date, @readTime, @content, @category, @sortOrder)
  `);
  const replacePosts = db.transaction(() => {
    db.prepare("DELETE FROM posts").run();
    for (const post of posts) insert.run(post);
    try {
      db.prepare("UPDATE sqlite_sequence SET seq = ? WHERE name = 'posts'").run(Math.max(0, ...posts.map((post) => Number(post.id))));
    } catch {}
  });
  replacePosts();
  db.close();

  for (const file of uploadFiles) {
    fs.mkdirSync(path.dirname(file.localPath), { recursive: true });
    fs.writeFileSync(file.localPath, file.bytes);
  }

  console.log(JSON.stringify({ ok: true, backupPath, importedPosts: posts.length, copiedUploads: uploadFiles.length }, null, 2));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
