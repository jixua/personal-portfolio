import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../data";

interface ProjectCoverflowProps {
  projects: Project[];
  zh: boolean;
}

const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export function ProjectCoverflow({ projects, zh }: ProjectCoverflowProps) {
  const count = projects.length;
  const frameRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLAnchorElement | null)[]>([]);
  const positionRef = React.useRef(0);
  const targetRef = React.useRef(0);
  const widthRef = React.useRef(0);
  const animationRef = React.useRef<number | null>(null);
  const suppressClickRef = React.useRef(false);
  const dragRef = React.useRef<{
    id: number;
    startX: number;
    position: number;
    velocity: number;
    time: number;
  } | null>(null);
  const [selected, setSelected] = React.useState(0);

  const indexAt = React.useCallback(
    (position: number) => (count ? ((Math.round(position) % count) + count) % count : 0),
    [count],
  );

  const paint = React.useCallback(() => {
    const width = widthRef.current;
    if (!width || !count) return;
    const pitch = width * 1.05;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      let offset = ((index - positionRef.current) % count + count) % count;
      if (offset > count / 2) offset -= count;
      const distance = Math.abs(offset);
      const ramp = Math.pow(distance, 0.56);
      const tilt = Math.min(42 * ramp, 82) * Math.sign(offset);
      card.style.transform =
        `translateX(calc(-50% + ${offset * pitch}px)) ` +
        `translateZ(${-0.62 * width * ramp}px) rotateY(${-tilt}deg)`;
      card.style.opacity = String(Math.max(0, 1 - 0.16 * distance));
      card.style.zIndex = String(100 - Math.round(distance));
    });
  }, [count]);

  const settle = React.useCallback((target: number) => {
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
    targetRef.current = target;
    setSelected(indexAt(target));

    const step = () => {
      const remaining = target - positionRef.current;
      if (Math.abs(remaining) < 0.0004) {
        positionRef.current = target;
        paint();
        animationRef.current = null;
        return;
      }
      positionRef.current += remaining * 0.16;
      paint();
      animationRef.current = requestAnimationFrame(step);
    };
    animationRef.current = requestAnimationFrame(step);
  }, [indexAt, paint]);

  const goTo = React.useCallback((index: number) => {
    const target = index + Math.round((targetRef.current - index) / count) * count;
    settle(target);
  }, [count, settle]);

  const nudge = React.useCallback((by: number) => {
    settle(Math.round(targetRef.current) + by);
  }, [settle]);

  useIsoLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame || !count) return;
    const measure = () => {
      const card = cardRefs.current[0];
      if (!card) return;
      widthRef.current = card.offsetWidth;
      paint();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [count, paint]);

  React.useEffect(() => () => {
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
  }, []);

  if (!count) return null;
  const active = projects[selected];

  return (
    <div className="project-flow" role="region" aria-roledescription="carousel" aria-label={zh ? "精选项目" : "Selected projects"}>
      <div className="project-flow__shell">
        <div
          ref={frameRef}
          className="project-flow__frame"
          tabIndex={0}
          onPointerDown={(event) => {
            if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
            targetRef.current = positionRef.current;
            suppressClickRef.current = false;
            dragRef.current = {
              id: event.pointerId,
              startX: event.clientX,
              position: positionRef.current,
              velocity: 0,
              time: performance.now(),
            };
          }}
          onPointerMove={(event) => {
            const drag = dragRef.current;
            if (!drag || drag.id !== event.pointerId || !widthRef.current) return;
            const now = performance.now();
            const previous = positionRef.current;
            const moved = Math.abs(event.clientX - drag.startX);
            if (moved > 6 && !event.currentTarget.hasPointerCapture(event.pointerId)) {
              event.currentTarget.setPointerCapture(event.pointerId);
            }
            positionRef.current = drag.position - (event.clientX - drag.startX) / (widthRef.current * 1.05);
            drag.velocity = ((positionRef.current - previous) / Math.max(now - drag.time, 1)) * 1000;
            drag.time = now;
            suppressClickRef.current = moved > 6;
            const nextSelected = indexAt(positionRef.current);
            if (nextSelected !== selected) setSelected(nextSelected);
            paint();
          }}
          onPointerUp={(event) => {
            const drag = dragRef.current;
            if (!drag || drag.id !== event.pointerId) return;
            dragRef.current = null;
            const carried = Math.max(-2, Math.min(2, drag.velocity * 0.18));
            settle(Math.round(positionRef.current + carried));
            window.setTimeout(() => { suppressClickRef.current = false; }, 0);
          }}
          onPointerCancel={() => { dragRef.current = null; settle(Math.round(positionRef.current)); }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              nudge(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              nudge(1);
            }
          }}
        >
          <div className="project-flow__track">
            {projects.map((project, index) => (
              <Link
                key={project.id}
                ref={(node) => {
                  cardRefs.current[index] = node;
                  if (index === 0 && node) {
                    requestAnimationFrame(() => {
                      widthRef.current = node.offsetWidth;
                      paint();
                    });
                  }
                }}
                to={`/portfolio/${project.id}`}
                className={`project-flow__card ${index === selected ? "is-active" : ""}`}
                aria-label={`${index + 1} / ${count}: ${project.title}`}
                aria-current={index === selected}
                onClick={(event) => {
                  if (suppressClickRef.current) event.preventDefault();
                }}
              >
                <span className="project-flow__media">
                  <img src={project.thumbnailUrl || project.imageUrl} alt="" />
                </span>
                <span className="project-flow__copy">
                  <small>PROJECT {project.num || String(index + 1).padStart(2, "0")}</small>
                  <strong>{project.title}</strong>
                  <span>{project.description}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>

        <button type="button" className="project-flow__nav project-flow__nav--prev" aria-label={zh ? "上一个项目" : "Previous project"} onClick={() => nudge(-1)}><ChevronLeft /></button>
        <button type="button" className="project-flow__nav project-flow__nav--next" aria-label={zh ? "下一个项目" : "Next project"} onClick={() => nudge(1)}><ChevronRight /></button>
      </div>

      <article className="project-flow__detail" key={active.id} aria-live="polite">
        <div><span>{String(selected + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span><h3>{active.title}</h3></div>
        <p>{active.description}</p>
      </article>
    </div>
  );
}
