import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Reveal, SectionHeading } from "@/components/reveal";
import { SectionStage } from "@/components/ui/section-stage";
import { testimonials } from "@/data/content";

const AUTOPLAY_MS = 6000;

export function Testimonials() {
  const [[index, direction], setPage] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = testimonials.length;

  const go = useCallback(
    (next: number, dir: number) => setPage([((next % count) + count) % count, dir]),
    [count],
  );
  const prev = useCallback(() => go(index - 1, -1), [go, index]);
  const next = useCallback(() => go(index + 1, 1), [go, index]);

  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const id = window.setTimeout(next, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, reduce, next, count]);

  const t = testimonials[index];

  const variants = {
    enter: (dir: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? 48 : -48, filter: "blur(6px)" }),
    center: { opacity: 1, x: 0, filter: "blur(0px)" },
    exit: (dir: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? -48 : 48, filter: "blur(6px)" }),
  };

  return (
    <SectionStage
      id="testimonials"
      variant="cool"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What people say"
            title="Placeholders, on purpose."
            subtitle="Placeholder quotes until real endorsements arrive — none are claimed as genuine."
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-[var(--shadow-border)] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground active:scale-[0.96]"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-[var(--shadow-border)] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground active:scale-[0.96]"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </Reveal>

      <div className="relative mt-12">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-4 left-2 select-none font-display text-[7rem] leading-none text-accent/10 sm:text-[9rem]"
        >
          <Quote className="size-20" strokeWidth={1} />
        </span>

        <div className="relative min-h-[18rem] sm:min-h-[15rem]" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduce ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              drag={reduce || count < 2 ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) next();
                else if (info.offset.x > 60) prev();
              }}
              className="flex h-full cursor-grab flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-border)] active:cursor-grabbing sm:p-8"
            >
              <blockquote className="flex-1 text-lg leading-relaxed text-foreground sm:text-xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-display text-sm tracking-wide text-accent">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm font-medium">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {t.role} · {t.organization}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Testimonials">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => go(i, i > index ? 1 : -1)}
                className="group p-1.5"
              >
                <span
                  className={
                    i === index
                      ? "block h-1 w-7 rounded-full bg-accent transition-all duration-300"
                      : "block h-1 w-3 rounded-full bg-border transition-all duration-300 group-hover:w-5 group-hover:bg-muted-foreground"
                  }
                />
              </button>
            ))}
          </div>
          <span className="mono ml-auto text-[11px] tabular-nums text-subtle">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </div>
      </div>
    </SectionStage>
  );
}
