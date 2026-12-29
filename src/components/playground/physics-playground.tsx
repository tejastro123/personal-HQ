import { Link } from "@tanstack/react-router";
import { Box, Circle, Cylinder, Pause, Play, RotateCcw, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { site } from "@/data/site";
import {
  deleteExperiment,
  downloadExperimentCsv,
  loadExperiments,
  saveExperiment,
  type ExperimentSample,
  type SavedExperiment,
} from "@/data/experiments";

type Shape = "sphere" | "box" | "cylinder" | "capsule";

type BodySpec = {
  id: number;
  shape: Shape;
  x: number;
  y: number;
};

type SimBody = {
  sid: number;
  shape: Shape;
  r: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  kin: boolean;
};

type PresetId = "earth" | "zero-g" | "magnet" | "pendulum" | "custom";

const PRESETS: Record<
  PresetId,
  { label: string; gravity: number; restitution: number; blurb: string }
> = {
  earth: {
    label: "Earth",
    gravity: 9.81,
    restitution: 0.65,
    blurb: "Standard surface gravity — bouncy enough to read energy loss on impact.",
  },
  "zero-g": {
    label: "Zero-g",
    gravity: 0,
    restitution: 0.95,
    blurb: "No gravity. Bodies drift and keep almost all kinetic energy on hits.",
  },
  magnet: {
    label: "Magnet",
    gravity: 3.2,
    restitution: 0.12,
    blurb: "Heavy pull, dead collisions — sticky landings, quick settle.",
  },
  pendulum: {
    label: "Pendulum",
    gravity: 4.5,
    restitution: 0.04,
    blurb: "Soft gravity, inelastic floor — motion dies fast into a calm rest.",
  },
  custom: {
    label: "Custom",
    gravity: 9.81,
    restitution: 0.65,
    blurb: "You set g and restitution. URL keeps the experiment shareable.",
  },
};

const PRESET_ORDER: PresetId[] = ["earth", "zero-g", "magnet", "pendulum"];

const WORLD_H = 14;
const FLOOR_PAD = 56;
const TOP_PAD = 24;
const FIXED_DT = 1 / 120;

const SHAPE_R: Record<Shape, number> = {
  sphere: 0.45,
  box: 0.4,
  cylinder: 0.45,
  capsule: 0.63,
};

const SHAPE_FILL: Record<Shape, [string, string]> = {
  sphere: ["#93b6e0", "#5c86bb"],
  box: ["#e4e4e7", "#a6a6ae"],
  cylinder: ["#c0d6ee", "#8cb0d4"],
  capsule: ["#f7f7f8", "#c6c6cd"],
};

function readPresetFromUrl(): PresetId {
  if (typeof window === "undefined") return "earth";
  const raw = new URLSearchParams(window.location.search).get("preset");
  return raw && raw in PRESETS && raw !== "custom" ? (raw as PresetId) : "earth";
}

function writePresetToUrl(preset: PresetId, gravity: number, restitution: number) {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  if (preset === "custom") {
    params.set("preset", "custom");
    params.set("g", gravity.toFixed(2));
    params.set("r", restitution.toFixed(2));
  } else if (PRESETS[preset]) {
    params.set("preset", preset);
    params.delete("g");
    params.delete("r");
  }
  const q = params.toString();
  window.history.replaceState(null, "", q ? `${window.location.pathname}?${q}` : window.location.pathname);
}

function readGravityFromUrl(): number | null {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search).get("g");
  const n = raw ? Number(raw) : NaN;
  return Number.isFinite(n) ? Math.max(-12, Math.min(30, n)) : null;
}

function readRestitutionFromUrl(): number | null {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search).get("r");
  const n = raw ? Number(raw) : NaN;
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : null;
}

let nextId = 1;

