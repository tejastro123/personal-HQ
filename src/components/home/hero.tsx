import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { metrics } from "@/data/content";
import { site } from "@/data/site";
import { usePublicSiteSettings } from "@/lib/use-public-content";
import { AnimatedMetric } from "@/components/home/metrics";

export function Hero() {
  const reduce = useReducedMotion();
  const settings = usePublicSiteSettings();
  const home = settings.home;

  return (
    <section id="home" className="journal-hero relative scroll-mt-20 overflow-hidden border-b border-border">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pb-14 sm:pt-16 lg:px-10 lg:pt-20">
        <div className="journal-hero-grid grid items-center gap-4 lg:grid-cols-[1.03fr_.97fr] lg:gap-2">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 py-4 lg:py-8"
          >
            <div className="journal-kicker mono flex items-center gap-3 text-[11px] uppercase tracking-[.19em] text-muted-foreground">
              <span className="journal-kicker-mark" aria-hidden />
              <span>{home.heroEyebrow || site.eyebrow}</span>
              <span className="text-subtle">/</span>
              <span>Independent practice · est. 2021</span>
            </div>
            <h1 className="journal-title mt-7 max-w-[760px] font-display text-[clamp(3.35rem,7.5vw,6.5rem)] leading-[.94] tracking-[-.055em] text-foreground">
              {(home.heroHeadline || "Building ambitious ideas into real systems.") === "Building ambitious ideas into real systems." ? (
                <>Building ambitious ideas into <span className="journal-heading-highlight">real <span>systems.</span></span></>
              ) : home.heroHeadline}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {settings.bio || site.bio}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="journal-button-primary gap-3 rounded-none px-5">
                <a href={home.heroCtaPrimaryHref || "#work"}>
                  {home.heroCtaPrimaryLabel || "Explore My Work"}<ArrowRight className="size-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="journal-button-secondary rounded-none px-5">
                <a href={home.heroCtaSecondaryHref || "#contact"}>
                  {home.heroCtaSecondaryLabel || "Let's Connect"}
                </a>
              </Button>
            </div>
            <div className="journal-availability mono mt-8 flex items-center gap-3 text-[11px] uppercase tracking-[.14em] text-muted-foreground">
              <span className="journal-status-dot" aria-hidden />
              <span>{home.availability || site.availability}</span>
              <span className="text-border-strong">·</span>
              <span>{home.availabilityDomains || site.availabilityDomains}</span>
            </div>
          </motion.div>

          <motion.figure
            initial={reduce ? false : { opacity: 0, scale: .97, x: 12 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: .8, delay: .12, ease: [0.22, 1, 0.36, 1] }}
            className="journal-figure relative mx-auto w-full max-w-[590px] lg:-mr-7"
          >
            <div className="journal-figure-rule absolute left-[11%] right-[6%] top-[11%] border-t border-border" />
            <div className="journal-figure-index mono absolute left-[10%] top-[7%] text-[10px] uppercase tracking-[.2em] text-subtle">Fig. 01 · Orbit study</div>
            <div className="journal-figure-stamp mono absolute right-[9%] top-[17%] z-10 rotate-6 border border-accent-2 px-2 py-1 text-[9px] uppercase tracking-[.14em] text-accent-2">Field notes / 001</div>
            <motion.img
              src="/images/orbital-atlas.png"
              alt="Ink illustration of a ringed planet, orbit paths, and a small moon"
              className="journal-orbit-art mx-auto block w-[94%] object-contain"
              animate={reduce ? undefined : { y: [0, -5, 0], rotate: [0, .35, 0] }}
              transition={reduce ? undefined : { duration: 8, repeat: Infinity, ease: "easeInOut" }}
              fetchPriority="high"
            />
            <svg
              className="journal-motion-graphic"
              viewBox="0 0 600 600"
              role="presentation"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="orbit-trace" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
                  <stop offset="55%" stopColor="var(--accent)" stopOpacity=".72" />
                  <stop offset="100%" stopColor="var(--accent-2)" stopOpacity=".2" />
                </linearGradient>
              </defs>
              <motion.ellipse
                cx="325"
                cy="300"
                rx="255"
                ry="156"
                transform="rotate(-24 325 300)"
                fill="none"
                stroke="url(#orbit-trace)"
                strokeWidth="1.15"
                strokeDasharray="2 7"
                initial={reduce ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: reduce ? 0 : 1.8, delay: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M95 218 C165 88 405 83 526 236"
                fill="none"
                stroke="var(--accent-2)"
                strokeWidth="1"
                strokeDasharray="1 6"
                initial={reduce ? { pathLength: 1, opacity: 0.45 } : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.45 }}
                transition={{ duration: reduce ? 0 : 2.2, delay: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.circle
                cx="72"
                cy="300"
                r="3.5"
                fill="var(--accent-2)"
                animate={reduce ? undefined : {
                  cx: [72, 325, 578, 325, 72],
                  cy: [300, 147, 300, 453, 300],
                }}
                transition={reduce ? undefined : { duration: 24, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle
                cx="127"
                cy="213"
                r="2.5"
                fill="var(--accent)"
                animate={reduce ? undefined : {
                  cx: [127, 325, 523, 325, 127],
                  cy: [213, 95, 213, 331, 213],
                }}
                transition={reduce ? undefined : { duration: 17, repeat: Infinity, ease: "linear", delay: -4 }}
              />
              <motion.circle
                cx="484"
                cy="136"
                r="10"
                fill="none"
                stroke="var(--accent-2)"
                strokeWidth=".8"
                animate={reduce ? undefined : { scale: [0.8, 1.25, 0.8], opacity: [0.28, 0.72, 0.28] }}
                transition={reduce ? undefined : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            </svg>
            <figcaption className="journal-figcaption mono mx-[9%] flex items-center justify-between border-t border-border pt-3 text-[9px] uppercase tracking-[.15em] text-subtle">
              <span>Gravitational systems · ink on paper</span>
              <span>01 — 03</span>
            </figcaption>
            <div className="journal-crosshair absolute bottom-[14%] left-[5%]" aria-hidden>+</div>
          </motion.figure>
        </div>

        <div className="journal-meta-strip mt-10 grid grid-cols-2 border-y border-border sm:grid-cols-4">
          {metrics.map((metric, index) => (
            <div key={metric.label} className="journal-metric px-4 py-4 sm:px-5 sm:py-5">
              <AnimatedMetric value={metric.value} prefix={metric.prefix} infinite={metric.infinite} delay={index * .07} />
              <p className="mono mt-1 text-[10px] uppercase tracking-[.14em] text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </div>
        <a href="#work" className="journal-scroll mono mt-5 inline-flex min-h-11 items-center gap-2 text-[10px] uppercase tracking-[.15em] text-muted-foreground transition-colors hover:text-accent">
          <ArrowDown className="size-3.5" /> Scroll to explore <ArrowUpRight className="size-3" />
        </a>
      </div>
    </section>
  );
}
