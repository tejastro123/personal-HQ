import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Reveal, SectionHeading } from "@/components/reveal";
import { SectionStage } from "@/components/ui/section-stage";
import { skillGroups } from "@/data/content";
import { usePublicSiteSettings } from "@/lib/use-public-content";
import { cn } from "@/lib/utils";

export function Skills() {
  const settings = usePublicSiteSettings();
  const home = settings.home;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const group = skillGroups[active];

  return (
    <SectionStage id="skills" variant="cool">
      <Reveal>
        <SectionHeading
          eyebrow="Capabilities"
          title={home.skillsTitle || "A working stack, not a scoreboard."}
          subtitle={
            home.skillsSubtitle ||
            "No fake proficiency bars. These are the languages and ideas in active use."
          }
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Category rail */}
        <Reveal className="lg:col-span-4">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {skillGroups.map((g, i) => {
              const isActive = i === active;
              return (
                <button
                  key={g.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    "relative flex shrink-0 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-[border-color,background-color,color,transform] duration-200 ease-out lg:w-full",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "border-accent/50 bg-accent/8 text-foreground lg:-translate-x-1.5"
                      : "border-border bg-card/60 text-muted-foreground hover:border-border-strong hover:text-foreground",
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden
                      className={cn(
                        "size-1.5 rounded-full transition-all duration-300",
                        isActive
                          ? "scale-100 bg-accent shadow-[0_0_8px_var(--accent)]"
                          : "scale-75 bg-border",
                      )}
                    />
                    <span className="text-sm font-medium">{g.title}</span>
                  </span>
                  <span className="mono text-[10px] tabular-nums text-subtle">
                    {String(g.items.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Focused panel */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={group.title}
              initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: reduce ? 0.12 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-border)] sm:p-8"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent-2/4"
              />
              <div className="relative">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl tracking-tight sm:text-3xl">{group.title}</h3>
                  <span className="mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                    {group.items.length} skills
                  </span>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item, j) => (
                    <motion.li
                      key={item}
                      initial={reduce ? false : { opacity: 0, scale: 0.9, y: 6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        duration: reduce ? 0.1 : 0.3,
                        delay: reduce ? 0 : j * 0.035,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <span className="chip-glow inline-block cursor-default rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-muted-foreground transition-[transform,border-color,color] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/40 hover:text-foreground">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Marquee */}
      <Reveal delay={0.1}>
        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card/60 py-3">
          <div className="marquee-track mono text-[11px] uppercase tracking-[0.18em] text-subtle">
            {[...skillGroups.flatMap((g) => g.items), ...skillGroups.flatMap((g) => g.items)].map(
              (item, idx) => (
                <span key={`${item}-${idx}`} className="whitespace-nowrap">
                  {item}
                  <span className="ml-10 text-accent/50">◆</span>
                </span>
              ),
            )}
          </div>
        </div>
      </Reveal>
    </SectionStage>
  );
}
