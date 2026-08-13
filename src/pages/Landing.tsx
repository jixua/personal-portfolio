import { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Github, Mail } from "lucide-react";
import { Link } from "react-router-dom";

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

const practiceAreas = [
  {
    number: "01",
    title: "Backend Engineering",
    description: "Java, Spring Boot, MySQL, Redis, business modeling, and production service design.",
  },
  {
    number: "02",
    title: "Distributed Systems",
    description: "Messaging, multi-level caching, consistency, recovery, and real-time data pipelines.",
  },
  {
    number: "03",
    title: "Applied AI",
    description: "RAG, MCP, retrieval evaluation, CLI tooling, and practical AI engineering workflows.",
  },
];

const innovationRows = [
  ["LinkRag", "Portfolio CMS", "RAG Evaluation", "LinkRag"],
  ["Distributed Systems", "Java Services", "AI Tooling", "Redis Caching"],
];

const capabilityHighlights = [
  {
    title: "Backend Systems",
    description: "Java services, data modeling, caching, messaging, and production reliability.",
  },
  {
    title: "Applied AI",
    description: "RAG infrastructure, retrieval evaluation, MCP tooling, and practical AI workflows.",
  },
  {
    title: "Product Engineering",
    description: "Maintainable full-stack products that turn working knowledge into useful software.",
  },
];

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

export function Landing() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "JIXU SYSTEMS — Backend, Distributed Systems & AI";
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <div className="ag-page ag-clone">
      <section className="ag-hero">
        <div className="ag-shell ag-hero__content">
          <div className="ag-pill-line"><span />Backend · Distributed Systems · AI<span /></div>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            I turn complex ideas<br /><em>into reliable systems.</em>
          </motion.h1>
          <p>Java backend engineer building distributed systems, AI-powered products, and<br />developer tools that stay clear, maintainable, and ready to scale.</p>
          <div className="ag-hero__actions">
            <Link to="/portfolio" className="ag-btn ag-btn--primary">Explore My Work</Link>
            <Link to="/blog" className="ag-btn ag-btn--ghost">Read My Notes</Link>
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
        <div className="ag-discover"><span />Explore My Stack<span /></div>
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
              <span className="home-section-label">ENGINEERING PRACTICE</span>
              <h2>Building reliable systems<br />for real-world complexity.</h2>
              <p>I design Java services, distributed data flows, and AI-powered platforms—turning complex business problems into dependable software.</p>
            </motion.div>
          </div>

          <div className="home-practice__grid">
            {practiceAreas.map((item, index) => (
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

      <section id="selected-work" className="home-capability-gallery">
        <div className="home-capability-gallery__divider"><span /><strong>Discover Capabilities</strong><span /></div>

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
                <Link to="/">Homepage</Link>
              </div>
            </div>

            <Link to="/portfolio" className="home-innovation-launcher" aria-label="Explore selected projects">
              <span className="home-innovation-launcher__idle">View Projects <ArrowUpRight size={22} strokeWidth={1.5} /></span>
              <span className="home-innovation-launcher__tiles" aria-hidden="true">
                {innovationRows.map((row, rowIndex) => (
                  <span className={`home-innovation-row ${rowIndex === 1 ? "is-reverse" : ""}`} key={rowIndex}>
                    {[...row, ...row].map((item, itemIndex) => <span className="home-innovation-tile" key={`${item}-${itemIndex}`}>{item}</span>)}
                  </span>
                ))}
              </span>
            </Link>
          </div>

          <div className="home-capability-column">
            <Link to="/portfolio" className="home-featured-system" aria-label="Explore LinkRag project">
              <span className="home-featured-system__inner">
                <span className="home-featured-system__image">
                  <img
                    src="/assets/figma-home/linkrag-pixel-oil-hero-v3.png"
                    alt="Abstract pixel-oil archive landscape representing LinkRag knowledge retrieval"
                  />
                  <span aria-hidden="true" />
                </span>
                <span className="home-featured-system__copy">
                  <strong>LinkRag</strong>
                  <small>Enterprise knowledge infrastructure from ingestion to dependable retrieval.</small>
                </span>
              </span>
            </Link>

            <Link to="/portfolio" className="home-capability-carousel" aria-label="View all engineering capabilities">
              <span className="home-capability-carousel__track">
                {[...capabilityHighlights, ...capabilityHighlights].map((item, index) => (
                  <span className="home-capability-slide" key={`${item.title}-${index}`}>
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </span>
                ))}
              </span>
              <span className="home-capability-carousel__reveal">View All Projects <ArrowUpRight size={20} strokeWidth={1.5} /></span>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
