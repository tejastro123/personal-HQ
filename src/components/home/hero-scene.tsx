import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

const ACCENT = "#74a0d8";
const ACCENT2 = "#9ec3dd";
const WARM = "#d9d4c8";
const VIOLET = "#6f93c4";

const TEXTURE_SIZE = 768;

type Shard = {
  nx: number;
  ny: number;
  size: number;
  sides: number;
  spin: number;
  drift: number;
  phase: number;
  tone: number;
};

function makeDiskTexture(kind: "dust" | "spiral"): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = TEXTURE_SIZE;
  c.height = TEXTURE_SIZE;
  const ctx = c.getContext("2d")!;
  const R = TEXTURE_SIZE / 2;
  const count = kind === "dust" ? 650 : 1100;
  const palette = kind === "dust" ? [ACCENT, VIOLET, ACCENT2] : [ACCENT, ACCENT2, WARM];
  ctx.globalCompositeOperation = "lighter";

  for (let i = 0; i < count; i++) {
    let x: number;
    let y: number;
    if (kind === "dust") {
      const rad = Math.pow(Math.random(), 0.5) * R;
      const a = Math.random() * Math.PI * 2;
      x = R + Math.cos(a) * rad;
      y = R + Math.sin(a) * rad;
    } else {
      const arm = i % 3;
      const rad = Math.pow(Math.random(), 0.55) * R * 0.95;
      const spin = (rad / R) * 5.5;
      const angle = spin + (arm * Math.PI * 2) / 3 + (Math.random() - 0.5) * 0.42;
      const spread = (Math.random() - 0.5) * 0.14 * R * (1 - rad / (R * 1.15));
      x = R + Math.cos(angle) * rad + Math.cos(angle + Math.PI / 2) * spread;
      y = R + Math.sin(angle) * rad + Math.sin(angle + Math.PI / 2) * spread;
    }
    const mix = Math.random();
    const color =
      kind === "dust"
        ? mix < 0.45
          ? palette[0]!
          : mix < 0.8
            ? palette[1]!
            : palette[2]!
        : mix < 0.5
          ? palette[0]!
          : mix < 0.85
            ? palette[1]!
            : palette[2]!;
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.35 + Math.random() * 0.55;
    const dotR = kind === "dust" ? 0.9 + Math.random() * 1.3 : 1.2 + Math.random() * 1.8;
    ctx.beginPath();
    ctx.arc(x, y, dotR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return c;
}

function drawDisk(
  ctx: CanvasRenderingContext2D,
  tex: HTMLCanvasElement,
  cx: number,
  cy: number,
  radius: number,
  squash: number,
  rot: number,
  alpha: number,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, squash);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.drawImage(tex, -radius, -radius, radius * 2, radius * 2);
  ctx.restore();
}

