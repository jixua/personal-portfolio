import { motion } from "motion/react";
import { ArrowUpRight, BookOpen, Code2, Layers3, Pin } from "lucide-react";
import { Link } from "react-router-dom";
import { useData } from "../context/DataContext";
import { useHomeLanguage } from "../context/HomeLanguageContext";

export function Portfolio() {
  const { projects } = useData();
  const { language } = useHomeLanguage();
  const zh = language === "zh";

  return (
    <div className="archive-page" lang={zh ? "zh-CN" : "en"}>
      <header className="archive-hero">
        <div className="ag-shell">
          <div className="archive-hero__top">
            <p className="inner-page-kicker">WORK / PORTFOLIO</p>
            <span>{String(projects.length).padStart(2, "0")} PROJECTS · CASE STUDIES</span>
          </div>
          <div className="archive-hero__layout">
            <div className="archive-hero__copy">
              <h1>{zh ? <><span>以系统，</span><span>表达观点。</span></> : "Systems with a point of view."}</h1>
              <p>{zh ? "从知识检索到职业平台与开发者基础设施，每个项目都把经验带入下一次实践。" : "From knowledge retrieval to career platforms and developer infrastructure, each project carries lessons into the next."}</p>
            </div>
            <aside className="archive-hero__summary" aria-label={zh ? "项目概览" : "Project overview"}>
              <div className="archive-hero__count">
                <span>{zh ? "项目" : "PROJECTS"}</span>
                <strong>{String(projects.length).padStart(2, "0")}</strong>
              </div>
              <div className="archive-hero__capabilities">
                <span>{zh ? "能力范围" : "CAPABILITIES"}</span>
                <div>
                  <p><BookOpen size={24} strokeWidth={1.6} /><strong>{zh ? <>知识<br />基础设施</> : <>Knowledge<br />Infrastructure</>}</strong></p>
                  <p><Layers3 size={24} strokeWidth={1.6} /><strong>{zh ? <>产品<br />平台</> : <>Product<br />Platform</>}</strong></p>
                  <p><Code2 size={24} strokeWidth={1.6} /><strong>{zh ? <>开发者<br />基础设施</> : <>Developer<br />Infrastructure</>}</strong></p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </header>

      <section className="archive-story" aria-labelledby="archive-story-title">
        <div className="ag-shell">
          <h2 id="archive-story-title" className="inner-page-kicker archive-story__label">PROJECT MAP / CONNECTED WORK</h2>

          <div className="archive-story__track">
            {projects.map((project, index) => (
              <motion.div
                className="archive-story__item"
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: .55, delay: Math.min(index * .08, .28) }}
              >
                <Link to={`/portfolio/${project.id}`} className="archive-story__card" aria-label={`${project.title} — ${zh ? "查看项目" : "View project"}`}>
                  <span className="archive-story__pin" aria-hidden="true"><Pin size={21} fill="currentColor" /></span>
                  <div className="archive-story__media">
                    <img src={project.thumbnailUrl || project.imageUrl} alt="" />
                    <strong>{project.num || String(index + 1).padStart(2, "0")}</strong>
                  </div>
                  <div className="archive-story__copy">
                    <span>{project.category || "PROJECT"} · {project.period || "ONGOING"}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div>
                      <small>{(project.stack ?? project.tags).slice(0, 2).join(" / ")}</small>
                      <ArrowUpRight size={17} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
