import { motion, useReducedMotion } from "motion/react";
import { CalendarClock, Cpu, FlaskConical, Rocket, Telescope } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionStage } from "@/components/ui/section-stage";
import { aboutBody, aboutStatement, timeline } from "@/data/content";
import { usePublicSiteSettings } from "@/lib/use-public-content";

const FACTS = [
  { icon: Rocket, label: "Space & rocketry", detail: "BITS Pilani Hyderabad" },
  { icon: FlaskConical, label: "Advanced physics lab", detail: "Experimental work" },
  { icon: Cpu, label: "Quantum tooling", detail: "QUICKIDE · QuCPL" },
  { icon: Telescope, label: "Research-shaped", detail: "Products that ship" },
] as const;

export function About() {
  const settings = usePublicSiteSettings();
  const reduce = useReducedMotion();
  const statement = settings.home.aboutStatement || aboutStatement;
  const paragraphs = settings.home.aboutBody
    ? settings.home.aboutBody
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
    : aboutBody;
  const words = statement.split(" ");

  return (
    <SectionStage id="about" variant="cool">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky editorial statement */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="section-rail mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              About
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              {words.map((word, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.5,
                    delay: reduce ? 0 : i * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                  {i < words.length - 1 ? " " : ""}
                </motion.span>
              ))}
            </h2>

            <dl className="mt-10 grid gap-3 sm:grid-cols-2">
              {FACTS.map((fact, i) => (
                <Reveal key={fact.label} delay={0.1 + i * 0.06}>
                  <div className="group flex items-start gap-3 rounded-xl border border-border/70 bg-card/50 p-3.5 transition-[border-color,background-color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/40 hover:bg-card">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/8 text-accent transition-colors duration-300 group-hover:border-accent/40">
                      <fact.icon className="size-4" strokeWidth={1.6} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-foreground">{fact.label}</span>
                      <span className="mono mt-0.5 block text-[11px] text-subtle">{fact.detail}</span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </dl>

            <Reveal delay={0.35}>
              <div className="mono mt-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-subtle">
                <CalendarClock className="size-3.5 text-accent-warm/70" aria-hidden />
                {timeline.length} chapters and counting
              </div>
            </Reveal>
          </div>
        </div>

        {/* Scrolling biography */}
        <div className="lg:col-span-7">
          <div className="space-y-6">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p
                  className={
                    i === 0
                      ? "text-lg leading-relaxed text-foreground/90 sm:text-xl"
                      : "text-base leading-relaxed text-muted-foreground sm:text-lg"
                  }
                >
                  {i === 0 ? (
                    <>
                      <span className="float-left mr-3 mt-1 font-display text-5xl leading-[0.8] text-accent sm:text-6xl">
                        {p.charAt(0)}
                      </span>
                      {p.slice(1)}
                    </>
                  ) : (
                    p
                  )}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.25}>
              <figure className="relative mt-10 overflow-hidden rounded-2xl border border-border bg-card/60 p-6 shadow-[var(--shadow-border)] sm:p-8">
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/6 via-transparent to-accent-2/5"
                />
                <blockquote className="relative text-base italic leading-relaxed text-foreground/85 sm:text-lg">
                  “Explore the cosmos through code.”
                </blockquote>
                <figcaption className="mono relative mt-4 text-[11px] uppercase tracking-[0.18em] text-subtle">
                  The through-line
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionStage>
  );
}
