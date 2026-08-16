import { motion } from "motion/react";
import { ArrowUpRight, Pin } from "lucide-react";
import { Link } from "react-router-dom";
import { useData } from "../context/DataContext";
import { useHomeLanguage } from "../context/HomeLanguageContext";
import { PortfolioHeroElement } from "../components/PortfolioHeroElement";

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
        </div>

        <div className="archive-hero__element">
          <PortfolioHeroElement
            title={zh ? "以系统，" : "Systems with a"}
            titleLine2={zh ? "表达观点。" : "point of view."}
            description={zh ? "从知识检索到职业平台与开发者基础设施，每个项目都把经验带入下一次实践。" : "From knowledge retrieval to career platforms and developer infrastructure, each project carries lessons into the next."}
            washImage="https://images.unsplash.com/photo-1685013640715-8701bbaa2207?q=80&w=2198&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            primaryImage="https://images.unsplash.com/photo-1746467364902-ab40952e33fe?q=80&w=1131&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            secondaryImage="https://images.unsplash.com/photo-1578301978018-3005759f48f7?q=80&w=1144&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            primaryAlt="Featured artwork"
            secondaryAlt="Abstract artwork"
            primaryHref={projects[0] ? `/portfolio/${projects[0].id}` : "/portfolio"}
            secondaryHref={projects[1] ? `/portfolio/${projects[1].id}` : "/portfolio"}
            primaryLabel={zh ? "浏览项目" : "Explore projects"}
            secondaryLabel={zh ? "查看全部" : "See all work"}
          />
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
