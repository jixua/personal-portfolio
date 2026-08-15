import { useEffect, useMemo, useRef } from "react";
import {
  siClaude,
  siDeepseek,
  siGoogle,
  siGooglegemini,
  siMistralai,
  siOpenaigym,
  siPerplexity,
  siQwen,
  type SimpleIcon,
} from "simple-icons";

type OrbitNode = {
  label: string;
  icon: SimpleIcon;
  color: string;
  ring: 0 | 1 | 2;
  angle: number;
  phase: number;
  direction: 1 | -1;
};

type Particle = {
  latitude: number;
  longitude: number;
  size: number;
  tone: number;
};

const orbitNodes: OrbitNode[] = [
  { label: "Claude", icon: siClaude, color: `#${siClaude.hex}`, ring: 0, angle: 2.6, phase: .2, direction: 1 },
  { label: "Codex", icon: siOpenaigym, color: "#111111", ring: 0, angle: 1.02, phase: 1.4, direction: -1 },
  { label: "DeepSeek", icon: siDeepseek, color: `#${siDeepseek.hex}`, ring: 0, angle: .08, phase: 2.1, direction: 1 },
  { label: "Google", icon: siGoogle, color: `#${siGoogle.hex}`, ring: 1, angle: 2.35, phase: 2.8, direction: -1 },
  { label: "Perplexity", icon: siPerplexity, color: `#${siPerplexity.hex}`, ring: 1, angle: .54, phase: 4.1, direction: 1 },
  { label: "Qwen", icon: siQwen, color: `#${siQwen.hex}`, ring: 2, angle: 2.02, phase: 3.3, direction: 1 },
  { label: "Gemini", icon: siGooglegemini, color: "#5e7bf6", ring: 2, angle: .82, phase: .8, direction: -1 },
  { label: "Mistral AI", icon: siMistralai, color: `#${siMistralai.hex}`, ring: 2, angle: 2.96, phase: 5.2, direction: -1 },
];

function createParticles(count: number): Particle[] {
  let seed = 80421;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  return Array.from({ length: count }, () => ({
    latitude: Math.acos(random()),
    longitude: random() * Math.PI * 2,
    size: .55 + random() * 1.25,
    tone: random(),
  }));
}

function BrandIcon({ icon, color }: { icon: SimpleIcon; color: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ color }}>
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}

export function OrbitSphere() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const particles = useMemo(() => createParticles(2600), []);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let start = performance.now();

    const resize = () => {
      const rect = root.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const render = (now: number) => {
      const elapsed = (now - start) / 1000;
      context.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const baseY = width < 760 ? height * .91 : height * .96;
      const outerRadius = width < 760
        ? Math.min(width * .98, height * .68)
        : Math.min(width * .465, height * .73);
      const ringRadii = [outerRadius, outerRadius * .82, outerRadius * .66];

      context.save();
      context.strokeStyle = "rgba(116, 126, 132, .22)";
      context.lineWidth = 1;
      ringRadii.forEach((radius) => {
        context.beginPath();
        context.arc(centerX, baseY, radius, Math.PI, Math.PI * 2);
        context.stroke();
      });
      context.restore();

      const sphereRadius = outerRadius * .535;
      const rotation = reducedMotion ? .35 : elapsed * .12;
      particles.forEach((particle, index) => {
        if (width < 760 && index % 2) return;
        const longitude = particle.longitude + rotation;
        const sinLatitude = Math.sin(particle.latitude);
        const localX = sphereRadius * sinLatitude * Math.cos(longitude);
        const localZ = sphereRadius * sinLatitude * Math.sin(longitude);
        const localY = -sphereRadius * Math.cos(particle.latitude);
        const depth = (localZ / sphereRadius + 1) / 2;
        const x = centerX + localX;
        const y = baseY + localY * .96 + localZ * .055;
        if (y > baseY + 2) return;

        const nearBase = particle.latitude > 1.38;
        const orange = nearBase && particle.tone > .93;
        const cyan = nearBase && !orange && particle.tone > .88;
        const alpha = .12 + depth * .58;
        context.fillStyle = orange
          ? `rgba(255, 139, 88, ${alpha * .9})`
          : cyan
            ? `rgba(82, 205, 234, ${alpha})`
            : `rgba(78, 126, 255, ${alpha})`;
        context.beginPath();
        context.arc(x, y, particle.size * (.65 + depth * .75), 0, Math.PI * 2);
        context.fill();
      });

      orbitNodes.forEach((node, index) => {
        const element = nodeRefs.current[index];
        if (!element) return;
        const drift = reducedMotion ? 0 : Math.sin(elapsed * .78 + node.phase) * .17 * node.direction;
        const rawAngle = node.angle + drift;
        const angle = width < 760
          ? Math.PI / 2 + (rawAngle - Math.PI / 2) * .36
          : rawAngle;
        const radius = ringRadii[node.ring];
        const x = centerX + Math.cos(angle) * radius;
        const y = baseY - Math.sin(angle) * radius;
        const nodeSize = element.offsetWidth;
        element.style.transform = `translate3d(${x - nodeSize / 2}px, ${y - nodeSize / 2}px, 0)`;
      });

      if (!reducedMotion) frame = requestAnimationFrame(render);
    };

    const observer = new ResizeObserver(() => {
      resize();
      if (reducedMotion) render(performance.now());
    });
    observer.observe(root);
    resize();
    render(start);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [particles]);

  return (
    <section className="writing-orbit" aria-label="Connected AI tools">
      <div className="writing-orbit__stage" ref={rootRef}>
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="writing-orbit__nodes" aria-hidden="true">
          {orbitNodes.map((node, index) => (
            <span
              className="writing-orbit__node"
              key={node.label}
              ref={(element) => { nodeRefs.current[index] = element; }}
              title={node.label}
            >
              <BrandIcon icon={node.icon} color={node.color} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