function randomBody(shape: Shape): BodySpec {
  return {
    id: nextId++,
    shape,
    x: (Math.random() - 0.5) * 6,
    y: 9 + Math.random() * 3.5,
  };
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
) {
  const r = Math.min(radius, w / 2, h / 2);
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function PhysicsPlayground() {
  const [preset, setPreset] = useState<PresetId>(() => {
    if (typeof window === "undefined") return "earth";
    const fromUrl = readPresetFromUrl();
    const g = readGravityFromUrl();
    const r = readRestitutionFromUrl();
    if (fromUrl !== "earth" || g !== null || r !== null) return fromUrl === "earth" && g !== null ? "custom" : fromUrl;
    return "earth";
  });
  const [gravity, setGravity] = useState(() => {
    const g = readGravityFromUrl();
    if (g !== null) return g;
    const p = readPresetFromUrl();
    return PRESETS[p === "custom" ? "earth" : p].gravity;
  });
  const [restitution, setRestitution] = useState(() => {
    const r = readRestitutionFromUrl();
    if (r !== null) return r;
    const p = readPresetFromUrl();
    return PRESETS[p === "custom" ? "earth" : p].restitution;
  });
  const [paused, setPaused] = useState(false);
  const [bodies, setBodies] = useState<BodySpec[]>(() => [
    randomBody("sphere"),
    randomBody("box"),
    randomBody("cylinder"),
  ]);
  const [fps, setFps] = useState(0);
  const [journalOpen, setJournalOpen] = useState(false);
  const [experiments, setExperiments] = useState<SavedExperiment[]>([]);
  const samplesRef = useRef<ExperimentSample[]>([]);
  const startedAtRef = useRef<number>(0);
  const isMobile = useIsMobile();
  const cap = isMobile ? 24 : 48;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<SimBody[]>([]);
  const gravityRef = useRef(gravity);
  const restitutionRef = useRef(restitution);
  const pausedRef = useRef(paused);

  useEffect(() => {
    gravityRef.current = gravity;
  }, [gravity]);
  useEffect(() => {
    restitutionRef.current = restitution;
  }, [restitution]);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    setExperiments(loadExperiments());
  }, []);

  useEffect(() => {
    const prev = new Map(simRef.current.map((b) => [b.sid, b]));
    simRef.current = bodies.map((spec) => {
      const old = prev.get(spec.id);
      if (old && old.shape === spec.shape) return old;
      return {
        sid: spec.id,
        shape: spec.shape,
        r: SHAPE_R[spec.shape],
        x: spec.x,
        y: spec.y,
        vx: (Math.random() - 0.5) * 1.5,
        vy: 0,
        kin: false,
      };
    });
  }, [bodies]);

  useEffect(() => {
    if (!startedAtRef.current) startedAtRef.current = performance.now();
    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      samplesRef.current.push({
        tMs: Math.round(performance.now() - startedAtRef.current),
        objects: bodies.length,
        fps,
        gravity,
        restitution,
        paused: 0,
      });
      if (samplesRef.current.length > 2000) samplesRef.current.shift();
    }, 250);
    return () => window.clearInterval(id);
  }, [paused, bodies.length, fps, gravity, restitution]);

  const saveExperimentNow = useCallback(() => {
    const samples = samplesRef.current.slice();
    if (!samples.length) return;
    const exp: SavedExperiment = {
      id: `exp-${Date.now()}`,
      name: `${preset}-${Math.round(gravity)}g-${samples.length}samp`,
      preset,
      gravity,
      restitution,
      createdAt: new Date().toISOString(),
      samples,
    };
    setExperiments(saveExperiment(exp));
    samplesRef.current = [];
    startedAtRef.current = performance.now();
  }, [preset, gravity, restitution]);

  useEffect(() => {
    writePresetToUrl(preset, gravity, restitution);
  }, [preset, gravity, restitution]);

  const applyPreset = useCallback((id: PresetId) => {
    const p = PRESETS[id];
    if (!p || id === "custom") return;
    setPreset(id);
    setGravity(p.gravity);
    setRestitution(p.restitution);
    setPaused(false);
    setBodies([randomBody("sphere"), randomBody("box"), randomBody("cylinder")]);
  }, []);

  const onGravity = useCallback((n: number) => {
    setGravity(n);
    setPreset("custom");
  }, []);

  const onRestitution = useCallback((n: number) => {
    setRestitution(n);
    setPreset("custom");
  }, []);

  const spawn = useCallback(
    (shape: Shape) => {
      setBodies((list) => (list.length >= cap ? list : [...list, randomBody(shape)]));
    },
    [cap],
  );

  const clear = useCallback(() => setBodies([]), []);
  const reset = useCallback(() => {
    applyPreset("earth");
  }, [applyPreset]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let S = 40;
    let halfW = 10;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      S = Math.max(8, (h - FLOOR_PAD - TOP_PAD) / WORLD_H);
      halfW = w / 2 / S;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const centerX = () => w / 2;
    const floorY = () => h - FLOOR_PAD;

    const toWorld = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (clientX - rect.left - rect.width / 2) / S,
        y: (rect.height - FLOOR_PAD - (clientY - rect.top)) / S,
      };
    };

    let dragSid = -1;
    let lastPX = 0;
    let lastPY = 0;
    let lastPT = 0;
    let dragVX = 0;
    let dragVY = 0;

    const findBody = (x: number, y: number, pad: number) => {
      let best: SimBody | null = null;
      let bestD = Infinity;
      for (const b of simRef.current) {
        const d = Math.hypot(b.x - x, b.y - y);
        if (d <= b.r + pad && d < bestD) {
          best = b;
          bestD = d;
        }
      }
      return best;
    };

    const onPointerDown = (e: PointerEvent) => {
      const p = toWorld(e.clientX, e.clientY);
      const b = findBody(p.x, p.y, 8 / S);
      if (!b) return;
      dragSid = b.sid;
      b.kin = true;
      b.vx = 0;
      b.vy = 0;
      lastPX = p.x;
      lastPY = p.y;
      lastPT = performance.now();
      dragVX = 0;
      dragVY = 0;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      const p = toWorld(e.clientX, e.clientY);
      if (dragSid < 0) {
        const over = findBody(p.x, p.y, 6 / S);
        canvas.style.cursor = over ? "grab" : "default";
        return;
      }
      const b = simRef.current.find((item) => item.sid === dragSid);
      if (!b) {
        dragSid = -1;
        return;
      }
      const now = performance.now();
      const dt = Math.max(0.008, (now - lastPT) / 1000);
      const vx = (p.x - lastPX) / dt;
      const vy = (p.y - lastPY) / dt;
      dragVX = dragVX * 0.55 + vx * 0.45;
      dragVY = dragVY * 0.55 + vy * 0.45;
      lastPX = p.x;
      lastPY = p.y;
      lastPT = now;
      b.x = Math.max(-halfW + b.r, Math.min(halfW - b.r, p.x));
      b.y = Math.max(b.r, Math.min(WORLD_H - b.r, p.y));
    };

    const releaseDrag = () => {
      if (dragSid < 0) return;
      const b = simRef.current.find((item) => item.sid === dragSid);
      if (b) {
        b.kin = false;
        b.vx = Math.max(-30, Math.min(30, dragVX));
        b.vy = Math.max(-30, Math.min(30, dragVY));
      }
      dragSid = -1;
      canvas.style.cursor = "default";
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", releaseDrag);
    canvas.addEventListener("pointercancel", releaseDrag);

    const step = (dt: number) => {
      const g = gravityRef.current;
      const e = restitutionRef.current;
      const list = simRef.current;

      for (const b of list) {
        if (b.kin) continue;
        b.vy -= g * dt;
        const damp = 1 - 0.15 * dt;
        b.vx *= damp;
        b.vy *= damp;
        b.x += b.vx * dt;
        b.y += b.vy * dt;

        if (b.y - b.r < 0) {
          b.y = b.r;
          if (b.vy < 0) {
            b.vy = -b.vy * e;
            if (Math.abs(b.vy) < 0.6) b.vy = 0;
          }
          b.vx *= 0.99;
        }
        if (b.y + b.r > WORLD_H) {
          b.y = WORLD_H - b.r;
          if (b.vy > 0) b.vy = -b.vy * e;
        }
        if (b.x - b.r < -halfW) {
          b.x = -halfW + b.r;
          if (b.vx < 0) b.vx = -b.vx * e;
        } else if (b.x + b.r > halfW) {
          b.x = halfW - b.r;
          if (b.vx > 0) b.vx = -b.vx * e;
        }
      }

      for (let i = 0; i < list.length; i++) {
        const a = list[i]!;
        for (let j = i + 1; j < list.length; j++) {
          const b = list[j]!;
          if (a.kin && b.kin) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const rr = a.r + b.r;
          const d2 = dx * dx + dy * dy;
          if (d2 >= rr * rr || d2 === 0) continue;
          const d = Math.sqrt(d2);
          const nx = dx / d;
          const ny = dy / d;
          const overlap = rr - d;

          if (a.kin) {
            b.x += nx * overlap;
            b.y += ny * overlap;
          } else if (b.kin) {
            a.x -= nx * overlap;
            a.y -= ny * overlap;
          } else {
            a.x -= nx * overlap * 0.5;
            a.y -= ny * overlap * 0.5;
            b.x += nx * overlap * 0.5;
            b.y += ny * overlap * 0.5;
          }

          const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (vn >= 0) continue;
          if (a.kin) {
            const imp = -(1 + e) * vn;
            b.vx += imp * nx;
            b.vy += imp * ny;
          } else if (b.kin) {
            const imp = -(1 + e) * vn;
            a.vx -= imp * nx;
            a.vy -= imp * ny;
          } else {
            const imp = (-(1 + e) * vn) / 2;
            a.vx -= imp * nx;
            a.vy -= imp * ny;
            b.vx += imp * nx;
            b.vy += imp * ny;
          }
        }
      }
    };

    const drawBody = (b: SimBody) => {
      const sx = centerX() + b.x * S;
      const sy = floorY() - b.y * S;
      const lift = Math.max(0, b.y - b.r);
      const shadowAlpha = 0.3 * Math.max(0, 1 - lift / 7);
      if (shadowAlpha > 0.015) {
        ctx.fillStyle = `rgba(0,0,0,${shadowAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(sx, floorY() - 3, b.r * S * 1.3, b.r * S * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      const [top, bottom] = SHAPE_FILL[b.shape];
      const grad = ctx.createLinearGradient(sx, sy - b.r * S, sx, sy + b.r * S);
      grad.addColorStop(0, top);
      grad.addColorStop(1, bottom);
      ctx.fillStyle = grad;
      ctx.strokeStyle = "rgba(0,0,0,0.35)";
      ctx.lineWidth = 1;

      ctx.beginPath();
      if (b.shape === "sphere") {
        ctx.arc(sx, sy, b.r * S, 0, Math.PI * 2);
      } else if (b.shape === "box") {
        const side = 0.8 * S;
        roundRectPath(ctx, sx - side / 2, sy - side / 2, side, side, 0.06 * S);
      } else if (b.shape === "cylinder") {
        const cw = 0.7 * S;
        const ch = 0.9 * S;
        roundRectPath(ctx, sx - cw / 2, sy - ch / 2, cw, ch, 0.12 * S);
      } else {
        const cw = 0.56 * S;
        const ch = 1.26 * S;
        roundRectPath(ctx, sx - cw / 2, sy - ch / 2, cw, ch, cw / 2);
      }
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      if (b.shape === "sphere") {
        ctx.arc(sx - b.r * S * 0.3, sy - b.r * S * 0.35, b.r * S * 0.3, 0, Math.PI * 2);
      } else {
        ctx.ellipse(sx - b.r * S * 0.2, sy - b.r * S * 0.55, b.r * S * 0.4, b.r * S * 0.14, 0, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#090b0e";
      ctx.fillRect(0, 0, w, h);

      const cx = centerX();
      const fy = floorY();

      const kMax = Math.ceil(halfW) + 1;
      ctx.lineWidth = 1;
      for (let k = -kMax; k <= kMax; k++) {
        const x = Math.round(cx + k * S) + 0.5;
        const section = ((k % 4) + 4) % 4 === 0;
        ctx.strokeStyle = section ? "#242a33" : "#1a1e25";
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, fy);
        ctx.stroke();
      }
      for (let yUnit = 1; yUnit <= WORLD_H; yUnit++) {
        const y = Math.round(fy - yUnit * S) + 0.5;
        const section = yUnit % 4 === 0;
        ctx.strokeStyle = section ? "#394049" : "#1a1e25";
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      ctx.fillStyle = "#111318";
      ctx.fillRect(0, fy, w, h - fy);
      ctx.strokeStyle = "#2a2f38";
      ctx.beginPath();
      ctx.moveTo(0, fy + 0.5);
      ctx.lineTo(w, fy + 0.5);
      ctx.stroke();
      ctx.strokeStyle = "#1a1e25";
      for (let k = -kMax; k <= kMax; k++) {
        const x = Math.round(cx + k * S) + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, fy + 1);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      for (const b of simRef.current) drawBody(b);
    };

    let raf = 0;
    let lastT = performance.now();
    let acc = 0;
    let frames = 0;
    let fpsMark = lastT;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      if (pausedRef.current) {
        acc = 0;
      } else {
        acc += dt;
        let iter = 0;
        while (acc >= FIXED_DT && iter < 12) {
          step(FIXED_DT);
          acc -= FIXED_DT;
          iter++;
        }
      }

      draw();

      frames += 1;
      if (now - fpsMark >= 500) {
        setFps(Math.round((frames * 1000) / (now - fpsMark)));
        frames = 0;
        fpsMark = now;
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", releaseDrag);
      canvas.removeEventListener("pointercancel", releaseDrag);
    };
  }, []);

  return (
    <div className="relative h-dvh overflow-hidden bg-background text-foreground">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full touch-none" />

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-3 sm:p-4">
        <div className="pointer-events-auto flex items-center justify-between gap-3">
          <div>
            <Link to="/" className="font-display text-xs font-semibold tracking-[0.18em]">
              {site.name.toUpperCase()}
            </Link>
            <h1 className="mt-1 font-display text-xl tracking-tight sm:text-2xl">
              Physics Playground
            </h1>
            <p className="max-w-md text-xs text-muted-foreground sm:text-sm">
              Drop objects. Break things. Learn how the system behaves.
            </p>
          </div>
          <div className="pointer-events-auto flex items-center gap-1">
            <ThemeToggle />
            <Button
              size="sm"
              variant="outline"
              onClick={() => setJournalOpen((v) => !v)}
              data-testid="journal-toggle"
            >
              Journal
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link to="/">Home</Link>
            </Button>
          </div>
        </div>

        <div className="pointer-events-auto flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Toolbar
            paused={paused}
            preset={preset}
            onPreset={applyPreset}
            onSpawn={spawn}
            onClear={clear}
            onReset={reset}
            onTogglePause={() => setPaused((p) => !p)}
            gravity={gravity}
            restitution={restitution}
            onGravity={onGravity}
            onRestitution={onRestitution}
          />
          <Stats
            objects={bodies.length}
            fps={fps}
            gravity={gravity}
            restitution={restitution}
            paused={paused}
            preset={preset}
          />
        </div>
        {journalOpen ? (
          <ExperimentJournal
            samples={samplesRef.current.length}
            experiments={experiments}
            onSave={saveExperimentNow}
            onDelete={(id) => setExperiments(deleteExperiment(id))}
            onExport={(exp) => downloadExperimentCsv(exp)}
            onClearSamples={() => {
              samplesRef.current = [];
              startedAtRef.current = performance.now();
            }}
          />
        ) : null}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 hidden justify-between px-8 text-[10px] uppercase tracking-[0.18em] text-subtle md:flex">
        <span>Gravity</span>
        <span>Collision</span>
      </div>
    </div>
  );
}

function Toolbar({
  paused,
  preset,
  onPreset,
  onSpawn,
  onClear,
  onReset,
  onTogglePause,
  gravity,
  restitution,
  onGravity,
  onRestitution,
}: {
  paused: boolean;
  preset: PresetId;
  onPreset: (id: PresetId) => void;
  onSpawn: (s: Shape) => void;
  onClear: () => void;
  onReset: () => void;
  onTogglePause: () => void;
  gravity: number;
  restitution: number;
  onGravity: (n: number) => void;
  onRestitution: (n: number) => void;
}) {
  return (
    <div className="max-w-xl rounded-xl border border-border bg-card/90 p-3 shadow-[var(--shadow-lift)] backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[10px] uppercase tracking-[0.16em] text-subtle">Presets</span>
        {PRESET_ORDER.map((id) => (
          <button
            key={id}
            type="button"
            data-preset={id}
            title={PRESETS[id].blurb}
            onClick={() => onPreset(id)}
            className={
              preset === id
                ? "inline-flex h-8 items-center rounded-md border border-accent bg-accent-soft px-2.5 text-xs font-medium text-accent"
                : "inline-flex h-8 items-center rounded-md border border-border bg-background px-2.5 text-xs text-muted-foreground hover:border-border-strong hover:text-foreground"
            }
          >
            {PRESETS[id].label}
          </button>
        ))}
      </div>
      <p className="mt-2 max-w-md text-[11px] leading-relaxed text-muted-foreground">
        {PRESETS[preset]?.blurb}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <Tool onClick={() => onSpawn("sphere")} icon={<Circle className="size-4" />} label="Sphere" />
        <Tool onClick={() => onSpawn("box")} icon={<Box className="size-4" />} label="Box" />
        <Tool
          onClick={() => onSpawn("cylinder")}
          icon={<Cylinder className="size-4" />}
          label="Cylinder"
        />
        <Tool onClick={() => onSpawn("capsule")} icon={<Circle className="size-4" />} label="Capsule" />
        <Tool onClick={onClear} icon={<Trash2 className="size-4" />} label="Clear" />
        <Tool onClick={onReset} icon={<RotateCcw className="size-4" />} label="Reset" />
        <Tool
          onClick={onTogglePause}
          icon={paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          label={paused ? "Play" : "Pause"}
        />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block text-xs text-muted-foreground">
          Gravity {gravity.toFixed(2)} m/s²
          <input
            type="range"
            min={-12}
            max={30}
            step={0.01}
            value={gravity}
            onChange={(e) => onGravity(Number(e.target.value))}
            className="mt-1 w-full accent-accent"
          />
        </label>
        <label className="block text-xs text-muted-foreground">
          Restitution {restitution.toFixed(2)}
          <span className="ml-1 text-subtle">(0 none · 1 elastic)</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={restitution}
            onChange={(e) => onRestitution(Number(e.target.value))}
            className="mt-1 w-full accent-accent"
          />
        </label>
      </div>
      <p className="mono mt-2 text-[10px] text-subtle">
        Share: /playground?preset={preset}
        {preset === "custom" ? `&g=${gravity.toFixed(2)}&r=${restitution.toFixed(2)}` : ""}
      </p>
    </div>
  );
}

function Tool({
  onClick,
  icon,
  label,
}: {
  onClick: () => void;
  icon: ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs hover:border-border-strong"
    >
      {icon}
      {label}
    </button>
  );
}

function Stats({
  objects,
  fps,
  gravity,
  restitution,
  paused,
  preset,
}: {
  objects: number;
  fps: number;
  gravity: number;
  restitution: number;
  paused: boolean;
  preset: PresetId;
}) {
  const energyClass = restitution >= 0.8 ? "text-[var(--status-active)]" : restitution >= 0.4 ? "text-accent" : "text-accent-warm";
  return (
    <dl className="grid min-w-[12rem] grid-cols-2 gap-x-4 gap-y-1 rounded-xl border border-border bg-card/90 px-4 py-3 font-mono text-[11px] tabular-nums shadow-[var(--shadow-lift)] backdrop-blur-md">
      <dt className="text-subtle">Objects</dt>
      <dd data-testid="object-count">{objects}</dd>
      <dt className="text-subtle">FPS</dt>
      <dd>{fps || "—"}</dd>
      <dt className="text-subtle">Gravity</dt>
      <dd data-testid="telemetry-gravity" className={gravity === 0 ? "text-accent-2" : "text-foreground"}>
        {gravity.toFixed(2)} m/s²
      </dd>
      <dt className="text-subtle">Restitution</dt>
      <dd data-testid="telemetry-restitution" className={energyClass}>
        {restitution.toFixed(2)}
        <span className="ml-1 text-subtle">
          {" "}
          {restitution >= 0.8 ? "elastic" : restitution >= 0.4 ? "mixed" : "dead"}
        </span>
      </dd>
      <dt className="text-subtle">Simulation</dt>
      <dd className={paused ? "text-accent-warm" : "text-[var(--status-active)]"}>
        {paused ? "Paused" : "Running"}
      </dd>
      <dt className="text-subtle">Preset</dt>
      <dd data-testid="preset-label">{PRESETS[preset] ? PRESETS[preset].label : "Custom"}</dd>
    </dl>
  );
}

function ExperimentJournal({
  samples,
  experiments,
  onSave,
  onDelete,
  onExport,
  onClearSamples,
}: {
  samples: number;
  experiments: SavedExperiment[];
  onSave: () => void;
  onDelete: (id: string) => void;
  onExport: (exp: SavedExperiment) => void;
  onClearSamples: () => void;
}) {
  return (
    <div
      data-testid="experiment-journal"
      className="pointer-events-auto max-w-xl rounded-xl border border-border bg-card/95 p-4 shadow-[var(--shadow-lift)] backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-sm tracking-tight">Experiment Journal</h2>
        <span className="mono text-[11px] text-subtle">{samples} samples buffered</span>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">
        Samples every 250ms while running — gravity, restitution, object count, FPS. Saved locally
        in this browser only.
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={onSave}
          data-testid="journal-save"
          className="inline-flex h-8 items-center rounded-md border border-accent bg-accent-soft px-2.5 text-xs font-medium text-accent"
        >
          Save current run
        </button>
        <button
          type="button"
          onClick={onClearSamples}
          className="inline-flex h-8 items-center rounded-md border border-border bg-background px-2.5 text-xs text-muted-foreground hover:border-border-strong"
        >
          Clear buffer
        </button>
      </div>
      <ul className="mt-3 max-h-40 space-y-1 overflow-auto">
        {experiments.length === 0 ? (
          <li className="text-xs text-subtle">No saved experiments yet.</li>
        ) : (
          experiments.map((exp) => (
            <li
              key={exp.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-background/40 px-2 py-1.5"
            >
              <span className="mono text-[11px] text-foreground">{exp.name}</span>
              <span className="mono text-[10px] text-subtle">
                {exp.samples.length} pts · g={exp.gravity.toFixed(2)}
              </span>
              <span className="flex gap-1">
                <button
                  type="button"
                  onClick={() => onExport(exp)}
                  className="rounded border border-border px-2 py-0.5 text-[10px] text-muted-foreground hover:text-foreground"
                >
                  CSV
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(exp.id)}
                  className="rounded border border-border px-2 py-0.5 text-[10px] text-muted-foreground hover:text-status"
                >
                  Delete
                </button>
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 768px)");
    const apply = () => setM(q.matches);
    apply();
    q.addEventListener("change", apply);
    return () => q.removeEventListener("change", apply);
  }, []);
  return m;
}
