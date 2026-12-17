import { useEffect, useRef } from "react";

type Petal = {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  rot: number;
  vr: number;
  sway: number;
  red: boolean;
};

/** Decorative petals drifting over the whole page. Off for visitors who prefer reduced motion. */
export function Petals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const moon = styles.getPropertyValue("--moon").trim() || "crimson";
    const pale = styles.getPropertyValue("--foreground").trim() || "white";

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 640 ? 14 : 30;
    const make = (anywhere: boolean): Petal => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -20,
      size: 4 + Math.random() * 7,
      vy: 0.35 + Math.random() * 0.8,
      vx: -0.5 + Math.random() * 0.4,
      rot: Math.random() * Math.PI * 2,
      vr: -0.02 + Math.random() * 0.04,
      sway: Math.random() * Math.PI * 2,
      red: Math.random() > 0.45,
    });
    const petals = Array.from({ length: count }, () => make(true));

    let wind = 0;
    const onMove = (e: PointerEvent) => {
      wind = (e.clientX / width - 0.5) * 1.2;
    };

    let frame = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        if (!p) continue;
        p.sway += 0.02;
        p.x += p.vx + Math.sin(p.sway) * 0.6 + wind;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > height + 20 || p.x < -40 || p.x > width + 40) petals[i] = make(false);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.red ? 0.75 : 0.55;
        ctx.fillStyle = p.red ? moon : pale;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
