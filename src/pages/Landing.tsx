import { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Github, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useHomeLanguage } from "../context/HomeLanguageContext";
import { useData } from "../context/DataContext";
import { knowledgeDocs as fallbackKnowledgeDocs, projects as fallbackProjects } from "../data";
import { skillDefinitions } from "../skills";

const SOURCE = "https://template-agenta.vercel.app";
const DEVICON_SOURCE = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons";

type Capability = {
  name: string;
  icon?: string;
};

const capabilityRows: Capability[][] = [
  [
    { name: "Java", icon: "java" },
    { name: "Python", icon: "python" },
    { name: "JavaScript", icon: "javascript" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Go", icon: "go" },
    { name: "Rust", icon: "rust" },
    { name: "Kotlin", icon: "kotlin" },
    { name: "C++", icon: "cplusplus" },
  ],
  [
    { name: "Spring Boot", icon: "spring" },
    { name: "React", icon: "react" },
    { name: "Node.js", icon: "nodejs" },
    { name: "MySQL", icon: "mysql" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Redis", icon: "redis" },
    { name: "Docker", icon: "docker" },
    { name: "Kubernetes", icon: "kubernetes" },
  ],
];

const homeCopy = {
  en: {
    title: "I turn complex ideas",
    titleAccent: "into reliable systems.",
    heroDescription: <>Java backend engineer building distributed systems, AI-powered products, and<br />developer tools that stay clear, maintainable, and ready to scale.</>,
    exploreWork: "Explore My Work",
    readNotes: "Read My Notes",
    exploreStack: "Explore My Stack",
    practiceLabel: "ENGINEERING PRACTICE",
    practiceTitle: <>Building reliable systems<br />for real-world complexity.</>,
    practiceDescription: "I design Java services, distributed data flows, and AI-powered platforms—turning complex business problems into dependable software.",
    practiceAreas: [
      { number: "01", title: "Backend Engineering", description: "Java, Spring Boot, MySQL, Redis, business modeling, and production service design." },
      { number: "02", title: "Distributed Systems", description: "Messaging, multi-level caching, consistency, recovery, and real-time data pipelines." },
      { number: "03", title: "Applied AI", description: "RAG, MCP, retrieval evaluation, CLI tooling, and practical AI engineering workflows." },
    ],
    discoverCapabilities: "Knowledge & Writing",
    contentIndexTitle: "Notes from learning, building, and thinking.",
    contentIndexDescription: "A compact index for technical writing and an interview knowledge system that stays easy to explore.",
    homepage: "Homepage",
    interviewLabel: "INTERVIEW KNOWLEDGE MAP",
    interviewTitle: "Explore the system behind the answers.",
    interviewDescription: "Move from domains to questions, then open the complete note library.",
    interviewCta: "Explore notes",
    articleLabel: "LATEST TECHNICAL NOTE",
    articleFallbackTitle: "Engineering notes, from evidence to decisions.",
    articleFallbackDescription: "Short records of architecture choices, debugging paths, and lessons worth retrieving.",
    articleCta: "Read article",
    libraryLabel: "CONTENT LIBRARY",
    libraryTitle: "A growing archive of connected knowledge.",
    libraryDescription: "Browse writing, interview notes, and reusable engineering workflows from one place.",
    libraryCta: "Open writing hub",
    libraryStats: ["Articles", "Interview notes", "Skills"],
    howLabel: "Selected Projects",
    howTitle: "Systems shaped by real constraints",
    howDescription: "Three projects, from architecture decisions to production outcomes",
    processCta: "View all projects",
    floatingLabel: "LINKSPEC SKILL SCENARIOS",
    floatingTitle: <>Build reusable skills.</>,
    floatingTitleLabel: "Build reusable skills.",
    floatingDescription: "Reusable LinkCV skills spanning decisions, implementation, verification, and release.",
  },
  zh: {
    title: "将复杂想法",
    titleAccent: "构建为可靠系统。",
    heroDescription: <>专注 Java 后端、分布式系统与 AI 产品，<br />将复杂问题转化为清晰、可靠的软件。</>,
    exploreWork: "查看作品",
    readNotes: "阅读笔记",
    exploreStack: "探索技术栈",
    practiceLabel: "工程实践",
    practiceTitle: <>化解复杂问题<br />构建可靠系统。</>,
    practiceDescription: "专注 Java 服务、分布式数据流与 AI 平台设计，将复杂业务转化为清晰、可靠、可演进的软件系统。",
    practiceAreas: [
      { number: "01", title: "后端工程", description: "使用 Java、Spring Boot、MySQL 与 Redis 构建生产级服务。" },
      { number: "02", title: "分布式系统", description: "聚焦消息、缓存、一致性、恢复与实时数据链路。" },
      { number: "03", title: "AI 工程", description: "实践 RAG、MCP、检索评估、CLI 工具与 AI 工程落地。" },
    ],
    discoverCapabilities: "知识与写作",
    contentIndexTitle: "记录学习，也整理思考。",
    contentIndexDescription: "集中浏览技术文章与面经知识体系，让零散知识保持清晰、可探索。",
    homepage: "主页",
    interviewLabel: "面经知识地图",
    interviewTitle: "从知识域进入具体问题。",
    interviewDescription: "按领域浏览问题关系，再进入完整面经知识库。",
    interviewCta: "探索面经",
    articleLabel: "最新技术文章",
    articleFallbackTitle: "从工程证据到技术决策。",
    articleFallbackDescription: "记录架构选择、排障过程与值得复用的实践。",
    articleCta: "阅读文章",
    libraryLabel: "内容索引",
    libraryTitle: "持续生长的知识档案。",
    libraryDescription: "统一浏览技术文章、面经笔记与可复用工程工作流。",
    libraryCta: "进入内容中心",
    libraryStats: ["技术文章", "面经条目", "工程 Skill"],
    howLabel: "精选项目",
    howTitle: "在真实约束中构建系统",
    howDescription: "三个项目，从架构决策到生产结果",
    processCta: "查看全部项目",
    floatingLabel: "LINKSPEC SKILL 场景",
    floatingTitle: <>沉淀可复用的 Skill。</>,
    floatingTitleLabel: "沉淀可复用的 Skill。",
    floatingDescription: "源自 LinkCV 真实研发流程，覆盖决策、实现、验证与发布。",
  },
} as const;

const processImages = [
  "/assets/agenta-source/human-step.jpg",
  "/assets/agenta-source/astronot-step.png",
  "/assets/agenta-source/flower-step.png",
] as const;

function Marquee({ items, reverse = false }: { items: Capability[]; reverse?: boolean }) {
  return (
    <div className={`ag-marquee ${reverse ? "is-reverse" : ""}`}>
      <div>
        {[...items, ...items, ...items].map((item, index) => (
          <span key={`${item.name}-${index}`}>
            {item.icon && (
              <img
                src={`${DEVICON_SOURCE}/${item.icon}/${item.icon}-original.svg`}
                alt=""
                aria-hidden="true"
                onError={(event) => { event.currentTarget.style.display = "none"; }}
              />
            )}
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function countKnowledgeLeaves(nodes: typeof fallbackKnowledgeDocs): number {
  return nodes.reduce((total, node) => total + (node.isFolder ? countKnowledgeLeaves(node.children ?? []) : 1), 0);
}

export function Landing() {
  const { language } = useHomeLanguage();
  const { projects, posts, docs } = useData();
  const copy = homeCopy[language];
  const featuredProjects = (projects.length ? projects : fallbackProjects).slice(0, 3);
  const knowledgeTree = docs.length ? docs : fallbackKnowledgeDocs;
  const knowledgeDomains = knowledgeTree.slice(0, 4);
  const knowledgeCount = countKnowledgeLeaves(knowledgeTree);
  const latestPost = posts[0];

  useEffect(() => {
    const previousTitle = document.title;
    const previousLanguage = document.documentElement.lang;
    document.title = "JIXU SYSTEMS — Backend, Distributed Systems & AI";
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    return () => {
      document.title = previousTitle;
      document.documentElement.lang = previousLanguage;
    };
  }, [language]);

  return (
    <div className="ag-page ag-clone" lang={language === "zh" ? "zh-CN" : "en"}>
      <section className="ag-hero">
        <div className="ag-shell ag-hero__content">
          <div className="ag-pill-line"><span />Backend · Distributed Systems · AI<span /></div>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            {copy.title}<br /><em>{copy.titleAccent}</em>
          </motion.h1>
          <p>{copy.heroDescription}</p>
          <div className="ag-hero__actions">
            <Link to="/portfolio" className="ag-btn ag-btn--primary">{copy.exploreWork}</Link>
            <Link to="/blog" className="ag-btn ag-btn--ghost">{copy.readNotes}</Link>
          </div>
        </div>
        <div className="ag-marquees">
          <Marquee items={capabilityRows[0]} />
          <Marquee items={capabilityRows[1]} reverse />
        </div>
        <div className="ag-shell ag-human-frame ag-hover-surface">
          <img
            className="ag-orange-hover-image"
            src={`${SOURCE}/human.jpeg`}
            onError={(event) => { event.currentTarget.src = "/assets/agenta-human-augmentation.png"; }}
            alt="JIXU SYSTEMS engineering workspace"
          />
          <span className="ag-orange-hover-wash" aria-hidden="true" />
        </div>
        <div className="ag-discover"><span />{copy.exploreStack}<span /></div>
      </section>

      <section id="engineering-practice" className="home-practice">
        <div className="home-section-shell">
          <div className="home-practice__intro">
            <motion.div
              className="home-practice__portrait home-media-hover"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src="/assets/figma-home/engineering-raw-1.png" alt="Pixel portrait illustrating engineering practice" />
              <span aria-hidden="true" />
            </motion.div>

            <motion.div
              className="home-practice__copy"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="home-section-label">{copy.practiceLabel}</span>
              <h2>{copy.practiceTitle}</h2>
              <p>{copy.practiceDescription}</p>
            </motion.div>
          </div>

          <div className="home-practice__grid">
            {copy.practiceAreas.map((item, index) => (
              <motion.article
                className="home-practice-card"
                key={item.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <span>{item.number}</span>
                <img src="/assets/figma-home/engineering-trend.svg" alt="" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="content-index" className="home-capability-gallery">
        <div className="home-capability-gallery__divider"><span /><strong>{copy.discoverCapabilities}</strong><span /></div>

        <div className="home-capability-gallery__heading">
          <h2>{copy.contentIndexTitle}</h2>
          <p>{copy.contentIndexDescription}</p>
        </div>

        <motion.div
          className="home-capability-canvas"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-110px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="home-capability-column">
            <div className="home-profile-panel">
              <img src="/assets/figma-home/work-raw-2.jpeg" alt="JIXU SYSTEMS profile" />
              <div className="home-profile-panel__actions">
                <a href="https://github.com/jixua" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={24} strokeWidth={1.7} /></a>
                <a href="mailto:jixu0090@gmail.com" aria-label="Email"><Mail size={24} strokeWidth={1.7} /></a>
                <Link to="/">{copy.homepage}</Link>
              </div>
            </div>

            <Link to="/interview" className="home-knowledge-map" aria-label={copy.interviewCta}>
              <span className="home-content-card__eyebrow"><BookOpen size={14} />{copy.interviewLabel}<b>{String(knowledgeCount).padStart(2, "0")}</b></span>
              <span className="home-knowledge-map__intro"><strong>{copy.interviewTitle}</strong><small>{copy.interviewDescription}</small></span>
              <span className="home-knowledge-map__tree">
                {knowledgeDomains.map((domain, index) => (
                  <span className="home-knowledge-map__node" key={domain.id}>
                    <i>{String(index + 1).padStart(2, "0")}</i><b>{domain.title}</b><small>{countKnowledgeLeaves([domain])}</small><ArrowUpRight size={15} />
                  </span>
                ))}
              </span>
              <span className="home-content-card__cta">{copy.interviewCta}<ArrowUpRight size={17} /></span>
            </Link>
          </div>

          <div className="home-capability-column">
            <Link to={latestPost ? `/blog/read?id=${latestPost.id}` : "/blog"} className="home-latest-note" aria-label={copy.articleCta}>
              <span className="home-latest-note__inner">
                <span className="home-latest-note__image">
                  <img src="/assets/figma-home/quiet-signal/quiet-signal-anime-v1.webp" alt="Abstract pixel-oil editorial landscape" />
                  <span>{copy.articleLabel}</span>
                </span>
                <span className="home-latest-note__copy">
                  <small>{latestPost?.category || latestPost?.tag || "ENGINEERING NOTE"} · {latestPost?.readTime || "6 MIN"}</small>
                  <strong>{latestPost?.title || copy.articleFallbackTitle}</strong>
                  <p>{latestPost?.snippet || copy.articleFallbackDescription}</p>
                  <span>{copy.articleCta}<ArrowUpRight size={16} /></span>
                </span>
              </span>
            </Link>

            <Link to="/blog" className="home-content-library" aria-label={copy.libraryCta}>
              <span className="home-content-card__eyebrow"><BookOpen size={14} />{copy.libraryLabel}<b>INDEX / 01</b></span>
              <span className="home-content-library__main">
                <strong>{copy.libraryTitle}</strong>
                <small>{copy.libraryDescription}</small>
              </span>
              <span className="home-content-library__stats">
                {[posts.length, knowledgeCount, skillDefinitions.length].map((value, index) => (
                  <i key={copy.libraryStats[index]}><b>{String(value).padStart(2, "0")}</b><small>{copy.libraryStats[index]}</small></i>
                ))}
              </span>
              <span className="home-content-library__cta">{copy.libraryCta}<ArrowUpRight size={16} /></span>
            </Link>
          </div>
        </motion.div>
      </section>

      <section id="how-it-works" className="home-process-section">
        <div className="ag-shell">
          <div className="home-source-heading">
            <div className="home-source-heading__eyebrow"><span />{copy.howLabel}<span /></div>
            <h2>{copy.howTitle}</h2>
            <p>{copy.howDescription}</p>
          </div>

          <div className="home-process-grid">
            {featuredProjects.map((project, index) => {
              const projectTags = (project.stack?.length ? project.stack : project.tags).slice(0, 3);
              const image = project.thumbnailUrl || (projects.length ? project.imageUrl : processImages[index]) || processImages[index];
              return (
              <motion.article
                className="home-process-card"
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-90px" }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={`/portfolio/${project.id}`} className="home-process-card__link" aria-label={`${language === "zh" ? "查看项目" : "View project"} ${project.title}`}>
                  <div className="home-process-card__media">
                    <img src={image} alt={project.title} onError={(event) => { event.currentTarget.src = processImages[index]; }} />
                    <span className="home-process-card__stat"><small>{project.category || "Project"}</small><strong>{project.num || `0${index + 1}`}</strong></span>
                  </div>
                  <div className="home-process-card__body">
                    <span className="home-process-card__number">{project.num || `0${index + 1}`}<i /></span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul>{projectTags.map((item) => <li key={item}><CheckCircle2 size={12} />{item}</li>)}</ul>
                    <span className="home-process-card__action">{language === "zh" ? "查看项目" : "View project"}<ArrowUpRight size={14} /></span>
                  </div>
                </Link>
                {index < featuredProjects.length - 1 && <ArrowRight className="home-process-card__connector" size={16} />}
              </motion.article>
              );
            })}
          </div>

          <div className="home-process-progress"><span /><strong /><span /></div>
          <Link className="home-process-cta" to="/portfolio">{copy.processCta}<ArrowRight size={16} /></Link>
        </div>
      </section>

      <section id="skills" className="home-floating-notes">
        <div className="home-floating-notes__panel">
          <div className="home-floating-notes__heading">
            <span>{copy.floatingLabel}</span>
            <h2>{copy.floatingTitle}</h2>
            <p>{copy.floatingDescription}</p>
          </div>

          <div className="home-floating-notes__window" aria-label={copy.floatingTitleLabel}>
            {[0, 1, 2].map((columnIndex) => {
              const skills = skillDefinitions.filter((_, skillIndex) => skillIndex % 3 === columnIndex);
              return (
                <div className={`home-floating-notes__column is-column-${columnIndex + 1}`} key={columnIndex}>
                  <div className="home-floating-notes__track">
                    {[...skills, ...skills].map((skill, index) => {
                      const card = skill[language];
                      const isLoopCopy = index >= skills.length;
                      return (
                      <Link
                        className="home-floating-note-card"
                        to={`/skills/${skill.slug}`}
                        aria-label={`${language === "zh" ? "查看 Skill" : "View Skill"}: ${card.name}`}
                        aria-hidden={isLoopCopy ? "true" : undefined}
                        tabIndex={isLoopCopy ? -1 : undefined}
                        key={`${skill.slug}-${index}`}
                      >
                        <span className="home-floating-note-card__index">SK-{String(skillDefinitions.indexOf(skill) + 1).padStart(2, "0")}</span>
                        <h3>{card.name}</h3>
                        <p>{card.description}</p>
                        <div>
                          <img src={skill.image} alt="" />
                          <span><strong>{card.category}</strong><small>{card.status} · {skill.stack.slice(0, 2).join(" / ")}</small></span>
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </div>
                      </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
