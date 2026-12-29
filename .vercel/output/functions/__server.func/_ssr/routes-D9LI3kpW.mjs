import { o as __toESM } from "../_runtime.mjs";
import { m as site } from "./content-cache-DMv4KU76.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { r as require_react } from "../_libs/@hookform/resolvers+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as Button } from "./button-CPCoI3-S.mjs";
import { $ as CalendarClock, H as FlaskConical, J as Compass, N as Layers, Q as Check, at as ArrowRight, h as Rocket, it as ArrowUpRight, l as Sparkles, ot as ArrowLeft, q as Cpu, s as Telescope, st as ArrowDown, v as Quote } from "../_libs/lucide-react.mjs";
import { c as services, d as timeline, i as features, l as skillGroups, o as metrics, t as aboutBody, u as testimonials } from "./content-GsYIsqy7.mjs";
import { r as useContentVersionPoll, s as usePublicSiteSettings } from "./use-public-content-Bdgjkgll.mjs";
import { t as SiteShell } from "./site-shell-CEa2Sy3T.mjs";
import { a as useMotionValue, c as AnimatePresence, i as useTransform, n as useReducedMotion, o as useScroll, r as useSpring, t as useInView } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { i as SectionStage, n as Reveal, r as SectionHeading, t as DepthReveal } from "./section-stage-CRy-sX7a.mjs";
import { t as Contact } from "./contact-BLljYbyR.mjs";
import { n as TiltCard, t as Projects } from "./projects-C3KzRCe5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D9LI3kpW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FACTS = [
	{
		icon: Rocket,
		label: "Space & rocketry",
		detail: "BITS Pilani Hyderabad"
	},
	{
		icon: FlaskConical,
		label: "Advanced physics lab",
		detail: "Experimental work"
	},
	{
		icon: Cpu,
		label: "Quantum tooling",
		detail: "QUICKIDE · QuCPL"
	},
	{
		icon: Telescope,
		label: "Research-shaped",
		detail: "Products that ship"
	}
];
function About() {
	const settings = usePublicSiteSettings();
	const reduce = useReducedMotion();
	const statement = settings.home.aboutStatement || "Curious about everything. Serious about building.";
	const paragraphs = settings.home.aboutBody ? settings.home.aboutBody.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean) : aboutBody;
	const words = statement.split(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionStage, {
		id: "about",
		variant: "cool",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-12 lg:grid-cols-12 lg:gap-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:sticky lg:top-28",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-rail mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground",
							children: "About"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]",
							children: words.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
								initial: reduce ? false : {
									opacity: 0,
									y: 14,
									filter: "blur(6px)"
								},
								whileInView: {
									opacity: 1,
									y: 0,
									filter: "blur(0px)"
								},
								viewport: {
									once: true,
									amount: .5
								},
								transition: {
									duration: .5,
									delay: reduce ? 0 : i * .045,
									ease: [
										.22,
										1,
										.36,
										1
									]
								},
								className: "inline-block",
								children: [word, i < words.length - 1 ? "\xA0" : ""]
							}, `${word}-${i}`))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "mt-10 grid gap-3 sm:grid-cols-2",
							children: FACTS.map((fact, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: .1 + i * .06,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "group flex items-start gap-3 rounded-xl border border-border/70 bg-card/50 p-3.5 transition-[border-color,background-color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/40 hover:bg-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/8 text-accent transition-colors duration-300 group-hover:border-accent/40",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(fact.icon, {
											className: "size-4",
											strokeWidth: 1.6
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-sm font-medium text-foreground",
											children: fact.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mono mt-0.5 block text-[11px] text-subtle",
											children: fact.detail
										})]
									})]
								})
							}, fact.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: .35,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mono mt-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-subtle",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, {
										className: "size-3.5 text-accent-warm/70",
										"aria-hidden": true
									}),
									timeline.length,
									" chapters and counting"
								]
							})
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [paragraphs.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .08,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: i === 0 ? "text-lg leading-relaxed text-foreground/90 sm:text-xl" : "text-base leading-relaxed text-muted-foreground sm:text-lg",
							children: i === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "float-left mr-3 mt-1 font-display text-5xl leading-[0.8] text-accent sm:text-6xl",
								children: p.charAt(0)
							}), p.slice(1)] }) : p
						})
					}, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: .25,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "relative mt-10 overflow-hidden rounded-2xl border border-border bg-card/60 p-6 shadow-[var(--shadow-border)] sm:p-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									className: "pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/6 via-transparent to-accent-2/5"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
									className: "relative text-base italic leading-relaxed text-foreground/85 sm:text-lg",
									children: "“Explore the cosmos through code.”"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
									className: "mono relative mt-4 text-[11px] uppercase tracking-[0.18em] text-subtle",
									children: "The through-line"
								})
							]
						})
					})]
				})
			})]
		})
	});
}
function MagneticLink({ href, children, variant, size, className }) {
	const ref = (0, import_react.useRef)(null);
	const reduce = useReducedMotion();
	const mx = useMotionValue(0);
	const my = useMotionValue(0);
	const sx = useSpring(mx, {
		stiffness: 220,
		damping: 18,
		mass: .3
	});
	const sy = useSpring(my, {
		stiffness: 220,
		damping: 18,
		mass: .3
	});
	const x = useTransform(sx, (v) => `${v}px`);
	const y = useTransform(sy, (v) => `${v}px`);
	function onMove(e) {
		if (reduce || !ref.current) return;
		const r = ref.current.getBoundingClientRect();
		mx.set((e.clientX - r.left - r.width / 2) * .22);
		my.set((e.clientY - r.top - r.height / 2) * .3);
	}
	function onLeave() {
		mx.set(0);
		my.set(0);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		style: reduce ? void 0 : {
			x,
			y
		},
		className: "inline-flex",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			size,
			variant,
			className,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				ref,
				href,
				onMouseMove: onMove,
				onMouseLeave: onLeave,
				className: "btn-sheen",
				children
			})
		})
	});
}
function Cta() {
	const home = usePublicSiteSettings().home;
	const cardRef = (0, import_react.useRef)(null);
	const reduce = useReducedMotion();
	const glowX = useMotionValue(50);
	const glowY = useMotionValue(30);
	const sgX = useSpring(glowX, {
		stiffness: 60,
		damping: 20
	});
	const sgY = useSpring(glowY, {
		stiffness: 60,
		damping: 20
	});
	const background = useTransform([sgX, sgY], ([x, y]) => `radial-gradient(560px circle at ${x}% ${y}%, color-mix(in oklab, var(--accent) 14%, transparent), transparent 60%)`);
	function onPointerMove(e) {
		if (reduce || !cardRef.current) return;
		const r = cardRef.current.getBoundingClientRect();
		glowX.set((e.clientX - r.left) / r.width * 100);
		glowY.set((e.clientY - r.top) / r.height * 100);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionStage, {
		id: "cta",
		variant: "warm",
		pad: false,
		className: "py-24 sm:py-32",
		containerClassName: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DepthReveal, {
			y: 36,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TiltCard, {
				intensity: 4,
				className: "glass frame-panel max-w-3xl rounded-2xl border border-border/80 shadow-[var(--shadow-lift)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: cardRef,
					onPointerMove,
					className: "relative z-10 overflow-hidden rounded-[1.35rem] p-6 sm:p-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						"aria-hidden": true,
						style: reduce ? void 0 : { background },
						className: "pointer-events-none absolute inset-0 transition-opacity duration-300"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mono section-rail text-[11px] uppercase tracking-[0.22em] text-muted-foreground",
								children: home.ctaEyebrow || "Next"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "mt-4 font-display text-4xl tracking-tight sm:text-6xl lg:text-7xl",
								children: [home.ctaTitle || "Have an ambitious idea?", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "gradient-text-warm",
									children: "."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-lg text-muted-foreground",
								children: home.ctaBody || "Let's turn it into something real."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-col gap-3 sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticLink, {
									href: home.ctaPrimaryHref || "#contact",
									size: "lg",
									variant: "warm",
									children: [home.ctaPrimaryLabel || "Let's work together", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MagneticLink, {
									href: home.ctaSecondaryHref || "#work",
									size: "lg",
									variant: "outline",
									children: home.ctaSecondaryLabel || "View My Work"
								})]
							})
						]
					})]
				})
			})
		})]
	});
}
var icons = [
	FlaskConical,
	Layers,
	Cpu,
	Compass
];
function Features() {
	const railRef = (0, import_react.useRef)(null);
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: railRef,
		offset: ["start 0.8", "end 0.55"]
	});
	const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
	const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionStage, {
		id: "value",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "section-rail mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground",
				children: "From idea → system."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-display text-3xl tracking-tight sm:text-4xl lg:text-[2.75rem]",
				children: "How the work actually happens."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mono text-[11px] uppercase tracking-[0.18em] text-subtle",
				children: "Four stations · one rail"
			})]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: railRef,
			className: "relative mt-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "pointer-events-none absolute left-0 right-0 top-[27px] hidden h-px bg-border lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						style: reduce ? void 0 : { scaleX: lineScaleX },
						className: `h-px w-full origin-left bg-gradient-to-r from-accent via-accent-2 to-accent-warm ${reduce ? "w-full" : ""}`
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "pointer-events-none absolute bottom-4 left-[27px] top-4 w-px bg-border lg:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						style: reduce ? void 0 : { scaleY: lineScaleY },
						className: `h-full w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent-warm ${reduce ? "h-full" : ""}`
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "relative grid gap-8 lg:grid-cols-4 lg:gap-6",
					children: features.map((f, i) => {
						const Icon = icons[i] ?? Layers;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "group relative pl-20 lg:pl-0 lg:pt-20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": true,
								className: "absolute left-0 top-0 flex size-14 items-center justify-center rounded-full border border-border bg-card shadow-[var(--shadow-border)] transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:border-accent/50 group-hover:shadow-[0_0_24px_-6px_var(--accent)] lg:left-0 lg:top-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mono text-xs tabular-nums text-accent",
									children: String(i + 1).padStart(2, "0")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 lg:block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 flex size-9 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/8 text-accent transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/14 lg:mt-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "size-4",
										strokeWidth: 1.6
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 lg:mt-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-xl tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-2xl",
											children: f.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-muted-foreground",
											children: f.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": true,
											className: "mt-4 block h-px w-8 rounded bg-gradient-to-r from-accent to-transparent transition-all duration-300 ease-out group-hover:w-16"
										})
									]
								})]
							})]
						}, f.title);
					})
				})
			]
		})]
	});
}
function AnimatedMetric({ value, prefix, infinite, delay = 0 }) {
	const ref = (0, import_react.useRef)(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-40px"
	});
	const reduce = useReducedMotion();
	const [shown, setShown] = (0, import_react.useState)(reduce || infinite ? value : 0);
	(0, import_react.useEffect)(() => {
		if (!inView || infinite || reduce) return;
		const start = performance.now();
		const duration = 900;
		let raf = 0;
		const tick = (now) => {
			const t = Math.min(1, (now - start - delay * 1e3) / duration);
			if (t < 0) {
				raf = requestAnimationFrame(tick);
				return;
			}
			const eased = 1 - Math.pow(1 - t, 3);
			setShown(Math.round(value * eased));
			if (t < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [
		inView,
		value,
		delay,
		infinite,
		reduce
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		ref,
		className: "mono font-display text-3xl tabular-nums tracking-tight sm:text-4xl",
		children: infinite ? "∞" : `${prefix}${String(shown).padStart(prefix === "0" ? 2 : 0, "0")}`
	});
}
function Hero() {
	const reduce = useReducedMotion();
	const settings = usePublicSiteSettings();
	const home = settings.home;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "home",
		className: "journal-hero relative scroll-mt-20 overflow-hidden border-b border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pb-14 sm:pt-16 lg:px-10 lg:pt-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "journal-hero-grid grid items-center gap-4 lg:grid-cols-[1.03fr_.97fr] lg:gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: reduce ? false : {
							opacity: 0,
							y: 16
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .6,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "relative z-10 py-4 lg:py-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "journal-kicker mono flex items-center gap-3 text-[11px] uppercase tracking-[.19em] text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "journal-kicker-mark",
										"aria-hidden": true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: home.heroEyebrow || site.eyebrow }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-subtle",
										children: "/"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Independent practice · est. 2021" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "journal-title mt-7 max-w-[760px] font-display text-[clamp(3.35rem,7.5vw,6.5rem)] leading-[.94] tracking-[-.055em] text-foreground",
								children: (home.heroHeadline || "Building ambitious ideas into real systems.") === "Building ambitious ideas into real systems." ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Building ambitious ideas into ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "journal-heading-highlight",
									children: ["real ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "systems." })]
								})] }) : home.heroHeadline
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8",
								children: settings.bio || site.bio
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									className: "journal-button-primary gap-3 rounded-none px-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: home.heroCtaPrimaryHref || "#work",
										children: [home.heroCtaPrimaryLabel || "Explore My Work", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									variant: "outline",
									className: "journal-button-secondary rounded-none px-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: home.heroCtaSecondaryHref || "#contact",
										children: home.heroCtaSecondaryLabel || "Let's Connect"
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "journal-availability mono mt-8 flex items-center gap-3 text-[11px] uppercase tracking-[.14em] text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "journal-status-dot",
										"aria-hidden": true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: home.availability || site.availability }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-border-strong",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: home.availabilityDomains || site.availabilityDomains })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.figure, {
						initial: reduce ? false : {
							opacity: 0,
							scale: .97,
							x: 12
						},
						animate: {
							opacity: 1,
							scale: 1,
							x: 0
						},
						transition: {
							duration: .8,
							delay: .12,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "journal-figure relative mx-auto w-full max-w-[590px] lg:-mr-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "journal-figure-rule absolute left-[11%] right-[6%] top-[11%] border-t border-border" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "journal-figure-index mono absolute left-[10%] top-[7%] text-[10px] uppercase tracking-[.2em] text-subtle",
								children: "Fig. 01 · Orbit study"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "journal-figure-stamp mono absolute right-[9%] top-[17%] z-10 rotate-6 border border-accent-2 px-2 py-1 text-[9px] uppercase tracking-[.14em] text-accent-2",
								children: "Field notes / 001"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
								src: "/images/orbital-atlas.png",
								alt: "Ink illustration of a ringed planet, orbit paths, and a small moon",
								className: "journal-orbit-art mx-auto block w-[94%] object-contain",
								animate: reduce ? void 0 : {
									y: [
										0,
										-5,
										0
									],
									rotate: [
										0,
										.35,
										0
									]
								},
								transition: reduce ? void 0 : {
									duration: 8,
									repeat: Infinity,
									ease: "easeInOut"
								},
								fetchPriority: "high"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								className: "journal-motion-graphic",
								viewBox: "0 0 600 600",
								role: "presentation",
								"aria-hidden": "true",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "orbit-trace",
										x1: "0",
										x2: "1",
										y1: "0",
										y2: "1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "0%",
												stopColor: "var(--accent)",
												stopOpacity: "0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "55%",
												stopColor: "var(--accent)",
												stopOpacity: ".72"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "100%",
												stopColor: "var(--accent-2)",
												stopOpacity: ".2"
											})
										]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.ellipse, {
										cx: "325",
										cy: "300",
										rx: "255",
										ry: "156",
										transform: "rotate(-24 325 300)",
										fill: "none",
										stroke: "url(#orbit-trace)",
										strokeWidth: "1.15",
										strokeDasharray: "2 7",
										initial: reduce ? {
											pathLength: 1,
											opacity: .7
										} : {
											pathLength: 0,
											opacity: 0
										},
										animate: {
											pathLength: 1,
											opacity: .7
										},
										transition: {
											duration: reduce ? 0 : 1.8,
											delay: reduce ? 0 : .6,
											ease: [
												.22,
												1,
												.36,
												1
											]
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.path, {
										d: "M95 218 C165 88 405 83 526 236",
										fill: "none",
										stroke: "var(--accent-2)",
										strokeWidth: "1",
										strokeDasharray: "1 6",
										initial: reduce ? {
											pathLength: 1,
											opacity: .45
										} : {
											pathLength: 0,
											opacity: 0
										},
										animate: {
											pathLength: 1,
											opacity: .45
										},
										transition: {
											duration: reduce ? 0 : 2.2,
											delay: reduce ? 0 : .85,
											ease: [
												.22,
												1,
												.36,
												1
											]
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.circle, {
										cx: "72",
										cy: "300",
										r: "3.5",
										fill: "var(--accent-2)",
										animate: reduce ? void 0 : {
											cx: [
												72,
												325,
												578,
												325,
												72
											],
											cy: [
												300,
												147,
												300,
												453,
												300
											]
										},
										transition: reduce ? void 0 : {
											duration: 24,
											repeat: Infinity,
											ease: "linear"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.circle, {
										cx: "127",
										cy: "213",
										r: "2.5",
										fill: "var(--accent)",
										animate: reduce ? void 0 : {
											cx: [
												127,
												325,
												523,
												325,
												127
											],
											cy: [
												213,
												95,
												213,
												331,
												213
											]
										},
										transition: reduce ? void 0 : {
											duration: 17,
											repeat: Infinity,
											ease: "linear",
											delay: -4
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.circle, {
										cx: "484",
										cy: "136",
										r: "10",
										fill: "none",
										stroke: "var(--accent-2)",
										strokeWidth: ".8",
										animate: reduce ? void 0 : {
											scale: [
												.8,
												1.25,
												.8
											],
											opacity: [
												.28,
												.72,
												.28
											]
										},
										transition: reduce ? void 0 : {
											duration: 3.8,
											repeat: Infinity,
											ease: "easeInOut"
										},
										style: {
											transformBox: "fill-box",
											transformOrigin: "center"
										}
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
								className: "journal-figcaption mono mx-[9%] flex items-center justify-between border-t border-border pt-3 text-[9px] uppercase tracking-[.15em] text-subtle",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gravitational systems · ink on paper" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01 — 03" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "journal-crosshair absolute bottom-[14%] left-[5%]",
								"aria-hidden": true,
								children: "+"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "journal-meta-strip mt-10 grid grid-cols-2 border-y border-border sm:grid-cols-4",
					children: metrics.map((metric, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "journal-metric px-4 py-4 sm:px-5 sm:py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedMetric, {
							value: metric.value,
							prefix: metric.prefix,
							infinite: metric.infinite,
							delay: index * .07
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mono mt-1 text-[10px] uppercase tracking-[.14em] text-muted-foreground",
							children: metric.label
						})]
					}, metric.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#work",
					className: "journal-scroll mono mt-5 inline-flex min-h-11 items-center gap-2 text-[10px] uppercase tracking-[.15em] text-muted-foreground transition-colors hover:text-accent",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "size-3.5" }),
						" Scroll to explore ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-3" })
					]
				})
			]
		})
	});
}
function Pricing() {
	const [hovered, setHovered] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionStage, {
		id: "pricing",
		variant: "warm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "Ways we can work together",
			title: "Not a subscription. A conversation.",
			subtitle: "Three shapes of collaboration — from an intro to a research-grade systems engagement."
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12 grid gap-4 lg:grid-cols-3 lg:items-stretch",
			onMouseLeave: () => setHovered(null),
			children: services.map((s, i) => {
				const dimmed = hovered !== null && hovered !== s.id;
				const active = hovered === s.id || hovered === null && s.featured;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * .07,
					className: "h-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						onMouseEnter: () => setHovered(s.id),
						onFocus: () => setHovered(s.id),
						onBlur: () => setHovered(null),
						tabIndex: 0,
						className: cn("relative flex h-full flex-col rounded-2xl border p-6 transition-[transform,opacity,box-shadow,border-color] duration-300 ease-out sm:p-7", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", s.featured ? "border-accent/60 bg-card shadow-[var(--shadow-featured)]" : "border-border bg-card shadow-[var(--shadow-border)]", active && !s.featured && "border-accent/40 shadow-[var(--shadow-lift)] lg:-translate-y-1", active && s.featured && "lg:-translate-y-1.5", dimmed && "opacity-55 lg:scale-[0.985]"),
						children: [
							s.featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-background px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-accent",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3" }), "Most chosen"]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": true,
								className: cn("pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300", active ? "opacity-100" : "opacity-0"),
								style: { background: "radial-gradient(420px circle at 50% 0%, color-mix(in oklab, var(--accent) 9%, transparent), transparent 65%)" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] uppercase tracking-[0.18em] text-muted-foreground",
										children: s.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 font-display text-3xl tracking-tight",
										children: s.price
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: s.description
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "relative mt-6 flex-1 space-y-2.5",
								children: s.includes.map((item, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2.5 text-sm text-foreground/90",
									style: { transitionDelay: `${j * 20}ms` },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full transition-colors duration-300", active ? "bg-accent/15 text-accent" : "bg-accent/8 text-accent/70"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											className: "size-2.5",
											strokeWidth: 3
										})
									}), item]
								}, item))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "group relative mt-8 w-full",
								variant: s.featured ? "default" : "outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#contact",
									children: [s.cta, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform duration-200 group-hover:translate-x-0.5" })]
								})
							})
						]
					})
				}, s.id);
			})
		})]
	});
}
function Skills() {
	const home = usePublicSiteSettings().home;
	const reduce = useReducedMotion();
	const [active, setActive] = (0, import_react.useState)(0);
	const group = skillGroups[active];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionStage, {
		id: "skills",
		variant: "cool",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Capabilities",
				title: home.skillsTitle || "A working stack, not a scoreboard.",
				subtitle: home.skillsSubtitle || "No fake proficiency bars. These are the languages and ideas in active use."
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 grid gap-6 lg:grid-cols-12 lg:gap-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					className: "lg:col-span-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "tablist",
						"aria-label": "Skill categories",
						className: "flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden",
						children: skillGroups.map((g, i) => {
							const isActive = i === active;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": isActive,
								onClick: () => setActive(i),
								onMouseEnter: () => setActive(i),
								className: cn("relative flex shrink-0 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-[border-color,background-color,color,transform] duration-200 ease-out lg:w-full", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isActive ? "border-accent/50 bg-accent/8 text-foreground lg:-translate-x-1.5" : "border-border bg-card/60 text-muted-foreground hover:border-border-strong hover:text-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": true,
										className: cn("size-1.5 rounded-full transition-all duration-300", isActive ? "scale-100 bg-accent shadow-[0_0_8px_var(--accent)]" : "scale-75 bg-border")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium",
										children: g.title
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mono text-[10px] tabular-nums text-subtle",
									children: String(g.items.length).padStart(2, "0")
								})]
							}, g.title);
						})
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: reduce ? false : {
								opacity: 0,
								y: 10,
								filter: "blur(4px)"
							},
							animate: {
								opacity: 1,
								y: 0,
								filter: "blur(0px)"
							},
							exit: reduce ? { opacity: 0 } : {
								opacity: 0,
								y: -8,
								filter: "blur(4px)"
							},
							transition: {
								duration: reduce ? .12 : .28,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-border)] sm:p-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": true,
								className: "pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent-2/4"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-2xl tracking-tight sm:text-3xl",
										children: group.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mono text-[11px] uppercase tracking-[0.16em] text-subtle",
										children: [group.items.length, " skills"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-6 flex flex-wrap gap-2",
									children: group.items.map((item, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.li, {
										initial: reduce ? false : {
											opacity: 0,
											scale: .9,
											y: 6
										},
										animate: {
											opacity: 1,
											scale: 1,
											y: 0
										},
										transition: {
											duration: reduce ? .1 : .3,
											delay: reduce ? 0 : j * .035,
											ease: [
												.22,
												1,
												.36,
												1
											]
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "chip-glow inline-block cursor-default rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-muted-foreground transition-[transform,border-color,color] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/40 hover:text-foreground",
											children: item
										})
									}, item))
								})]
							})]
						}, group.title)
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .1,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 overflow-hidden rounded-xl border border-border bg-card/60 py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "marquee-track mono text-[11px] uppercase tracking-[0.18em] text-subtle",
						children: [...skillGroups.flatMap((g) => g.items), ...skillGroups.flatMap((g) => g.items)].map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "whitespace-nowrap",
							children: [item, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-10 text-accent/50",
								children: "◆"
							})]
						}, `${item}-${idx}`))
					})
				})
			})
		]
	});
}
var AUTOPLAY_MS = 6e3;
function Testimonials() {
	const [[index, direction], setPage] = (0, import_react.useState)([0, 0]);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const reduce = useReducedMotion();
	const count = testimonials.length;
	const go = (0, import_react.useCallback)((next, dir) => setPage([(next % count + count) % count, dir]), [count]);
	const prev = (0, import_react.useCallback)(() => go(index - 1, -1), [go, index]);
	const next = (0, import_react.useCallback)(() => go(index + 1, 1), [go, index]);
	(0, import_react.useEffect)(() => {
		if (paused || reduce || count < 2) return;
		const id = window.setTimeout(next, AUTOPLAY_MS);
		return () => window.clearTimeout(id);
	}, [
		index,
		paused,
		reduce,
		next,
		count
	]);
	const t = testimonials[index];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionStage, {
		id: "testimonials",
		variant: "cool",
		onMouseEnter: () => setPaused(true),
		onMouseLeave: () => setPaused(false),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "What people say",
				title: "Placeholders, on purpose.",
				subtitle: "Placeholder quotes until real endorsements arrive — none are claimed as genuine."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: prev,
					"aria-label": "Previous testimonial",
					className: "flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-[var(--shadow-border)] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground active:scale-[0.96]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: next,
					"aria-label": "Next testimonial",
					className: "flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-[var(--shadow-border)] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground active:scale-[0.96]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })
				})]
			})]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mt-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": true,
					className: "pointer-events-none absolute -top-4 left-2 select-none font-display text-[7rem] leading-none text-accent/10 sm:text-[9rem]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, {
						className: "size-20",
						strokeWidth: 1
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative min-h-[18rem] sm:min-h-[15rem]",
					"aria-live": "polite",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						custom: direction,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.figure, {
							custom: direction,
							variants: {
								enter: (dir) => reduce ? { opacity: 0 } : {
									opacity: 0,
									x: dir > 0 ? 48 : -48,
									filter: "blur(6px)"
								},
								center: {
									opacity: 1,
									x: 0,
									filter: "blur(0px)"
								},
								exit: (dir) => reduce ? { opacity: 0 } : {
									opacity: 0,
									x: dir > 0 ? -48 : 48,
									filter: "blur(6px)"
								}
							},
							initial: "enter",
							animate: "center",
							exit: "exit",
							transition: {
								duration: reduce ? .15 : .35,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							drag: reduce || count < 2 ? false : "x",
							dragConstraints: {
								left: 0,
								right: 0
							},
							dragElastic: .12,
							onDragEnd: (_, info) => {
								if (info.offset.x < -60) next();
								else if (info.offset.x > 60) prev();
							},
							className: "flex h-full cursor-grab flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-border)] active:cursor-grabbing sm:p-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
								className: "flex-1 text-lg leading-relaxed text-foreground sm:text-xl",
								children: [
									"“",
									t.quote,
									"”"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
								className: "mt-8 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex size-11 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-display text-sm tracking-wide text-accent",
									children: t.initials
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-medium",
									children: t.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block text-xs text-muted-foreground",
									children: [
										t.role,
										" · ",
										t.organization
									]
								})] })]
							})]
						}, index)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5",
						role: "tablist",
						"aria-label": "Testimonials",
						children: testimonials.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": i === index,
							"aria-label": `Show testimonial ${i + 1}`,
							onClick: () => go(i, i > index ? 1 : -1),
							className: "group p-1.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: i === index ? "block h-1 w-7 rounded-full bg-accent transition-all duration-300" : "block h-1 w-3 rounded-full bg-border transition-all duration-300 group-hover:w-5 group-hover:bg-muted-foreground" })
						}, item.name))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mono ml-auto text-[11px] tabular-nums text-subtle",
						children: [
							String(index + 1).padStart(2, "0"),
							" / ",
							String(count).padStart(2, "0")
						]
					})]
				})
			]
		})]
	});
}
function Timeline() {
	const listRef = (0, import_react.useRef)(null);
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: listRef,
		offset: ["start 0.75", "end 0.6"]
	});
	const progress = useSpring(scrollYProgress, {
		stiffness: 90,
		damping: 24,
		mass: .4
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionStage, {
		id: "timeline",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "Timeline",
			title: "Learning in public, year by year."
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mt-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "absolute bottom-0 left-5 top-0 w-px bg-border sm:left-7 lg:left-1/2 lg:-translate-x-px",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					style: reduce ? void 0 : { scaleY: progress },
					className: cn("w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent-warm", reduce && "h-full")
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				ref: listRef,
				className: "space-y-10 lg:space-y-16",
				children: timeline.map((item, i) => {
					const isLeft = i % 2 === 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "relative pl-12 sm:pl-16 lg:pl-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: "absolute left-0 top-1 flex size-10 items-center justify-center rounded-full border border-border bg-card shadow-[var(--shadow-border)] transition-all duration-300 group-hover:border-accent/50 sm:left-2 lg:left-1/2 lg:-translate-x-1/2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: .05,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cn("lg:w-[calc(50%-2.5rem)]", isLeft ? "lg:mr-auto lg:text-right" : "lg:ml-auto"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "group relative overflow-hidden rounded-xl border border-border bg-card/80 p-5 shadow-[var(--shadow-border)] transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[var(--shadow-lift)] sm:p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": true,
											className: cn("absolute inset-y-0 w-[2px] bg-gradient-to-b from-accent via-accent-2 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100", isLeft ? "right-0 rounded-r-xl" : "left-0 rounded-l-xl")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 lg:justify-end",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mono font-mono text-xs tabular-nums tracking-widest text-accent",
												children: item.year
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": true,
												className: "h-px flex-1 bg-gradient-to-r from-transparent to-border lg:max-w-16"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-3 font-display text-xl tracking-tight sm:text-2xl",
											children: item.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-sm leading-relaxed text-muted-foreground",
											children: item.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-4 flex flex-wrap gap-1.5 lg:justify-end",
											children: item.technologies.map((tech) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mono rounded-full border border-border bg-background px-2 py-0.5 text-[10px] uppercase tracking-wide text-subtle transition-colors duration-200 group-hover:border-accent/30 group-hover:text-muted-foreground",
												children: tech
											}, tech))
										}),
										item.projects?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mono mt-3 text-[11px] text-subtle lg:text-right",
											children: item.projects.join(" · ")
										}) : null
									]
								})
							})
						})]
					}, item.year);
				})
			})]
		})]
	});
}
var WorldMap = (0, import_react.lazy)(() => import("./world-map-d398Eq5z.mjs"));
function Home() {
	useContentVersionPoll(true);
	(0, import_react.useEffect)(() => {
		const hash = window.location.hash.replace("#", "");
		if (!hash) return;
		requestAnimationFrame(() => {
			document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			dangerouslySetInnerHTML: { __html: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Person",
				name: site.name,
				description: site.description,
				jobTitle: "Student, researcher, builder",
				url: "/"
			}) }
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Projects, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "world",
				className: "scroll-mt-24 border-t border-border py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-6xl px-4 text-sm text-muted-foreground",
					children: "Loading map…"
				})
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorldMap, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skills, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timeline, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pricing, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cta, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {})
	] });
}
//#endregion
export { Home as component };
