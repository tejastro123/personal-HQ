import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHeading } from "@/components/reveal";
import { SectionStage } from "@/components/ui/section-stage";
import { services } from "@/data/content";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <SectionStage id="pricing" variant="warm">
      <Reveal>
        <SectionHeading
          eyebrow="Ways we can work together"
          title="Not a subscription. A conversation."
          subtitle="Three shapes of collaboration — from an intro to a research-grade systems engagement."
        />
      </Reveal>

      <div
        className="mt-12 grid gap-4 lg:grid-cols-3 lg:items-stretch"
        onMouseLeave={() => setHovered(null)}
      >
        {services.map((s, i) => {
          const dimmed = hovered !== null && hovered !== s.id;
          const active = hovered === s.id || (hovered === null && s.featured);
          return (
            <Reveal key={s.id} delay={i * 0.07} className="h-full">
              <article
                onMouseEnter={() => setHovered(s.id)}
                onFocus={() => setHovered(s.id)}
                onBlur={() => setHovered(null)}
                tabIndex={0}
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-6 transition-[transform,opacity,box-shadow,border-color] duration-300 ease-out sm:p-7",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  s.featured
                    ? "border-accent/60 bg-card shadow-[var(--shadow-featured)]"
                    : "border-border bg-card shadow-[var(--shadow-border)]",
                  active && !s.featured && "border-accent/40 shadow-[var(--shadow-lift)] lg:-translate-y-1",
                  active && s.featured && "lg:-translate-y-1.5",
                  dimmed && "opacity-55 lg:scale-[0.985]",
                )}
              >
                {s.featured ? (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-background px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
                    <Sparkles className="size-3" />
                    Most chosen
                  </span>
                ) : null}

                {/* Cursor spotlight on the active card */}
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300",
                    active ? "opacity-100" : "opacity-0",
                  )}
                  style={{
                    background:
                      "radial-gradient(420px circle at 50% 0%, color-mix(in oklab, var(--accent) 9%, transparent), transparent 65%)",
                  }}
                />

                <div className="relative">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {s.name}
                  </p>
                  <p className="mt-3 font-display text-3xl tracking-tight">{s.price}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
                </div>

                <ul className="relative mt-6 flex-1 space-y-2.5">
                  {s.includes.map((item, j) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                      style={{ transitionDelay: `${j * 20}ms` }}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                          active
                            ? "bg-accent/15 text-accent"
                            : "bg-accent/8 text-accent/70",
                        )}
                      >
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className="group relative mt-8 w-full"
                  variant={s.featured ? "default" : "outline"}
                >
                  <a href="#contact">
                    {s.cta}
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                </Button>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionStage>
  );
}
