import { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, Eye, EyeOff, LayoutDashboard, Loader2, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

type AdminLoginProps = {
  email: string;
  password: string;
  error: string;
  submitting: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
};

type Route = {
  start: [number, number];
  end: [number, number];
  delay: number;
};

const routes: Route[] = [
  { start: [0.13, 0.3], end: [0.35, 0.18], delay: 0 },
  { start: [0.35, 0.18], end: [0.58, 0.32], delay: 1.6 },
  { start: [0.08, 0.18], end: [0.32, 0.62], delay: 0.7 },
  { start: [0.72, 0.2], end: [0.47, 0.65], delay: 1.1 },
  { start: [0.48, 0.43], end: [0.82, 0.7], delay: 2.1 },
];

function isMapPoint(x: number, y: number) {
  return (
    (x > 0.04 && x < 0.3 && y > 0.11 && y < 0.42) ||
    (x > 0.18 && x < 0.34 && y > 0.39 && y < 0.82) ||
    (x > 0.34 && x < 0.51 && y > 0.16 && y < 0.38) ||
    (x > 0.38 && x < 0.56 && y > 0.34 && y < 0.72) ||
    (x > 0.5 && x < 0.86 && y > 0.12 && y < 0.5) ||
    (x > 0.69 && x < 0.9 && y > 0.59 && y < 0.8)
  );
}

function DotRouteMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    let animationFrame = 0;
    let startedAt = performance.now();
    let width = 0;
    let height = 0;

    const draw = (time: number) => {
      const ctx = canvas.getContext("2d");
      if (!ctx || !width || !height) return;

      ctx.clearRect(0, 0, width, height);
      const gap = 13;
      for (let x = gap; x < width; x += gap) {
        for (let y = gap; y < height; y += gap) {
          const nx = x / width;
          const ny = y / height;
          const noise = Math.abs(Math.sin(x * 12.9898 + y * 78.233));
          if (!isMapPoint(nx, ny) || noise < 0.23) continue;
          ctx.beginPath();
          ctx.arc(x, y, noise > 0.86 ? 1.45 : 1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(79, 70, 229, ${0.16 + noise * 0.36})`;
          ctx.fill();
        }
      }

      const elapsed = reduceMotion ? 20 : (time - startedAt) / 1000;
      routes.forEach((route) => {
        const progress = Math.min(Math.max((elapsed - route.delay) / 2.8, 0), 1);
        if (progress <= 0) return;
        const startX = route.start[0] * width;
        const startY = route.start[1] * height;
        const endX = route.end[0] * width;
        const endY = route.end[1] * height;
        const currentX = startX + (endX - startX) * progress;
        const currentY = startY + (endY - startY) * progress;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(currentX, currentY);
        ctx.strokeStyle = "rgba(37, 99, 235, 0.72)";
        ctx.lineWidth = 1.35;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(startX, startY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#4f46e5";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(currentX, currentY, 7, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(59, 130, 246, 0.16)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(currentX, currentY, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = "#3b82f6";
        ctx.fill();
      });

      if (!reduceMotion) {
        if (elapsed > 10) startedAt = time;
        animationFrame = requestAnimationFrame(draw);
      }
    };

    const resizeObserver = new ResizeObserver(([entry]) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(entry.contentRect.width));
      height = Math.max(1, Math.round(entry.contentRect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext("2d");
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(draw);
    });

    resizeObserver.observe(container);
    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

export function AdminLogin({
  email,
  password,
  error,
  submitting,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: AdminLoginProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [buttonHovered, setButtonHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <main className="admin-login-page">
      <Link to="/" className="admin-login-back">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        返回主站
      </Link>

      <motion.section
        className="admin-login-card"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-labelledby="admin-login-title"
      >
        <div className="admin-login-visual" aria-hidden="true">
          <DotRouteMap />
          <div className="admin-login-visual-glow" />
          <div className="admin-login-brand">
            <motion.div
              className="admin-login-brand-icon"
              initial={reduceMotion ? false : { opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.45 }}
            >
              <LayoutDashboard className="h-6 w-6" />
            </motion.div>
            <motion.p
              className="admin-login-eyebrow"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.4 }}
            >
              ADMIN CONSOLE
            </motion.p>
            <motion.h2
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.45 }}
            >
              内容管理中心
            </motion.h2>
            <motion.p
              className="admin-login-brand-copy"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.54, duration: 0.45 }}
            >
              安全访问作品、文章与知识内容的管理工作台
            </motion.p>
          </div>
          <div className="admin-login-trust">
            <ShieldCheck className="h-4 w-4" />
            仅限授权管理员访问
          </div>
        </div>

        <div className="admin-login-form-panel">
          <motion.div
            className="admin-login-form-wrap"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.48 }}
          >
            <div className="admin-login-mobile-brand" aria-hidden="true">
              <span><LayoutDashboard className="h-5 w-5" /></span>
              内容管理中心
            </div>
            <p className="admin-login-form-eyebrow">管理员登录</p>
            <h1 id="admin-login-title">欢迎回来</h1>
            <p className="admin-login-intro">使用管理员账号登录内容管理后台</p>

            <form onSubmit={onSubmit} className="admin-login-form">
              <AnimatePresence initial={false}>
                {error && (
                  <motion.div
                    className="admin-login-error"
                    role="alert"
                    initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <label className="admin-login-field">
                <span>邮箱 <b aria-hidden="true">*</b></span>
                <input
                  type="email"
                  name="email"
                  autoComplete="username"
                  inputMode="email"
                  value={email}
                  onChange={(event) => onEmailChange(event.target.value)}
                  placeholder="请输入管理员邮箱"
                  disabled={submitting}
                  required
                  autoFocus
                />
              </label>

              <label className="admin-login-field">
                <span>密码 <b aria-hidden="true">*</b></span>
                <span className="admin-login-password">
                  <input
                    type={passwordVisible ? "text" : "password"}
                    name="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => onPasswordChange(event.target.value)}
                    placeholder="请输入管理员密码"
                    disabled={submitting}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setPasswordVisible((visible) => !visible)}
                    aria-label={passwordVisible ? "隐藏密码" : "显示密码"}
                    aria-pressed={passwordVisible}
                  >
                    {passwordVisible ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                  </button>
                </span>
              </label>

              <motion.button
                type="submit"
                className="admin-login-submit"
                disabled={submitting}
                whileHover={reduceMotion || submitting ? undefined : { scale: 1.01 }}
                whileTap={reduceMotion || submitting ? undefined : { scale: 0.985 }}
                onHoverStart={() => setButtonHovered(true)}
                onHoverEnd={() => setButtonHovered(false)}
              >
                <span>
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {submitting ? "正在登录" : "登录管理后台"}
                  {!submitting ? <ArrowRight className="h-4 w-4" /> : null}
                </span>
                {buttonHovered && !reduceMotion && !submitting ? (
                  <motion.i
                    initial={{ left: "-30%" }}
                    animate={{ left: "115%" }}
                    transition={{ duration: 0.85, ease: "easeInOut" }}
                    aria-hidden="true"
                  />
                ) : null}
              </motion.button>
            </form>

            <p className="admin-login-footnote">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              账号由系统管理员统一配置
            </p>
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}