function ellipseRing(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rot: number,
  color: string,
  alpha: number,
  width: number,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function glow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, alpha: number) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(0.35, `${color}55`);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function makeShards(count: number): Shard[] {
  return Array.from({ length: count }, () => ({
    nx: (Math.random() - 0.5) * 1.6,
    ny: (Math.random() - 0.5) * 0.9,
    size: 0.018 + Math.random() * 0.05,
    sides: 3 + (Math.random() * 3 > 1.4 ? 1 : 0),
    spin: 0.15 + Math.random() * 0.5,
    drift: 0.18 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    tone: Math.floor(Math.random() * 5),
  }));
}

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dustTex = makeDiskTexture("dust");
    const galaxyTex = makeDiskTexture("spiral");
    const shards = makeShards(15);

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

    let px = 0;
    let py = 0;
    let tpx = 0;
    let tpy = 0;
    const onPointer = (e: PointerEvent) => {
      tpx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      tpy = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let raf = 0;
    const start = performance.now();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const t = (now - start) / 1000;
      px += (tpx - px) * 0.05;
      py += (tpy - py) * 0.05;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const mobile = w < 900;
      const us = mobile ? 0.72 : 1;
      const S = Math.min(w, h * 1.1) * us;
      const cx = w * (mobile ? 0.5 : 0.64);
      const cy = h * (mobile ? 0.46 : 0.47);
      const coreX = cx + S * 0.1 + px * 26;
      const coreY = cy - S * 0.02 + py * 20;
      const unit = S * 0.095;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      drawDisk(ctx, dustTex, cx + S * 0.02 + px * 8, cy + py * 6, S * 0.56, 0.4, t * 0.03, 0.72);
      drawDisk(ctx, galaxyTex, coreX - S * 0.14 + px * 14, coreY + py * 10, S * 0.5, 0.55, -t * 0.048, 0.85);

      const ringRot = t * 0.04;
      for (let i = 0; i < 3; i++) {
        const r = (1.9 + i * 0.58) * unit * 1.35;
        ellipseRing(
          ctx,
          coreX - S * 0.05,
          coreY + S * 0.01,
          r,
          r * (0.26 + i * 0.05),
          ringRot + i * 0.5,
          i === 1 ? ACCENT2 : ACCENT,
          0.1 + i * 0.035,
          1,
        );
      }

      for (let i = 0; i < 4; i++) {
        const phase = (t * 0.28 + i / 4) % 1;
        const rr = (0.6 + phase * 1.8) * unit * 1.4;
        ellipseRing(ctx, coreX, coreY, rr, rr * 0.62, i * 0.4, i % 2 === 0 ? ACCENT : ACCENT2, 0.3 * (1 - phase), 1.2);
      }

      const pulse = 1 + Math.sin(t * 1.35) * 0.035;
      glow(ctx, coreX, coreY, 3.4 * unit * pulse, ACCENT, 0.5);
      glow(ctx, coreX, coreY, 1.6 * unit * pulse, ACCENT2, 0.4);

      const ringDefs = [
        { r: 1.08, squash: 0.9, speed: 0.38, color: ACCENT, alpha: 0.6, width: 1.4 },
        { r: 1.4, squash: 0.55, speed: -0.24, color: ACCENT2, alpha: 0.48, width: 1.2 },
        { r: 1.72, squash: 0.38, speed: 0.2, color: WARM, alpha: 0.32, width: 1 },
        { r: 2.05, squash: 0.7, speed: -0.14, color: VIOLET, alpha: 0.24, width: 1 },
      ];
      for (const ring of ringDefs) {
        const rr = ring.r * unit * pulse;
        ellipseRing(ctx, coreX, coreY, rr, rr * ring.squash, t * ring.speed, ring.color, ring.alpha, ring.width);
      }

      const wireR = 0.74 * unit * pulse;
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = ACCENT2;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let k = 0; k <= 7; k++) {
        const a = t * 0.14 + (k / 7) * Math.PI * 2;
        const wx = coreX + Math.cos(a) * wireR;
        const wy = coreY + Math.sin(a) * wireR * 0.82;
        if (k === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.stroke();
      ctx.globalAlpha = 0.24;
      ctx.strokeStyle = VIOLET;
      ctx.beginPath();
      for (let k = 0; k <= 3; k++) {
        const a = -t * 0.2 + (k / 3) * Math.PI * 2 + 0.4;
        const wx = coreX + Math.cos(a) * wireR * 1.35;
        const wy = coreY + Math.sin(a) * wireR * 1.35 * 0.55;
        if (k === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.fillStyle = ACCENT;
      ctx.beginPath();
      ctx.arc(coreX, coreY, 0.44 * unit * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.arc(coreX, coreY, 0.18 * unit, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      const sats = [
        { R: 1.65, squash: 0.7, speed: 0.75, offset: 0, color: WARM, size: 0.055 },
        { R: 2.15, squash: 0.45, speed: -0.58, offset: 1.2, color: ACCENT2, size: 0.06 },
        { R: 2.7, squash: 0.6, speed: 0.42, offset: 2.4, color: VIOLET, size: 0.07 },
      ];
      ctx.globalCompositeOperation = "lighter";
      for (const s of sats) {
        const a = t * s.speed + s.offset;
        const sx = coreX + Math.cos(a) * s.R * unit;
        const sy = coreY + Math.sin(a) * s.R * unit * s.squash;
        glow(ctx, sx, sy, s.size * unit * 4, s.color, 0.8);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size * unit, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const shard of shards) {
        const dx = coreX + shard.nx * S * 0.55;
        const dy = cy + shard.ny * S * 0.5 + Math.sin(t * shard.drift + shard.phase) * S * 0.03 + py * 14;
        const size = shard.size * S * 0.4;
        const rot = t * shard.spin + shard.phase;
        const tone =
          shard.tone === 0 ? WARM : shard.tone === 1 ? VIOLET : shard.tone % 2 === 0 ? ACCENT : ACCENT2;
        ctx.save();
        ctx.translate(dx, dy);
        ctx.rotate(rot);
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = tone;
        ctx.beginPath();
        for (let k = 0; k < shard.sides; k++) {
          const a = (k / shard.sides) * Math.PI * 2;
          const kx = Math.cos(a) * size;
          const ky = Math.sin(a) * size;
          if (k === 0) ctx.moveTo(kx, ky);
          else ctx.lineTo(kx, ky);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      const horizonY = h * 0.86;
      const vpX = w * 0.5 + px * 10;
      ctx.save();
      const spacing = Math.max(90, w / 9);
      for (let k = -9; k <= 9; k++) {
        const bx = vpX + k * spacing * 1.5;
        const g = ctx.createLinearGradient(vpX, horizonY, bx, h);
        g.addColorStop(0, "rgba(116,160,216,0.02)");
        g.addColorStop(1, "rgba(116,160,216,0.16)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(vpX, horizonY);
        ctx.lineTo(bx, h);
        ctx.stroke();
      }
      const lines = 9;
      const off = (t * 0.1) % 1;
      for (let i = 0; i < lines; i++) {
        const f = (((i + off) / lines) % 1) * 1.15;
        const y = horizonY + (h - horizonY) * Math.pow(f, 2.2);
        ctx.strokeStyle = `rgba(158,195,221,${(0.05 + 0.09 * f).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <div className="hero-canvas" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

export default HeroScene;
