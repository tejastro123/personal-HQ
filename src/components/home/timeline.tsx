import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Reveal, SectionHeading } from "@/components/reveal";
import { SectionStage } from "@/components/ui/section-stage";
import { timeline } from "@/data/content";
import { cn } from "@/lib/utils";

export function Timeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <SectionStage id="timeline">
      <Reveal>
        <SectionHeading eyebrow="Timeline" title="Learning in public, year by year." />
      </Reveal>

      <div className="relative mt-14">
        {/* Center spine (desktop) / left spine (mobile) */}
        <div
          aria-hidden
          className="absolute bottom-0 left-5 top-0 w-px bg-border sm:left-7 lg:left-1/2 lg:-translate-x-px"
        >
          <motion.div
            style={reduce ? undefined : { scaleY: progress }}
            className={cn(
              "w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent-warm",
              reduce && "h-full",
            )}
          />
        </div>

        <ol ref={listRef} className="space-y-10 lg:space-y-16">
          {timeline.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <li key={item.year} className="relative pl-12 sm:pl-16 lg:pl-0">
                {/* Node */}
                <span
                  aria-hidden
                  className="absolute left-0 top-1 flex size-10 items-center justify-center rounded-full border border-border bg-card shadow-[var(--shadow-border)] transition-all duration-300 group-hover:border-accent/50 sm:left-2 lg:left-1/2 lg:-translate-x-1/2"
                >
                  <span className="size-2.5 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
                </span>

                <Reveal delay={0.05}>
                  <div
                    className={cn(
                      "lg:w-[calc(50%-2.5rem)]",
                      isLeft ? "lg:mr-auto lg:text-right" : "lg:ml-auto",
                    )}
                  >
                    <div className="group relative overflow-hidden rounded-xl border border-border bg-card/80 p-5 shadow-[var(--shadow-border)] transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[var(--shadow-lift)] sm:p-6">
                      {/* Accent edge follows side */}
                      <span
                        aria-hidden
                        className={cn(
                          "absolute inset-y-0 w-[2px] bg-gradient-to-b from-accent via-accent-2 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100",
                          isLeft ? "right-0 rounded-r-xl" : "left-0 rounded-l-xl",
                        )}
                      />
                      <div className="flex items-center gap-3 lg:justify-end">
                        <p className="mono font-mono text-xs tabular-nums tracking-widest text-accent">
                          {item.year}
                        </p>
                        <span
                          aria-hidden
                          className="h-px flex-1 bg-gradient-to-r from-transparent to-border lg:max-w-16"
                        />
                      </div>
                      <h3 className="mt-3 font-display text-xl tracking-tight sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5 lg:justify-end">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="mono rounded-full border border-border bg-background px-2 py-0.5 text-[10px] uppercase tracking-wide text-subtle transition-colors duration-200 group-hover:border-accent/30 group-hover:text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {item.projects?.length ? (
                        <p className="mono mt-3 text-[11px] text-subtle lg:text-right">
                          {item.projects.join(" · ")}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </SectionStage>
  );
}
