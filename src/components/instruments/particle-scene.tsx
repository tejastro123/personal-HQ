import { useEffect, useRef } from "react";
import type { Particle, ParticleConfig } from "@/lib/particles";
import { stepParticles } from "@/lib/particles";

const MAX_COUNT = 400;
const BG = "#0a0c10";

export default function ParticleScene({
  particlesRef,
  running,
  config,
  onFps,
}: {
  particlesRef: React.MutableRefObject<Particle[]>;
  running: boolean;
  config: ParticleConfig;
  onFps: (n: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runningRef = useRef(running);
  const configRef = useRef(config);
  const fpsCbRef = useRef(onFps);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);
  useEffect(() => {
    configRef.current = config;
  }, [config]);
  useEffect(() => {
    fpsCbRef.current = onFps;
  }, [onFps]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    let last = performance.now();
    let frames = 0;
    let fpsMark = last;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const deltaMs = Math.min(40, now - last);
      last = now;
      const particles = particlesRef.current;
      const cfg = configRef.current;

      if (runningRef.current && particles.length) {
        let steps = Math.floor(deltaMs / 16);
        if (steps < 1) steps = 1;
        for (let s = 0; s < steps; s++) stepParticles(particles, cfg);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) / 16.4;

      ctx.lineWidth = 1;
      for (let i = -4; i <= 4; i++) {
        const sx = cx + i * 2 * scale;
        const sy = cy + i * 2 * scale;
        const section = i % 2 === 0;
        ctx.strokeStyle = section ? "#20242c" : "#16191f";
        ctx.beginPath();
        ctx.moveTo(Math.round(sx) + 0.5, 0);
        ctx.lineTo(Math.round(sx) + 0.5, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, Math.round(sy) + 0.5);
        ctx.lineTo(w, Math.round(sy) + 0.5);
        ctx.stroke();
      }

      const coreR = 0.28 * scale;
      const coreGlow = ctx.createRadialGradient(cx, cy, coreR * 0.2, cx, cy, coreR * 3.2);
      coreGlow.addColorStop(0, "rgba(217,212,200,0.5)");
      coreGlow.addColorStop(0.4, "rgba(138,132,116,0.16)");
      coreGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d9d4c8";
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();

      const n = Math.min(particles.length, MAX_COUNT);
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "#8fb0dd";
      for (let i = 0; i < n; i++) {
        const p = particles[i]!;
        const sx = cx + p.x * 0.55 * scale;
        const sy = cy + p.z * 0.55 * scale;
        if (sx < -8 || sx > w + 8 || sy < -8 || sy > h + 8) continue;
        const depth = 1 + Math.max(-0.4, Math.min(0.4, p.y * 0.08));
        const r = 0.1 * scale * depth;
        ctx.globalAlpha = 0.55 + Math.min(0.4, Math.abs(p.y) * 0.04);
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      frames += 1;
      if (now - fpsMark >= 500) {
        fpsCbRef.current(Math.round((frames * 1000) / (now - fpsMark)));
        frames = 0;
        fpsMark = now;
      }
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [particlesRef]);

  return <canvas ref={canvasRef} className="block h-full w-full" />;
}
