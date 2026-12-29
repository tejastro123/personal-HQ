import { o as __toESM } from "../_runtime.mjs";
import { m as site } from "./content-cache-DMv4KU76.mjs";
import { r as require_react } from "../_libs/@hookform/resolvers+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as Button } from "./button-CPCoI3-S.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { K as Cylinder, S as Pause, X as Circle, b as Play, et as Box, m as RotateCcw, o as Trash2 } from "../_libs/lucide-react.mjs";
import { t as ThemeToggle } from "./theme-toggle-CXk0ItKl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/physics-playground-BcivlVKW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KEY = "tejas-experiment-journal-v1";
function loadExperiments() {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveExperiment(exp) {
	const list = [exp, ...loadExperiments()].slice(0, 30);
	if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(list));
	return list;
}
function deleteExperiment(id) {
	const list = loadExperiments().filter((e) => e.id !== id);
	if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(list));
	return list;
}
function experimentToCsv(exp) {
	return ["t_ms,objects,fps,gravity,restitution,paused", ...exp.samples.map((s) => [
		s.tMs,
		s.objects,
		s.fps,
		s.gravity,
		s.restitution,
		s.paused
	].join(","))].join("\n");
}
function downloadExperimentCsv(exp) {
	const csv = experimentToCsv(exp);
	const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = `experiment-${exp.name.replace(/[^\w-]+/g, "_").toLowerCase()}-${exp.id}.csv`;
	a.click();
	URL.revokeObjectURL(url);
}
var PRESETS = {
	earth: {
		label: "Earth",
		gravity: 9.81,
		restitution: .65,
		blurb: "Standard surface gravity — bouncy enough to read energy loss on impact."
	},
	"zero-g": {
		label: "Zero-g",
		gravity: 0,
		restitution: .95,
		blurb: "No gravity. Bodies drift and keep almost all kinetic energy on hits."
	},
	magnet: {
		label: "Magnet",
		gravity: 3.2,
		restitution: .12,
		blurb: "Heavy pull, dead collisions — sticky landings, quick settle."
	},
	pendulum: {
		label: "Pendulum",
		gravity: 4.5,
		restitution: .04,
		blurb: "Soft gravity, inelastic floor — motion dies fast into a calm rest."
	},
	custom: {
		label: "Custom",
		gravity: 9.81,
		restitution: .65,
		blurb: "You set g and restitution. URL keeps the experiment shareable."
	}
};
var PRESET_ORDER = [
	"earth",
	"zero-g",
	"magnet",
	"pendulum"
];
var WORLD_H = 14;
var FLOOR_PAD = 56;
var TOP_PAD = 24;
var FIXED_DT = 1 / 120;
var SHAPE_R = {
	sphere: .45,
	box: .4,
	cylinder: .45,
	capsule: .63
};
var SHAPE_FILL = {
	sphere: ["#93b6e0", "#5c86bb"],
	box: ["#e4e4e7", "#a6a6ae"],
	cylinder: ["#c0d6ee", "#8cb0d4"],
	capsule: ["#f7f7f8", "#c6c6cd"]
};
function readPresetFromUrl() {
	if (typeof window === "undefined") return "earth";
	const raw = new URLSearchParams(window.location.search).get("preset");
	return raw && raw in PRESETS && raw !== "custom" ? raw : "earth";
}
function writePresetToUrl(preset, gravity, restitution) {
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
function readGravityFromUrl() {
	if (typeof window === "undefined") return null;
	const raw = new URLSearchParams(window.location.search).get("g");
	const n = raw ? Number(raw) : NaN;
	return Number.isFinite(n) ? Math.max(-12, Math.min(30, n)) : null;
}
function readRestitutionFromUrl() {
	if (typeof window === "undefined") return null;
	const raw = new URLSearchParams(window.location.search).get("r");
	const n = raw ? Number(raw) : NaN;
	return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : null;
}
var nextId = 1;
function randomBody(shape) {
	return {
		id: nextId++,
		shape,
		x: (Math.random() - .5) * 6,
		y: 9 + Math.random() * 3.5
	};
}
function roundRectPath(ctx, x, y, w, h, radius) {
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
function PhysicsPlayground() {
	const [preset, setPreset] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return "earth";
		const fromUrl = readPresetFromUrl();
		const g = readGravityFromUrl();
		const r = readRestitutionFromUrl();
		if (fromUrl !== "earth" || g !== null || r !== null) return fromUrl === "earth" && g !== null ? "custom" : fromUrl;
		return "earth";
	});
	const [gravity, setGravity] = (0, import_react.useState)(() => {
		const g = readGravityFromUrl();
		if (g !== null) return g;
		const p = readPresetFromUrl();
		return PRESETS[p === "custom" ? "earth" : p].gravity;
	});
	const [restitution, setRestitution] = (0, import_react.useState)(() => {
		const r = readRestitutionFromUrl();
		if (r !== null) return r;
		const p = readPresetFromUrl();
		return PRESETS[p === "custom" ? "earth" : p].restitution;
	});
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [bodies, setBodies] = (0, import_react.useState)(() => [
		randomBody("sphere"),
		randomBody("box"),
		randomBody("cylinder")
	]);
	const [fps, setFps] = (0, import_react.useState)(0);
	const [journalOpen, setJournalOpen] = (0, import_react.useState)(false);
	const [experiments, setExperiments] = (0, import_react.useState)([]);
	const samplesRef = (0, import_react.useRef)([]);
	const startedAtRef = (0, import_react.useRef)(0);
	const cap = useIsMobile() ? 24 : 48;
	const canvasRef = (0, import_react.useRef)(null);
	const simRef = (0, import_react.useRef)([]);
	const gravityRef = (0, import_react.useRef)(gravity);
	const restitutionRef = (0, import_react.useRef)(restitution);
	const pausedRef = (0, import_react.useRef)(paused);
	(0, import_react.useEffect)(() => {
		gravityRef.current = gravity;
	}, [gravity]);
	(0, import_react.useEffect)(() => {
		restitutionRef.current = restitution;
	}, [restitution]);
	(0, import_react.useEffect)(() => {
		pausedRef.current = paused;
	}, [paused]);
	(0, import_react.useEffect)(() => {
		setExperiments(loadExperiments());
	}, []);
	(0, import_react.useEffect)(() => {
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
				vx: (Math.random() - .5) * 1.5,
				vy: 0,
				kin: false
			};
		});
	}, [bodies]);
	(0, import_react.useEffect)(() => {
		if (!startedAtRef.current) startedAtRef.current = performance.now();
		const id = window.setInterval(() => {
			if (pausedRef.current) return;
			samplesRef.current.push({
				tMs: Math.round(performance.now() - startedAtRef.current),
				objects: bodies.length,
				fps,
				gravity,
				restitution,
				paused: 0
			});
			if (samplesRef.current.length > 2e3) samplesRef.current.shift();
		}, 250);
		return () => window.clearInterval(id);
	}, [
		paused,
		bodies.length,
		fps,
		gravity,
		restitution
	]);
	const saveExperimentNow = (0, import_react.useCallback)(() => {
		const samples = samplesRef.current.slice();
		if (!samples.length) return;
		const exp = {
			id: `exp-${Date.now()}`,
			name: `${preset}-${Math.round(gravity)}g-${samples.length}samp`,
			preset,
			gravity,
			restitution,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			samples
		};
		setExperiments(saveExperiment(exp));
		samplesRef.current = [];
		startedAtRef.current = performance.now();
	}, [
		preset,
		gravity,
		restitution
	]);
	(0, import_react.useEffect)(() => {
		writePresetToUrl(preset, gravity, restitution);
	}, [
		preset,
		gravity,
		restitution
	]);
	const applyPreset = (0, import_react.useCallback)((id) => {
		const p = PRESETS[id];
		if (!p || id === "custom") return;
		setPreset(id);
		setGravity(p.gravity);
		setRestitution(p.restitution);
		setPaused(false);
		setBodies([
			randomBody("sphere"),
			randomBody("box"),
			randomBody("cylinder")
		]);
	}, []);
	const onGravity = (0, import_react.useCallback)((n) => {
		setGravity(n);
		setPreset("custom");
	}, []);
	const onRestitution = (0, import_react.useCallback)((n) => {
		setRestitution(n);
		setPreset("custom");
	}, []);
	const spawn = (0, import_react.useCallback)((shape) => {
		setBodies((list) => list.length >= cap ? list : [...list, randomBody(shape)]);
	}, [cap]);
	const clear = (0, import_react.useCallback)(() => setBodies([]), []);
	const reset = (0, import_react.useCallback)(() => {
		applyPreset("earth");
	}, [applyPreset]);
	(0, import_react.useEffect)(() => {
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
		const toWorld = (clientX, clientY) => {
			const rect = canvas.getBoundingClientRect();
			return {
				x: (clientX - rect.left - rect.width / 2) / S,
				y: (rect.height - FLOOR_PAD - (clientY - rect.top)) / S
			};
		};
		let dragSid = -1;
		let lastPX = 0;
		let lastPY = 0;
		let lastPT = 0;
		let dragVX = 0;
		let dragVY = 0;
		const findBody = (x, y, pad) => {
			let best = null;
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
		const onPointerDown = (e) => {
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
		const onPointerMove = (e) => {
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
			const dt = Math.max(.008, (now - lastPT) / 1e3);
			const vx = (p.x - lastPX) / dt;
			const vy = (p.y - lastPY) / dt;
			dragVX = dragVX * .55 + vx * .45;
			dragVY = dragVY * .55 + vy * .45;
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
		const step = (dt) => {
			const g = gravityRef.current;
			const e = restitutionRef.current;
			const list = simRef.current;
			for (const b of list) {
				if (b.kin) continue;
				b.vy -= g * dt;
				const damp = 1 - .15 * dt;
				b.vx *= damp;
				b.vy *= damp;
				b.x += b.vx * dt;
				b.y += b.vy * dt;
				if (b.y - b.r < 0) {
					b.y = b.r;
					if (b.vy < 0) {
						b.vy = -b.vy * e;
						if (Math.abs(b.vy) < .6) b.vy = 0;
					}
					b.vx *= .99;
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
				const a = list[i];
				for (let j = i + 1; j < list.length; j++) {
					const b = list[j];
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
						a.x -= nx * overlap * .5;
						a.y -= ny * overlap * .5;
						b.x += nx * overlap * .5;
						b.y += ny * overlap * .5;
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
						const imp = -(1 + e) * vn / 2;
						a.vx -= imp * nx;
						a.vy -= imp * ny;
						b.vx += imp * nx;
						b.vy += imp * ny;
					}
				}
			}
		};
		const drawBody = (b) => {
			const sx = centerX() + b.x * S;
			const sy = floorY() - b.y * S;
			const lift = Math.max(0, b.y - b.r);
			const shadowAlpha = .3 * Math.max(0, 1 - lift / 7);
			if (shadowAlpha > .015) {
				ctx.fillStyle = `rgba(0,0,0,${shadowAlpha.toFixed(3)})`;
				ctx.beginPath();
				ctx.ellipse(sx, floorY() - 3, b.r * S * 1.3, b.r * S * .3, 0, 0, Math.PI * 2);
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
			if (b.shape === "sphere") ctx.arc(sx, sy, b.r * S, 0, Math.PI * 2);
			else if (b.shape === "box") {
				const side = .8 * S;
				roundRectPath(ctx, sx - side / 2, sy - side / 2, side, side, .06 * S);
			} else if (b.shape === "cylinder") {
				const cw = .7 * S;
				const ch = .9 * S;
				roundRectPath(ctx, sx - cw / 2, sy - ch / 2, cw, ch, .12 * S);
			} else {
				const cw = .56 * S;
				const ch = 1.26 * S;
				roundRectPath(ctx, sx - cw / 2, sy - ch / 2, cw, ch, cw / 2);
			}
			ctx.fill();
			ctx.stroke();
			ctx.save();
			ctx.globalAlpha = .3;
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			if (b.shape === "sphere") ctx.arc(sx - b.r * S * .3, sy - b.r * S * .35, b.r * S * .3, 0, Math.PI * 2);
			else ctx.ellipse(sx - b.r * S * .2, sy - b.r * S * .55, b.r * S * .4, b.r * S * .14, 0, 0, Math.PI * 2);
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
				const x = Math.round(cx + k * S) + .5;
				const section = (k % 4 + 4) % 4 === 0;
				ctx.strokeStyle = section ? "#242a33" : "#1a1e25";
				ctx.beginPath();
				ctx.moveTo(x, 0);
				ctx.lineTo(x, fy);
				ctx.stroke();
			}
			for (let yUnit = 1; yUnit <= WORLD_H; yUnit++) {
				const y = Math.round(fy - yUnit * S) + .5;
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
			ctx.moveTo(0, fy + .5);
			ctx.lineTo(w, fy + .5);
			ctx.stroke();
			ctx.strokeStyle = "#1a1e25";
			for (let k = -kMax; k <= kMax; k++) {
				const x = Math.round(cx + k * S) + .5;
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
		const frame = (now) => {
			raf = requestAnimationFrame(frame);
			const dt = Math.min(.05, (now - lastT) / 1e3);
			lastT = now;
			if (pausedRef.current) acc = 0;
			else {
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
				setFps(Math.round(frames * 1e3 / (now - fpsMark)));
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-dvh overflow-hidden bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				className: "absolute inset-0 h-full w-full touch-none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-3 sm:p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-auto flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "font-display text-xs font-semibold tracking-[0.18em]",
								children: site.name.toUpperCase()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-1 font-display text-xl tracking-tight sm:text-2xl",
								children: "Physics Playground"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-md text-xs text-muted-foreground sm:text-sm",
								children: "Drop objects. Break things. Learn how the system behaves."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pointer-events-auto flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setJournalOpen((v) => !v),
									"data-testid": "journal-toggle",
									children: "Journal"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "sm",
									variant: "outline",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/",
										children: "Home"
									})
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-auto flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toolbar, {
							paused,
							preset,
							onPreset: applyPreset,
							onSpawn: spawn,
							onClear: clear,
							onReset: reset,
							onTogglePause: () => setPaused((p) => !p),
							gravity,
							restitution,
							onGravity,
							onRestitution
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stats, {
							objects: bodies.length,
							fps,
							gravity,
							restitution,
							paused,
							preset
						})]
					}),
					journalOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExperimentJournal, {
						samples: samplesRef.current.length,
						experiments,
						onSave: saveExperimentNow,
						onDelete: (id) => setExperiments(deleteExperiment(id)),
						onExport: (exp) => downloadExperimentCsv(exp),
						onClearSamples: () => {
							samplesRef.current = [];
							startedAtRef.current = performance.now();
						}
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-x-0 top-1/2 z-10 hidden justify-between px-8 text-[10px] uppercase tracking-[0.18em] text-subtle md:flex",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gravity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Collision" })]
			})
		]
	});
}
function Toolbar({ paused, preset, onPreset, onSpawn, onClear, onReset, onTogglePause, gravity, restitution, onGravity, onRestitution }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-xl rounded-xl border border-border bg-card/90 p-3 shadow-[var(--shadow-lift)] backdrop-blur-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mr-1 text-[10px] uppercase tracking-[0.16em] text-subtle",
					children: "Presets"
				}), PRESET_ORDER.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"data-preset": id,
					title: PRESETS[id].blurb,
					onClick: () => onPreset(id),
					className: preset === id ? "inline-flex h-8 items-center rounded-md border border-accent bg-accent-soft px-2.5 text-xs font-medium text-accent" : "inline-flex h-8 items-center rounded-md border border-border bg-background px-2.5 text-xs text-muted-foreground hover:border-border-strong hover:text-foreground",
					children: PRESETS[id].label
				}, id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-md text-[11px] leading-relaxed text-muted-foreground",
				children: PRESETS[preset]?.blurb
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tool, {
						onClick: () => onSpawn("sphere"),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-4" }),
						label: "Sphere"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tool, {
						onClick: () => onSpawn("box"),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { className: "size-4" }),
						label: "Box"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tool, {
						onClick: () => onSpawn("cylinder"),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cylinder, { className: "size-4" }),
						label: "Cylinder"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tool, {
						onClick: () => onSpawn("capsule"),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-4" }),
						label: "Capsule"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tool, {
						onClick: onClear,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }),
						label: "Clear"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tool, {
						onClick: onReset,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" }),
						label: "Reset"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tool, {
						onClick: onTogglePause,
						icon: paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-4" }),
						label: paused ? "Play" : "Pause"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-xs text-muted-foreground",
					children: [
						"Gravity ",
						gravity.toFixed(2),
						" m/s²",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: -12,
							max: 30,
							step: .01,
							value: gravity,
							onChange: (e) => onGravity(Number(e.target.value)),
							className: "mt-1 w-full accent-accent"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-xs text-muted-foreground",
					children: [
						"Restitution ",
						restitution.toFixed(2),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-1 text-subtle",
							children: "(0 none · 1 elastic)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 0,
							max: 1,
							step: .01,
							value: restitution,
							onChange: (e) => onRestitution(Number(e.target.value)),
							className: "mt-1 w-full accent-accent"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mono mt-2 text-[10px] text-subtle",
				children: [
					"Share: /playground?preset=",
					preset,
					preset === "custom" ? `&g=${gravity.toFixed(2)}&r=${restitution.toFixed(2)}` : ""
				]
			})
		]
	});
}
function Tool({ onClick, icon, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: "inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs hover:border-border-strong",
		children: [icon, label]
	});
}
function Stats({ objects, fps, gravity, restitution, paused, preset }) {
	const energyClass = restitution >= .8 ? "text-[var(--status-active)]" : restitution >= .4 ? "text-accent" : "text-accent-warm";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
		className: "grid min-w-[12rem] grid-cols-2 gap-x-4 gap-y-1 rounded-xl border border-border bg-card/90 px-4 py-3 font-mono text-[11px] tabular-nums shadow-[var(--shadow-lift)] backdrop-blur-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-subtle",
				children: "Objects"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				"data-testid": "object-count",
				children: objects
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-subtle",
				children: "FPS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: fps || "—" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-subtle",
				children: "Gravity"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
				"data-testid": "telemetry-gravity",
				className: gravity === 0 ? "text-accent-2" : "text-foreground",
				children: [gravity.toFixed(2), " m/s²"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-subtle",
				children: "Restitution"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
				"data-testid": "telemetry-restitution",
				className: energyClass,
				children: [restitution.toFixed(2), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "ml-1 text-subtle",
					children: [" ", restitution >= .8 ? "elastic" : restitution >= .4 ? "mixed" : "dead"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-subtle",
				children: "Simulation"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: paused ? "text-accent-warm" : "text-[var(--status-active)]",
				children: paused ? "Paused" : "Running"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-subtle",
				children: "Preset"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				"data-testid": "preset-label",
				children: PRESETS[preset] ? PRESETS[preset].label : "Custom"
			})
		]
	});
}
function ExperimentJournal({ samples, experiments, onSave, onDelete, onExport, onClearSamples }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "experiment-journal",
		className: "pointer-events-auto max-w-xl rounded-xl border border-border bg-card/95 p-4 shadow-[var(--shadow-lift)] backdrop-blur-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-sm tracking-tight",
					children: "Experiment Journal"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "mono text-[11px] text-subtle",
					children: [samples, " samples buffered"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[11px] text-muted-foreground",
				children: "Samples every 250ms while running — gravity, restitution, object count, FPS. Saved locally in this browser only."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onSave,
					"data-testid": "journal-save",
					className: "inline-flex h-8 items-center rounded-md border border-accent bg-accent-soft px-2.5 text-xs font-medium text-accent",
					children: "Save current run"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClearSamples,
					className: "inline-flex h-8 items-center rounded-md border border-border bg-background px-2.5 text-xs text-muted-foreground hover:border-border-strong",
					children: "Clear buffer"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 max-h-40 space-y-1 overflow-auto",
				children: experiments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-xs text-subtle",
					children: "No saved experiments yet."
				}) : experiments.map((exp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-background/40 px-2 py-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mono text-[11px] text-foreground",
							children: exp.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mono text-[10px] text-subtle",
							children: [
								exp.samples.length,
								" pts · g=",
								exp.gravity.toFixed(2)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onExport(exp),
								className: "rounded border border-border px-2 py-0.5 text-[10px] text-muted-foreground hover:text-foreground",
								children: "CSV"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onDelete(exp.id),
								className: "rounded border border-border px-2 py-0.5 text-[10px] text-muted-foreground hover:text-status",
								children: "Delete"
							})]
						})
					]
				}, exp.id))
			})
		]
	});
}
function useIsMobile() {
	const [m, setM] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const q = window.matchMedia("(max-width: 768px)");
		const apply = () => setM(q.matches);
		apply();
		q.addEventListener("change", apply);
		return () => q.removeEventListener("change", apply);
	}, []);
	return m;
}
//#endregion
export { PhysicsPlayground as default };
