import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useData } from "../context/DataContext";
import { useHomeLanguage } from "../context/HomeLanguageContext";

export function Portfolio() {
  const { projects } = useData();
  const { language } = useHomeLanguage();
  const zh = language === "zh";
  const [activeFilter, setActiveFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category).filter(Boolean))) as string[]];
  const visibleProjects = activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <div className="archive-page" lang={zh ? "zh-CN" : "en"}>
      <header className="archive-hero">
        <div className="ag-shell">
          <div className="archive-hero__top">
            <p className="inner-page-kicker">WORK / SELECTED SYSTEMS</p>
            <span>{String(projects.length).padStart(2, "0")} PROJECTS · CASE STUDIES</span>
          </div>
          <h1>{zh ? "把作品，写成工程证据。" : "Systems with a point of view."}</h1>
          <div className="archive-hero__bottom">
            <p>{zh ? "从知识基础设施、职业内容平台到 MCP 聚合网关：每个项目都记录真实约束、核心决策、系统边界与可验证结果。" : "A selective archive of knowledge infrastructure, product platforms, and developer tooling—each grounded in constraints, decisions, boundaries, and evidence."}</p>
            <div className="archive-filters" aria-label={zh ? "项目分类" : "Project categories"}>
              {categories.map((category) => (
                <button key={category} type="button" className={activeFilter === category ? "is-active" : ""} onClick={() => setActiveFilter(category)}>
                  {category === "All" ? (zh ? "全部作品" : "All work") : category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="ag-shell archive-list">
        {visibleProjects.map((project, index) => (
          <motion.div key={project.id} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: .45, delay: index * .06 }}>
            <Link to={`/portfolio/${project.id}`} className="archive-project-row">
              <span className="archive-project-row__index">{project.num || String(index + 1).padStart(2, "0")}</span>
              <div className="archive-project-row__image"><img src={project.thumbnailUrl || project.imageUrl} alt={project.title} /></div>
              <div className="archive-project-row__copy">
                <span className="archive-project-row__meta">{project.category || "PROJECT"} · {project.period || "IN DEVELOPMENT"}</span>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className="archive-project-row__tags">{(project.stack ?? project.tags).slice(0, 5).map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <ArrowUpRight className="archive-project-row__arrow" size={19} />
            </Link>
          </motion.div>
        ))}
        {!visibleProjects.length && <div className="missing-page">{zh ? "该分类暂无项目。" : "No projects in this category."}</div>}
      </main>
    </div>
  );
}
