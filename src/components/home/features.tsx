import { Compass, Cpu, FlaskConical, Layers } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/reveal";
import { SectionStage } from "@/components/ui/section-stage";
import { features } from "@/data/content";

const icons = [FlaskConical, Layers, Cpu, Compass];

export function Features() {
  const railRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.8", "end 0.55"],
  });
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <SectionStage id="value">
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-rail mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              From idea → system.
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl lg:text-[2.75rem]">
              How the work actually happens.
            </h2>
          </div>
          <p className="mono text-[11px] uppercase tracking-[0.18em] text-subtle">
            Four stations · one rail
          </p>
        </div>
      </Reveal>

      <div ref={railRef} className="relative mt-14">
        {/* Desktop horizontal rail */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 right-0 top-[27px] hidden h-px bg-border lg:block"
        >
          <motion.div
            style={reduce ? undefined : { scaleX: lineScaleX }}
            className={`h-px w-full origin-left bg-gradient-to-r from-accent via-accent-2 to-accent-warm ${reduce ? "w-full" : ""}`}
          />
        </div>
        {/* Mobile vertical rail */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-4 left-[27px] top-4 w-px bg-border lg:hidden"
        >
          <motion.div
            style={reduce ? undefined : { scaleY: lineScaleY }}
            className={`h-full w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent-warm ${reduce ? "h-full" : ""}`}
          />
        </div>

        <ol className="relative grid gap-8 lg:grid-cols-4 lg:gap-6">
          {features.map((f, i) => {
            const Icon = icons[i] ?? Layers;
            return (
              <li key={f.title} className="group relative pl-20 lg:pl-0 lg:pt-20">
                {/* Station node */}
                <span
                  aria-hidden
                  className="absolute left-0 top-0 flex size-14 items-center justify-center rounded-full border border-border bg-card shadow-[var(--shadow-border)] transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:border-accent/50 group-hover:shadow-[0_0_24px_-6px_var(--accent)] lg:left-0 lg:top-0"
                >
                  <span className="mono text-xs tabular-nums text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <div className="flex items-start gap-3 lg:block">
                  <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/8 text-accent transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/14 lg:mt-0">
                    <Icon className="size-4" strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0 lg:mt-5">
                    <h3 className="font-display text-xl tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {f.description}
                    </p>
                    <span
                      aria-hidden
                      className="mt-4 block h-px w-8 rounded bg-gradient-to-r from-accent to-transparent transition-all duration-300 ease-out group-hover:w-16"
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </SectionStage>
  );
}
