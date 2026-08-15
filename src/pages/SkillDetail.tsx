import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CircleDot,
  Clipboard,
  Copy,
  Eye,
  PackageOpen,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useParams } from "react-router-dom";
import { useHomeLanguage } from "../context/HomeLanguageContext";
import { getSkill, type SkillCopy } from "../skills";

function createSkillMarkdown(slug: string, copy: SkillCopy) {
  const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");
  const steps = copy.workflow.map((item, index) => `${index + 1}. ${item}`).join("\n");

  return `---\nname: ${slug}\ndescription: ${copy.summary}\n---\n\n# ${copy.name}\n\n${copy.description}\n\n## Purpose\n\n${copy.purpose}\n\n## When to use\n\n${list(copy.triggers)}\n\n## Workflow\n\n${steps}\n\n## Outputs\n\n${list(copy.outputs)}\n`;
}

export function SkillDetail() {
  const { slug } = useParams();
  const { language } = useHomeLanguage();
  const skill = getSkill(slug);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewOpen]);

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
    ? {
        back: "返回 Skill 仓库",
        purpose: "这个 Skill 能做什么",
        triggers: "何时使用",
        workflow: "如何完成任务",
        outputs: "你会获得",
        stack: "相关技术",
        index: "SKILL 详情",
        preview: "预览效果",
        copy: "一键复制 Skill",
        copied: "已复制，可直接使用",
        copyFailed: "复制失败，请重试",
        overview: "能力概览",
        overviewTitle: "从真实问题出发，交付可以复核的结果。",
        overviewDescription: "这不是一段静态说明，而是一套可直接调用的工作方式。",
        previewTitle: "Skill 效果预览",
        previewDescription: "用一个典型场景，看看它如何从输入走到交付。",
        input: "输入场景",
        process: "执行中",
        result: "最终交付",
        close: "关闭预览",
        ready: "READY TO USE",
        readyTitle: "把这套能力带进你的工作流。",
        readyDescription: "复制后粘贴到 Agent 的 Skill 目录，即可按相同流程执行。",
      }
    : {
        back: "Back to Skill Repository",
        purpose: "What this skill does",
        triggers: "When to use it",
        workflow: "How it works",
        outputs: "What you get",
        stack: "Related stack",
        index: "SKILL DETAIL",
        preview: "Preview outcome",
        copy: "Copy Skill",
        copied: "Copied and ready to use",
        copyFailed: "Copy failed. Try again",
        overview: "CAPABILITY OVERVIEW",
        overviewTitle: "Start with a real problem. Finish with reviewable evidence.",
        overviewDescription: "More than static documentation, this is a reusable way of working.",
        previewTitle: "Skill outcome preview",
        previewDescription: "See how a typical input moves through the workflow to a concrete result.",
        input: "Input",
        process: "In progress",
        result: "Delivered",
        close: "Close preview",
        ready: "READY TO USE",
        readyTitle: "Bring this capability into your workflow.",
        readyDescription: "Copy it into your Agent Skill directory and run the same process whenever you need it.",
      };

  const copySkill = async () => {
    const markdown = createSkillMarkdown(skill.slug, copy);
    try {
      await navigator.clipboard.writeText(markdown);
      setCopyState("copied");
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = markdown;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const didCopy = document.execCommand("copy");
        textarea.remove();
        setCopyState(didCopy ? "copied" : "failed");
      } catch {
        setCopyState("failed");
      }
    }
    window.setTimeout(() => setCopyState("idle"), 2400);
  };

  const copyButtonLabel = copyState === "copied" ? labels.copied : copyState === "failed" ? labels.copyFailed : labels.copy;

  return (
    <article className="skill-detail">
      <div className="skill-detail__shell">
        <Link className="skill-detail__back" to="/#skills"><ArrowLeft size={15} />{labels.back}</Link>

        <header className="skill-detail__hero">
          <div className="skill-detail__hero-copy">
            <span>{labels.index} / {skill.slug}</span>
            <h1>{copy.name}</h1>
            <p>{copy.description}</p>
            <div className="skill-detail__actions">
              <button type="button" className="skill-detail__button skill-detail__button--primary" onClick={() => setPreviewOpen(true)}>
                <Play size={15} fill="currentColor" />{labels.preview}
              </button>
              <button type="button" className={`skill-detail__button${copyState === "copied" ? " is-success" : ""}`} onClick={copySkill} aria-live="polite">
                {copyState === "copied" ? <CheckCircle2 size={16} /> : <Copy size={15} />}{copyButtonLabel}
              </button>
            </div>
            <div className="skill-detail__chips">
              <strong><CircleDot size={12} />{copy.status}</strong>
              <span>{copy.category}</span>
            </div>
          </div>
          <div className="skill-detail__hero-media">
            <img src={skill.image} alt={copy.name} />
            <span>{skill.slug}</span>
          </div>
        </header>

        <section className="skill-detail__overview" aria-labelledby="skill-overview-title">
          <div className="skill-detail__section-heading">
            <span>01 / {labels.overview}</span>
            <h2 id="skill-overview-title">{labels.overviewTitle}</h2>
            <p>{labels.overviewDescription}</p>
          </div>

          <div className="skill-detail__bento">
            <section className="skill-detail__card skill-detail__card--purpose">
              <span>01</span>
              <div>
                <small>{labels.purpose}</small>
                <h3>{copy.purpose}</h3>
              </div>
              <Sparkles size={22} aria-hidden="true" />
            </section>

            <section className="skill-detail__card skill-detail__card--preview">
              <span>LIVE PREVIEW</span>
              <div className="skill-detail__preview-flow" aria-hidden="true">
                <i>{labels.input}</i><ArrowUpRight size={14} /><i>{labels.process}</i><ArrowUpRight size={14} /><i>{labels.result}</i>
              </div>
              <h3>{labels.previewTitle}</h3>
              <p>{labels.previewDescription}</p>
              <button type="button" onClick={() => setPreviewOpen(true)}><Eye size={15} />{labels.preview}</button>
            </section>

            <section className="skill-detail__card skill-detail__card--triggers">
              <span>02 / {labels.triggers}</span>
              <ul>{copy.triggers.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul>
            </section>

            <section className="skill-detail__card skill-detail__card--workflow">
              <span>03 / {labels.workflow}</span>
              <ol>{copy.workflow.map((item, index) => <li key={item}><i>{String(index + 1).padStart(2, "0")}</i><p>{item}</p></li>)}</ol>
            </section>

            <section className="skill-detail__card skill-detail__card--outputs">
              <span>04 / {labels.outputs}</span>
              <ul>{copy.outputs.map((item) => <li key={item}><ArrowUpRight size={14} />{item}</li>)}</ul>
            </section>

            <section className="skill-detail__card skill-detail__card--ready">
              <span>{labels.ready}</span>
              <h3>{labels.readyTitle}</h3>
              <p>{labels.readyDescription}</p>
              <button type="button" onClick={copySkill} className={copyState === "copied" ? "is-success" : ""}>
                {copyState === "copied" ? <CheckCircle2 size={16} /> : <Clipboard size={16} />}{copyButtonLabel}
              </button>
            </section>
          </div>
        </section>

        <footer className="skill-detail__stack">
          <div className="skill-detail__stack-source"><small>{labels.stack}</small><p>LinkCV / .ai / skills / {skill.slug}</p></div>
          <div>{skill.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </footer>
      </div>

      {previewOpen && createPortal(
        <div className="skill-preview" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPreviewOpen(false); }}>
          <section className="skill-preview__dialog" role="dialog" aria-modal="true" aria-labelledby="skill-preview-title">
            <header>
              <div><small>SKILL PREVIEW / {skill.slug}</small><h2 id="skill-preview-title">{labels.previewTitle}</h2></div>
              <button ref={closeButtonRef} type="button" onClick={() => setPreviewOpen(false)} aria-label={labels.close}><X size={19} /></button>
            </header>
            <div className="skill-preview__scenario">
              <span>01 / {labels.input}</span>
              <p>{copy.triggers[0]}</p>
            </div>
            <div className="skill-preview__timeline">
              <span>02 / {labels.process}</span>
              <ol>{copy.workflow.map((item, index) => <li key={item}><i>{String(index + 1).padStart(2, "0")}</i><p>{item}</p></li>)}</ol>
            </div>
            <div className="skill-preview__result">
              <span>03 / {labels.result}</span>
              <div>{copy.outputs.map((item) => <p key={item}><CheckCircle2 size={15} />{item}</p>)}</div>
            </div>
            <footer>
              <p>{copy.summary}</p>
              <button type="button" onClick={copySkill} className={copyState === "copied" ? "is-success" : ""}>
                {copyState === "copied" ? <CheckCircle2 size={16} /> : <Copy size={15} />}{copyButtonLabel}
              </button>
            </footer>
          </section>
        </div>,
        document.body,
      )}
    </article>
  );
}
