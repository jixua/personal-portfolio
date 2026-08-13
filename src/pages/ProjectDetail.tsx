import { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { MarkdownRenderer } from "../components/MarkdownRenderer";
import { useData } from "../context/DataContext";
import { useHomeLanguage } from "../context/HomeLanguageContext";
import type { ProjectFeature } from "../data";

function isFeatureObject(value: unknown): value is ProjectFeature {
  return Boolean(value && typeof value === "object" && "title" in value);
}

function validUrl(value?: string) {
  return Boolean(value?.trim() && value !== "#");
}

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { projects } = useData();
  const { language } = useHomeLanguage();
  const zh = language === "zh";
  const project = projects.find((item) => item.id === id);
  const currentIndex = projects.findIndex((item) => item.id === id);
  const nextProject = currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  if (!project) return <div className="missing-page"><p>{zh ? "项目未找到" : "Project not found"}</p><Link to="/portfolio">{zh ? "返回作品" : "Back to work"}</Link></div>;

  const overview = project.overview || project.longDescription || project.description;
  const stack = project.stack ?? project.tags;
  const features = project.features ?? [];
  const links = [
    validUrl(project.link) ? { label: zh ? "访问项目" : "Live project", href: project.link!, Icon: ExternalLink } : null,
    validUrl(project.github) ? { label: zh ? "源码仓库" : "Repository", href: project.github!, Icon: Github } : null,
  ].filter(Boolean) as { label: string; href: string; Icon: typeof Github }[];

  return (
    <motion.div className="case-study-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .45 }}>
      <header className="case-study-hero">
        <div className="ag-shell">
          <Link className="case-back" to="/portfolio"><ArrowLeft size={15} />{zh ? "返回全部作品" : "Back to all work"}</Link>
          <div className="case-study-hero__meta"><span>PROJECT {project.num || String(currentIndex + 1).padStart(2, "0")}</span><span>{project.category || "SYSTEM"}</span><span>{project.period || "ONGOING"}</span></div>
          <h1>{project.title}</h1>
          <p>{project.subtitle || project.description}</p>
          {links.length > 0 && <div className="case-study-hero__actions">{links.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer">{label}<Icon size={14} /></a>)}</div>}
        </div>
      </header>

      <div className="ag-shell case-cover"><img src={project.imageUrl} alt={project.title} /></div>

      <section className="ag-shell case-summary">
        <div><p className="inner-page-kicker">01 / CONTEXT</p><h2>{zh ? "为什么构建" : "Why it exists"}</h2></div>
        <div className="case-summary__content">
          <p>{overview}</p>
          <dl className="case-facts">
            {project.role && <div><dt>{zh ? "我的角色" : "Role"}</dt><dd>{project.role}</dd></div>}
            {project.period && <div><dt>{zh ? "项目周期" : "Period"}</dt><dd>{project.period}</dd></div>}
            <div><dt>{zh ? "核心栈" : "Core stack"}</dt><dd>{stack.slice(0, 5).join(" · ")}</dd></div>
          </dl>
        </div>
      </section>

      {features.length > 0 && <section className="case-features">
        <div className="ag-shell">
          <div className="case-section-heading"><p className="inner-page-kicker">02 / SYSTEM EVIDENCE</p><h2>{zh ? "核心能力与工程决策" : "Capabilities and decisions"}</h2></div>
          <div className="case-feature-list">{features.map((feature, index) => {
            const item = isFeatureObject(feature) ? feature : { title: feature, detail: "", doc: "" };
            return <article className="case-feature-row" key={`${item.title}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.detail}</p>{validUrl(item.doc) ? <a href={item.doc} target="_blank" rel="noreferrer" aria-label={zh ? "查看证据" : "View evidence"}><ArrowUpRight size={16} /></a> : <i />}</article>;
          })}</div>
        </div>
      </section>}

      {project.detail?.trim() && <section className="ag-shell case-narrative"><div><p className="inner-page-kicker">03 / DEEP DIVE</p><h2>{zh ? "实现细节" : "Implementation detail"}</h2></div><MarkdownRenderer className="reading-markdown" content={project.detail} /></section>}

      <section className="ag-shell case-stack"><p className="inner-page-kicker">STACK / TOOLS</p><div>{stack.map((item) => <span key={item}>{item}</span>)}</div></section>

      {nextProject && nextProject.id !== project.id && <Link className="next-case" to={`/portfolio/${nextProject.id}`}><div className="ag-shell"><span>{zh ? "下一个项目" : "Next project"}</span><h2>{nextProject.title}</h2><ArrowRight size={26} /></div></Link>}
    </motion.div>
  );
}
