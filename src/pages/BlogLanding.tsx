import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown, ChevronRight, Search } from "lucide-react";
import { useData } from "../context/DataContext";
import { useHomeLanguage } from "../context/HomeLanguageContext";
import type { BlogPost, DocNode } from "../data";

const coverImages = [
  "/assets/agenta-source/human-use-case.jpg",
  "/assets/figma-home/quiet-signal/quiet-signal-anime-v1.webp",
  "/assets/figma-home/tidal-memory/tidal-memory-pixel-oil-v2.webp",
];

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
    heroTitle: <>写下我的思考。<br />留下可复习的知识。</>,
    heroDescription: "博客记录工程观点，面经整理问题、知识领域与值得反复回看的思考。",
    heroMode: "两种阅读方式，一套内容系统。",
    selected: "篇精选",
    loadingWriting: "正在加载精选文章…",
    readArticle: "阅读文章",
    noPosts: "暂时还没有已发布的博客文章。",
    viewAllWriting: "查看全部文章",
    questions: "题目",
    domains: "领域",
    reviewed: "已复习",
    bookmarks: "收藏",
    viewKnowledgeMap: "视图：知识图谱",
    openLibrary: "打开知识库",
    directory: "目录",
    searchNotes: "搜索面经",
    recentSets: "最近集合",
    knowledgeMap: "知识图谱",
    autoLayout: "自动布局",
    notes: "篇笔记",
    interviewNote: "面经笔记",
    graphHint: <>悬停 → 高亮关系<br /><span>点击 → 更新预览</span></>,
    noNotes: "暂无可用的面经笔记。",
    selectedNote: "当前笔记",
    selectedFallback: "面经笔记",
    noteEmpty: "打开完整笔记，查看问题、解释和关联概念。",
    coreQuestion: "核心问题",
    centralTradeoff: "这个主题背后的核心权衡是什么？",
    revealAnswer: "展开答案 →",
    conceptLinks: "关联概念",
    coreConcept: "核心概念",
    systems: "系统",
    tradeoffs: "权衡",
    practice: "实践",
    notePreview: "笔记预览",
    previewEmpty: "此处连接真实面经内容；切换图谱节点后，预览会同步更新。",
    openFullNote: "打开完整笔记",
    selectPreview: "选择一篇笔记进行预览。",
    interactionModel: "交互方式",
    browseTitle: "展开目录",
    browseDescription: "无需离开当前页面，即可浏览知识领域与问题集合。",
    expandCollapse: "展开 / 收起",
    graphTitle: "关联知识",
    graphDescription: "悬停查看相关概念，点击后同步更新右侧预览。",
    hoverClick: "悬停 / 点击",
    fullNoteTitle: "完整笔记",
    fullNoteDescription: "通过明确的入口进入完整面经阅读与复习体验。",
    openDetail: "查看详情 ↗",
    homepagePreview: "在首页理解知识体系，同时把完整的阅读体验留给面经详情页。",
    exploreNotes: "探索面经知识库",
    routeBlogTitle: "完整阅读一个观点。",
    routeBlogDescription: "通过视觉主题、内容摘要与清晰路径，阅读一篇完整的工程文章。",
    browseArticles: "浏览全部文章",
    routeNotesTitle: "探索相互连接的知识。",
    routeNotesDescription: "使用目录、概念图谱和聚焦预览进行持续复习。",
    openInterviewLibrary: "打开面经知识库",
    keepReading: "持续阅读，持续连接。",
    ctaDescription: "博客解释工程决策，面经让知识始终可检索。",
    startReading: "开始阅读",
  } : {
    heroTitle: <>What I write.<br />What I keep for review.</>,
    heroDescription: "Blog posts document engineering ideas. Interview notes organize the questions, knowledge areas, and reflections I want to revisit.",
    heroMode: "Two views, one writing system.",
    selected: "SELECTED",
    loadingWriting: "Loading selected writing…",
    readArticle: "READ ARTICLE",
    noPosts: "No published blog posts yet.",
    viewAllWriting: "VIEW ALL WRITING",
    questions: "QUESTIONS",
    domains: "DOMAINS",
    reviewed: "REVIEWED",
    bookmarks: "BOOKMARKS",
    viewKnowledgeMap: "VIEW: KNOWLEDGE MAP",
    openLibrary: "OPEN LIBRARY",
    directory: "DIRECTORY",
    searchNotes: "Search notes",
    recentSets: "RECENT SETS",
    knowledgeMap: "KNOWLEDGE MAP",
    autoLayout: "AUTO LAYOUT",
    notes: "notes",
    interviewNote: "Interview note",
    graphHint: <>HOVER → highlight relations<br /><span>CLICK → update preview</span></>,
    noNotes: "No interview notes available.",
    selectedNote: "SELECTED NOTE",
    selectedFallback: "INTERVIEW NOTE",
    noteEmpty: "Open the complete note to review the question, explanation, and related concepts.",
    coreQuestion: "CORE QUESTION",
    centralTradeoff: "What is the central trade-off behind this topic?",
    revealAnswer: "Reveal answer →",
    conceptLinks: "CONCEPT LINKS",
    coreConcept: "Core concept",
    systems: "Systems",
    tradeoffs: "Trade-offs",
    practice: "Practice",
    notePreview: "NOTE PREVIEW",
    previewEmpty: "This preview is connected to the existing interview-note content and updates whenever a different node is selected.",
    openFullNote: "OPEN FULL NOTE",
    selectPreview: "Select a note to preview it.",
    interactionModel: "Interaction model",
    browseTitle: "Directory expanded",
    browseDescription: "Scan domains and question sets without leaving the homepage.",
    expandCollapse: "EXPAND / COLLAPSE",
    graphTitle: "Graph relationship",
    graphDescription: "Hover highlights related concepts; click updates the preview.",
    hoverClick: "HOVER / CLICK",
    fullNoteTitle: "Full note",
    fullNoteDescription: "A deliberate action opens the complete notes experience.",
    openDetail: "OPEN DETAIL ↗",
    homepagePreview: "A homepage preview: rich enough to understand the system, restrained enough to preserve the full interview-notes product.",
    exploreNotes: "EXPLORE INTERVIEW NOTES",
    routeBlogTitle: "Read a complete argument.",
    routeBlogDescription: "Long-form engineering writing with a visual premise, summary, and clear reading path.",
    browseArticles: "BROWSE ALL ARTICLES",
    routeNotesTitle: "Explore connected knowledge.",
    routeNotesDescription: "A directory, concept map, and focused preview designed for repeated review.",
    openInterviewLibrary: "OPEN INTERVIEW LIBRARY",
    keepReading: "Keep reading. Keep connecting.",
    ctaDescription: "Blog posts explain the decisions. Interview notes keep the knowledge retrievable.",
    startReading: "START READING",
  };
  const leaves = useMemo(() => flattenDocs(docs), [docs]);
  const [selectedId, setSelectedId] = useState<string>();
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!selectedId && leaves[0]) setSelectedId(leaves[0].id);
  }, [leaves, selectedId]);

  useEffect(() => {
    if (docs.length && expanded.size === 0) {
      setExpanded(new Set(docs.slice(0, 2).map((node) => node.id)));
    }
  }, [docs, expanded.size]);

  const selected = leaves.find((doc) => doc.id === selectedId) ?? leaves[0];
  const featuredPosts = posts.slice(0, 3);
  const normalizedQuery = query.trim().toLowerCase();
  const searchResults = normalizedQuery
    ? leaves.filter((doc) => `${doc.trail.join(" ")} ${doc.title} ${plainText(doc.content)}`.toLowerCase().includes(normalizedQuery)).slice(0, 8)
    : [];
  const graphNodes = leaves.slice(0, 5);
  const domainCount = docs.filter((node) => node.isFolder).length;
  const selectedIndex = Math.max(0, leaves.findIndex((doc) => doc.id === selected?.id));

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
      </header>

      <section className="writing-blog" id="blog">
        <div className="writing-shell">
          <div className="writing-section-head">
            <div>
              <p className="writing-kicker">BLOG / SELECTED STORIES</p>
              <h2>{zh ? "精选三篇，不堆砌卡片。" : "A short list, not a wall of cards."}</h2>
              <p>{zh ? "每次展示三篇近期文章：以清晰的视觉主题、核心观点和阅读理由组织内容。" : "Three recent essays at a time — each with a visual premise, a clear argument, and one reason to keep reading."}</p>
            </div>
            <span className="writing-count">{String(featuredPosts.length).padStart(2, "0")} {ui.selected}</span>
          </div>

          <div className="writing-posts">
            {loading ? (
              <div className="writing-empty">{ui.loadingWriting}</div>
            ) : featuredPosts.length ? featuredPosts.map((post, index) => (
              <Link key={post.id} to={`/blog/read?id=${post.id}`} className="writing-post">
                <div className="writing-post__cover">
                  <img src={coverImages[index % coverImages.length]} alt="" />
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
            <span>{zh ? "全部文章仍可按主题、系统和年份检索。" : "The archive remains searchable by topic, system, and year."}</span>
            <Link to="/blog/read">{ui.viewAllWriting} <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </section>

      <section className="writing-interview" id="interview">
        <div className="writing-shell">
          <div className="writing-interview__head">
            <div>
              <p className="writing-kicker">INTERVIEW NOTES / LIVE EXPLORER</p>
              <h2>{zh ? <>可探索的知识目录，<br />不再是文章卡片墙。</> : <>A directory you can explore,<br />not another article grid.</>}</h2>
              <p>{zh ? "浏览目录树与知识关系，先预览选中笔记，再进入完整面经知识库。" : "Browse the tree, follow concept relationships, and preview a selected note before opening the complete knowledge base."}</p>
            </div>
            <div><span>{String(leaves.length).padStart(2, "0")} {ui.questions}</span><span>{String(domainCount).padStart(2, "0")} {ui.domains}</span></div>
          </div>

          <div className="notes-window">
            <div className="notes-window__bar">
              <div className="notes-window__lights"><i /><i /><i /></div>
              <strong>JIXU NOTES&nbsp; / &nbsp;Interview Knowledge Base</strong>
              <span>SEARCH&nbsp;&nbsp;⌘K</span>
            </div>
            <div className="notes-stats">
              <div><strong>{leaves.length}</strong><small>{ui.questions}</small></div>
              <div><strong>{domainCount}</strong><small>{ui.domains}</small></div>
              <div><strong>{Math.min(42, leaves.length)}</strong><small>{ui.reviewed}</small></div>
              <div><strong>{Math.min(12, leaves.length)}</strong><small>{ui.bookmarks}</small></div>
              <span>{ui.viewKnowledgeMap}</span>
              <Link to={selected ? `/interview/read?id=${selected.id}` : "/interview/read"}>{ui.openLibrary} <ArrowUpRight size={12} /></Link>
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

              <div className="notes-graph">
                <div className="notes-graph__label"><span>{ui.knowledgeMap}</span><button type="button">{ui.autoLayout}</button></div>
                {leaves.length ? (
                  <div className="notes-graph__canvas">
                    <button type="button" className="knowledge-node knowledge-node--root"><i />Backend Map<small>{leaves.length} {ui.notes}</small></button>
                    <div className="knowledge-level knowledge-level--domains">
                      {docs.filter((node) => node.isFolder).slice(0, 3).map((node) => (
                        <button type="button" className="knowledge-node" key={node.id} onClick={() => setExpanded((current) => new Set([...current, node.id]))}><i />{node.title}<small>{flattenDocs(node.children ?? []).length} {ui.notes}</small></button>
                      ))}
                    </div>
                    <div className="knowledge-level knowledge-level--notes">
                      {graphNodes.slice(0, 3).map((doc) => (
                        <button type="button" key={doc.id} className={`knowledge-node ${selected?.id === doc.id ? "is-active" : ""}`} onClick={() => selectDoc(doc)}><i />{doc.title}<small>{doc.trail.at(-1) || ui.interviewNote}</small></button>
                      ))}
                    </div>
                    <div className="knowledge-level knowledge-level--notes last">
                      {graphNodes.slice(3, 5).map((doc) => (
                        <button type="button" key={doc.id} className={`knowledge-node ${selected?.id === doc.id ? "is-active" : ""}`} onClick={() => selectDoc(doc)}><i />{doc.title}<small>{doc.trail.at(-1) || ui.interviewNote}</small></button>
                      ))}
                    </div>
                    <div className="notes-graph__hint">{ui.graphHint}</div>
                  </div>
                ) : <div className="writing-empty">{ui.noNotes}</div>}
              </div>

              <aside className="notes-preview">
                <label>{ui.selectedNote}</label>
                {selected ? <>
                  <span className="notes-preview__domain">{selected.trail.at(-1) || ui.selectedFallback}</span>
                  <h3>{selected.title}</h3>
                  <p>{plainText(selected.content).slice(0, 116) || ui.noteEmpty}</p>
                  <label>{ui.coreQuestion}</label>
                  <div className="notes-preview__question">{ui.centralTradeoff}<small>{ui.revealAnswer}</small></div>
                  <label>{ui.conceptLinks}</label>
                  <div className="notes-preview__chips"><span>{ui.coreConcept}</span><span>{selected.trail.at(-1) || ui.systems}</span><span>{ui.tradeoffs}</span><span>{ui.practice}</span></div>
                  <label>{ui.notePreview}</label>
                  <p>{plainText(selected.content).slice(116, 310) || ui.previewEmpty}</p>
                  <Link className="notes-preview__open" to={`/interview/read?id=${selected.id}`}>{ui.openFullNote} <ArrowUpRight size={16} /></Link>
                </> : <div className="writing-empty">{ui.selectPreview}</div>}
              </aside>
            </div>
          </div>

          <p className="writing-interaction-label">{ui.interactionModel}</p>
          <div className="writing-states">
            <article><small>01 / BROWSE</small><h3>{ui.browseTitle}</h3><p>{ui.browseDescription}</p><span>{ui.expandCollapse}</span></article>
            <article className="is-active"><small>02 / SELECT</small><h3>{ui.graphTitle}</h3><p>{ui.graphDescription}</p><span>{ui.hoverClick}</span></article>
            <article><small>03 / OPEN</small><h3>{ui.fullNoteTitle}</h3><p>{ui.fullNoteDescription}</p><span>{ui.openDetail}</span></article>
          </div>
          <div className="writing-section-foot"><span>{ui.homepagePreview}</span><Link to={selected ? `/interview/read?id=${selected.id}` : "/interview/read"}>{ui.exploreNotes} <ArrowUpRight size={14} /></Link></div>
        </div>
      </section>

      <section className="writing-routes">
        <div className="writing-shell">
          <p className="writing-kicker">ONE CONTENT CENTER / TWO READING MODES</p>
          <h2>{zh ? "选择适合问题的阅读方式。" : "Choose the format that fits the question."}</h2>
          <p>{zh ? "博客用于展开观点，面经用于关联复习。" : "Essays for arguments. Interview notes for connected review."}</p>
          <div>
            <a href="#blog"><small>01 / BLOG</small><h3>{ui.routeBlogTitle}</h3><p>{ui.routeBlogDescription}</p><span>{ui.browseArticles} <ArrowUpRight size={15} /></span></a>
            <a href="#interview" className="is-cyan"><small>02 / INTERVIEW NOTES</small><h3>{ui.routeNotesTitle}</h3><p>{ui.routeNotesDescription}</p><span>{ui.openInterviewLibrary} <ArrowUpRight size={15} /></span></a>
          </div>
          <div className="writing-cta"><div><small>WRITING IS A SYSTEM FOR THINKING</small><h2>{ui.keepReading}</h2><p>{ui.ctaDescription}</p></div><a href="#top">{ui.startReading} <ArrowUpRight size={15} /></a></div>
        </div>
      </section>
    </div>
  );
}
