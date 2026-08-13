import { ArrowLeft, ArrowUpRight, Check, CircleDot, PackageOpen } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useHomeLanguage } from "../context/HomeLanguageContext";
import { getSkill } from "../skills";

export function SkillDetail() {
  const { slug } = useParams();
  const { language } = useHomeLanguage();
  const skill = getSkill(slug);

  if (!skill) {
    return (
      <section className="skill-detail skill-detail--missing">
        <PackageOpen size={32} strokeWidth={1.4} />
        <h1>{language === "zh" ? "没有找到这个 Skill" : "Skill not found"}</h1>
        <Link to="/#skills">{language === "zh" ? "返回 Skill 仓库" : "Back to the skill repository"}</Link>
      </section>
    );
  }

  const copy = skill[language];
  const labels = language === "zh"
    ? { back: "返回 Skill 仓库", purpose: "这个 Skill 解决什么", triggers: "何时使用", workflow: "执行流程", outputs: "交付结果", stack: "相关技术", index: "SKILL 详情" }
    : { back: "Back to Skill Repository", purpose: "What this skill solves", triggers: "When to use it", workflow: "Workflow", outputs: "Outputs", stack: "Related stack", index: "SKILL DETAIL" };

  return (
    <article className="skill-detail">
      <div className="skill-detail__shell">
        <Link className="skill-detail__back" to="/#skills"><ArrowLeft size={15} />{labels.back}</Link>

        <header className="skill-detail__hero">
          <div className="skill-detail__hero-copy">
            <span>{labels.index} / {skill.slug}</span>
            <h1>{copy.name}</h1>
            <p>{copy.description}</p>
            <div className="skill-detail__chips">
              <strong><CircleDot size={12} />{copy.status}</strong>
              <span>{copy.category}</span>
            </div>
          </div>
          <div className="skill-detail__hero-media">
            <img src={skill.image} alt="" />
            <span>{skill.slug}</span>
          </div>
        </header>

        <section className="skill-detail__purpose">
          <span>01</span>
          <div><small>{labels.purpose}</small><h2>{copy.purpose}</h2></div>
        </section>

        <div className="skill-detail__grid">
          <section className="skill-detail__panel">
            <span>02 / {labels.triggers}</span>
            <ul>{copy.triggers.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul>
          </section>
          <section className="skill-detail__panel skill-detail__panel--workflow">
            <span>03 / {labels.workflow}</span>
            <ol>{copy.workflow.map((item, index) => <li key={item}><i>{String(index + 1).padStart(2, "0")}</i><p>{item}</p></li>)}</ol>
          </section>
          <section className="skill-detail__panel">
            <span>04 / {labels.outputs}</span>
            <ul>{copy.outputs.map(item => <li key={item}><ArrowUpRight size={14} />{item}</li>)}</ul>
          </section>
        </div>

        <footer className="skill-detail__stack">
          <div className="skill-detail__stack-source"><small>{labels.stack}</small><p>LinkCV / .ai / skills / {skill.slug}</p></div>
          <div>{skill.stack.map(item => <span key={item}>{item}</span>)}</div>
        </footer>
      </div>
    </article>
  );
}
