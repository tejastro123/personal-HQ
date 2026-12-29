import { o as __toESM } from "../_runtime.mjs";
import { r as require_react } from "../_libs/@hookform/resolvers+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as stepParticles } from "./particle-lab-DfI1mkCD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/particle-scene-B0GlhHdH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MAX_COUNT = 400;
var BG = "#0a0c10";
function ParticleScene({ particlesRef, running, config, onFps }) {
	const canvasRef = (0, import_react.useRef)(null);
	const runningRef = (0, import_react.useRef)(running);
	const configRef = (0, import_react.useRef)(config);
	const fpsCbRef = (0, import_react.useRef)(onFps);
	(0, import_react.useEffect)(() => {
		runningRef.current = running;
	}, [running]);
	(0, import_react.useEffect)(() => {
		configRef.current = config;
	}, [config]);
	(0, import_react.useEffect)(() => {
		fpsCbRef.current = onFps;
	}, [onFps]);
	(0, import_react.useEffect)(() => {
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
		const frame = (now) => {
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
				ctx.moveTo(Math.round(sx) + .5, 0);
				ctx.lineTo(Math.round(sx) + .5, h);
				ctx.stroke();
				ctx.beginPath();
				ctx.moveTo(0, Math.round(sy) + .5);
				ctx.lineTo(w, Math.round(sy) + .5);
				ctx.stroke();
			}
			const coreR = .28 * scale;
			const coreGlow = ctx.createRadialGradient(cx, cy, coreR * .2, cx, cy, coreR * 3.2);
			coreGlow.addColorStop(0, "rgba(217,212,200,0.5)");
			coreGlow.addColorStop(.4, "rgba(138,132,116,0.16)");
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
				const p = particles[i];
				const sx = cx + p.x * .55 * scale;
				const sy = cy + p.z * .55 * scale;
				if (sx < -8 || sx > w + 8 || sy < -8 || sy > h + 8) continue;
				const depth = 1 + Math.max(-.4, Math.min(.4, p.y * .08));
				const r = .1 * scale * depth;
				ctx.globalAlpha = .55 + Math.min(.4, Math.abs(p.y) * .04);
				ctx.beginPath();
				ctx.arc(sx, sy, r, 0, Math.PI * 2);
				ctx.fill();
			}
			ctx.globalAlpha = 1;
			ctx.globalCompositeOperation = "source-over";
			frames += 1;
			if (now - fpsMark >= 500) {
				fpsCbRef.current(Math.round(frames * 1e3 / (now - fpsMark)));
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		className: "block h-full w-full"
	});
}
//#endregion
export { ParticleScene as default };
