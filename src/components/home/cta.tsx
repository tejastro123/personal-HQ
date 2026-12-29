import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { TiltCard } from "@/components/ui/tilt";
import { DepthReveal } from "@/components/ui/depth";
import { SectionStage } from "@/components/ui/section-stage";
import { usePublicSiteSettings } from "@/lib/use-public-content";

function MagneticLink({
  href,
  children,
  variant,
  size,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "default" | "outline" | "warm";
  size?: "lg";
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.3 });
  const sy = useSpring(my, { stiffness: 220, damping: 18, mass: 0.3 });
  const x = useTransform(sx, (v) => `${v}px`);
  const y = useTransform(sy, (v) => `${v}px`);

  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) * 0.22);
    my.set((e.clientY - r.top - r.height / 2) * 0.3);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div style={reduce ? undefined : { x, y }} className="inline-flex">
      <Button asChild size={size} variant={variant} className={className}>
        <a ref={ref} href={href} onMouseMove={onMove} onMouseLeave={onLeave} className="btn-sheen">
          {children}
        </a>
      </Button>
    </motion.div>
  );
}

export function Cta() {
  const settings = usePublicSiteSettings();
  const home = settings.home;
  const cardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(30);
  const sgX = useSpring(glowX, { stiffness: 60, damping: 20 });
  const sgY = useSpring(glowY, { stiffness: 60, damping: 20 });
  const background = useTransform(
    [sgX, sgY],
    ([x, y]) =>
      `radial-gradient(560px circle at ${x}% ${y}%, color-mix(in oklab, var(--accent) 14%, transparent), transparent 60%)`,
  );

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    glowX.set(((e.clientX - r.left) / r.width) * 100);
    glowY.set(((e.clientY - r.top) / r.height) * 100);
  }

  return (
    <SectionStage
      id="cta"
      variant="warm"
      pad={false}
      className="py-24 sm:py-32"
      containerClassName="relative"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <DepthReveal y={36}>
        <TiltCard
          intensity={4}
          className="glass frame-panel max-w-3xl rounded-2xl border border-border/80 shadow-[var(--shadow-lift)]"
        >
          <div
            ref={cardRef}
            onPointerMove={onPointerMove}
            className="relative z-10 overflow-hidden rounded-[1.35rem] p-6 sm:p-10"
          >
            <motion.span
              aria-hidden
              style={reduce ? undefined : { background }}
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            />
            <div className="relative">
              <p className="mono section-rail text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                {home.ctaEyebrow || "Next"}
              </p>
              <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-6xl lg:text-7xl">
                {home.ctaTitle || "Have an ambitious idea?"}
                <span className="gradient-text-warm">.</span>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                {home.ctaBody || "Let's turn it into something real."}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <MagneticLink href={home.ctaPrimaryHref || "#contact"} size="lg" variant="warm">
                  {home.ctaPrimaryLabel || "Let's work together"}
                  <ArrowRight />
                </MagneticLink>
                <MagneticLink href={home.ctaSecondaryHref || "#work"} size="lg" variant="outline">
                  {home.ctaSecondaryLabel || "View My Work"}
                </MagneticLink>
              </div>
            </div>
          </div>
        </TiltCard>
      </DepthReveal>
    </SectionStage>
  );
}
