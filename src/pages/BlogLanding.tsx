import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown, ChevronRight, Search } from "lucide-react";
import { useData } from "../context/DataContext";
import { useHomeLanguage } from "../context/HomeLanguageContext";
import type { BlogPost, DocNode } from "../data";
import { OrbitSphere } from "../components/OrbitSphere";
import { MarkdownRenderer } from "../components/MarkdownRenderer";
import { fallbackBlogCover, getBlogCover } from "../blogCovers";

type LeafDoc = DocNode & { trail: string[] };

function flattenDocs(nodes: DocNode[] = [], trail: string[] = []): LeafDoc[] {
  return nodes.flatMap((node) =>
    node.isFolder
      ? flattenDocs(node.children ?? [], [...trail, node.title])
      : [{ ...node, trail }],
  );
}

function plainText(markdown = "") {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`\-[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function postCategory(post: BlogPost) {
  return post.category || post.tag || "ENGINEERING NOTE";
}

function displayReadTime(value: string) {
  return value || "6 MIN";
}

function TreeBranch({
  node,
  depth,
  selectedId,
  expanded,
  onToggle,
  onSelect,
}: {
  node: DocNode;
  depth: number;
  selectedId?: string;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  onSelect: (node: DocNode) => void;
}) {
  const open = expanded.has(node.id);
  if (!node.isFolder) {
    return (
      <button
        type="button"
        className={`writing-tree__row ${selectedId === node.id ? "is-active" : ""}`}
        style={{ paddingLeft: 14 + depth * 14 }}
        onClick={() => onSelect(node)}
      >
        <span className="writing-tree__dot" />
        <span>{node.title}</span>
      </button>
    );
  }

  return (
    <div>
      <button
        type="button"
        className="writing-tree__row writing-tree__folder"
        style={{ paddingLeft: 8 + depth * 14 }}
        onClick={() => onToggle(node.id)}
        aria-expanded={open}
      >
        {open ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
        <span>{node.title}</span>
        <small>{flattenDocs(node.children ?? []).length}</small>
      </button>
      {open && node.children?.map((child) => (
        <TreeBranch
          key={child.id}
          node={child}
          depth={depth + 1}
          selectedId={selectedId}
          expanded={expanded}
          onToggle={onToggle}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export function BlogLanding() {
  const { posts, docs, loading } = useData();
  const { language } = useHomeLanguage();
  const zh = language === "zh";
  const ui = zh ? {
    heroTitle: <>阅读工程实践。<br />连接可复习的知识。</>,
    heroDescription: "通过博客理解工程观点，通过面经梳理问题、知识领域与可持续复习的内容。",
    heroMode: "两种阅读方式，一个知识入口。",
    selected: "篇博客",
    loadingWriting: "正在加载博客文章…",
    readArticle: "阅读文章",
    noPosts: "暂时还没有已发布的博客文章。",
    viewAllWriting: "查看全部博客",
    notesCount: "篇笔记",
    domains: "领域",
    directory: "目录",
    searchNotes: "搜索面经",
    recentSets: "最近集合",
    noNotes: "暂无可用的面经笔记。",
    currentArticle: "当前文章",
  } : {
    heroTitle: <>Engineering in practice.<br />Knowledge worth keeping.</>,
    heroDescription: "Use blog posts to understand engineering ideas, and interview notes to explore questions, knowledge areas, and reviewable concepts.",
    heroMode: "Two reading modes, one knowledge entry point.",
    selected: "BLOG POSTS",
    loadingWriting: "Loading blog posts…",
    readArticle: "READ ARTICLE",
    noPosts: "No published blog posts yet.",
    viewAllWriting: "VIEW ALL BLOG POSTS",
    notesCount: "NOTES",
    domains: "DOMAINS",
    directory: "DIRECTORY",
    searchNotes: "Search notes",
    recentSets: "RECENT SETS",
    noNotes: "No interview notes available.",
    currentArticle: "CURRENT ARTICLE",
  };
  const leaves = useMemo(() => flattenDocs(docs), [docs]);
  const [selectedId, setSelectedId] = useState<string>();
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const hasInitializedExpanded = useRef(false);

  useEffect(() => {
    if (!selectedId && leaves[0]) setSelectedId(leaves[0].id);
  }, [leaves, selectedId]);

  useEffect(() => {
    if (docs.length && !hasInitializedExpanded.current) {
      hasInitializedExpanded.current = true;
      setExpanded(new Set(docs.slice(0, 2).map((node) => node.id)));
    }
  }, [docs]);

  const selected = leaves.find((doc) => doc.id === selectedId) ?? leaves[0];
  const featuredPosts = posts.slice(0, 3);
  const normalizedQuery = query.trim().toLowerCase();
  const searchResults = normalizedQuery
    ? leaves.filter((doc) => `${doc.trail.join(" ")} ${doc.title} ${plainText(doc.content)}`.toLowerCase().includes(normalizedQuery)).slice(0, 8)
    : [];
  const domainCount = docs.filter((node) => node.isFolder).length;

  const selectDoc = (doc: DocNode) => {
    setSelectedId(doc.id);
    setQuery("");
  };

  return (
    <div className="writing-page">
      <header className="writing-hero" id="top">
        <div className="writing-shell">
          <p className="writing-kicker">WRITING / BLOG + INTERVIEW NOTES</p>
          <div className="writing-hero__grid">
            <h1>{ui.heroTitle}</h1>
            <p>{ui.heroDescription}</p>
          </div>
          <div className="writing-hero__actions">
            <a href="#blog" className="writing-pill is-dark">01&nbsp;&nbsp; BLOG</a>
            <a href="#interview" className="writing-pill">02&nbsp;&nbsp; INTERVIEW NOTES</a>
            <span>{ui.heroMode}</span>
          </div>
        </div>
        <OrbitSphere />
      </header>

      <section className="writing-blog" id="blog">
        <div className="writing-shell">
          <div className="writing-section-head">
            <div>
              <p className="writing-kicker">BLOG / RECENT POSTS</p>
              <h2>{zh ? "阅读我的博客。" : "Read my blog."}</h2>
              <p>{zh ? "这里展示近期发布的三篇博客，内容涵盖工程实践中的主题、观点与关键问题。" : "These recent posts introduce topics, perspectives, and key questions from engineering practice."}</p>
            </div>
            <span className="writing-count">{String(featuredPosts.length).padStart(2, "0")} {ui.selected}</span>
          </div>

          <div className="writing-posts">
            {loading ? (
              <div className="writing-empty">{ui.loadingWriting}</div>
            ) : featuredPosts.length ? featuredPosts.map((post, index) => (
              <Link key={post.id} to={`/blog/read?id=${post.id}`} className="writing-post">
                <div className="writing-post__cover">
                  <img
                    src={getBlogCover(post)}
                    alt={`${post.title} 封面插画`}
                    onError={(event) => { event.currentTarget.src = fallbackBlogCover; }}
                  />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="writing-post__copy">
                  <small>{postCategory(post).toUpperCase()} · {displayReadTime(post.readTime).toUpperCase()}</small>
                  <h3>{post.title}</h3>
                  <p>{post.snippet}</p>
                  <div><span>{ui.readArticle}</span><ArrowUpRight size={17} /></div>
                </div>
              </Link>
            )) : (
              <div className="writing-empty">{ui.noPosts}</div>
            )}
          </div>

          <div className="writing-section-foot">
            <span>{zh ? "更多博客可按主题、系统和年份继续浏览。" : "Browse more blog posts by topic, system, or year."}</span>
            <Link to="/blog/read">{ui.viewAllWriting} <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </section>

      <section className="writing-interview" id="interview">
        <div className="writing-shell">
          <div className="writing-interview__head">
            <div>
              <p className="writing-kicker">INTERVIEW NOTES / LIVE EXPLORER</p>
              <h2>{zh ? <>按目录浏览，<br />直接阅读面经。</> : <>Browse interview notes<br />by category.</>}</h2>
              <p>{zh ? "从左侧目录选择一篇面经，在页面中直接阅读完整内容。" : "Choose a note from the directory and read the complete content in place."}</p>
            </div>
            <div><span>{String(leaves.length).padStart(2, "0")} {ui.notesCount}</span><span>{String(domainCount).padStart(2, "0")} {ui.domains}</span></div>
          </div>

          <div className="notes-window">
            <div className="notes-window__bar">
              <div className="notes-window__lights"><i /><i /><i /></div>
              <strong>JIXU NOTES&nbsp; / &nbsp;Interview Knowledge Base</strong>
              <span>SEARCH&nbsp;&nbsp;⌘K</span>
            </div>
            <div className="notes-workspace">
              <aside className="writing-tree">
                <label>{ui.directory}</label>
                <div className="writing-tree__search">
                  <Search size={14} />
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={ui.searchNotes} />
                </div>
                <div className="writing-tree__scroll">
                  {normalizedQuery ? searchResults.map((doc) => (
                    <button key={doc.id} type="button" className="writing-tree__row" onClick={() => selectDoc(doc)}>
                      <span className="writing-tree__dot" /><span>{doc.title}</span>
                    </button>
                  )) : docs.map((node) => (
                    <TreeBranch key={node.id} node={node} depth={0} selectedId={selected?.id} expanded={expanded} onToggle={(id) => setExpanded((current) => { const next = new Set(current); next.has(id) ? next.delete(id) : next.add(id); return next; })} onSelect={selectDoc} />
                  ))}
                </div>
                <div className="writing-tree__sets"><label>{ui.recentSets}</label><span>Spring Backend</span><span>Platform Engineering</span><span>AI Infra</span></div>
              </aside>

              <article className="notes-article">
                {selected ? <>
                  <div className="notes-article__header">
                    <span>{ui.currentArticle}</span>
                    <small>{selected.trail.join(" / ")}</small>
                    <h3>{selected.title}</h3>
                  </div>
                  <MarkdownRenderer className="notes-article__markdown reading-markdown" content={selected.content} />
                </> : <div className="writing-empty">{ui.noNotes}</div>}
              </article>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
