import { ArrowUpRight, BadgeCheck, Medal, Trophy } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { awards, certifications } from "@/data/portfolio";
import { cn } from "@/utils/cn";

/** Full class strings so Tailwind keeps them in the build. */
const AWARD_STYLES = {
  gold: {
    tile: "bg-gradient-to-br from-[#f5a524] to-[#ffd08a] text-ink shadow-[0_14px_28px_-12px_rgba(245,165,36,0.85)]",
    glow: "bg-gold/25",
    badge: "bg-ink text-glow shadow-[0_10px_24px_-12px_rgba(27,18,56,0.85)]",
  },
  violet: {
    tile: "bg-gradient-to-br from-violet to-violet-2 text-white shadow-[0_14px_28px_-12px_rgba(91,52,232,0.9)]",
    glow: "bg-violet/25",
    badge: "border border-violet/20 bg-violet/10 text-violet shadow-[0_10px_24px_-14px_rgba(91,52,232,0.7)]",
  },
} as const;

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="relative bg-paper"
    >
      <div className="shell py-20 md:py-24 lg:py-28">
        <SectionIntro
          kicker="Milestones"
          title={
            <span id="achievements-title">
              Achievements &amp; Certifications
            </span>
          }
          lede="Major competitive awards and skill-verifications that validate my capabilities in technical problem solving and data operations."
        />

        {/* Awards */}
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-5">
          {awards.map((award, index) => {
            const style = AWARD_STYLES[award.tone];
            const Icon = award.tone === "gold" ? Trophy : Medal;

            return (
              <Reveal key={award.title} delay={index * 90} className="h-full">
                <article className="card-lift group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-violet/10 bg-ivory p-6 md:p-8">
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl",
                      style.glow,
                    )}
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105",
                        style.tile,
                      )}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em]",
                        style.badge,
                      )}
                    >
                      {award.place}
                    </span>
                  </div>

                  <h3 className="relative mt-6 font-display text-[1.6rem] font-medium leading-[1.12] tracking-[-0.02em] text-ink md:text-[1.75rem]">
                    {award.title}
                  </h3>
                  <p className="relative mt-2.5 text-[13px] leading-relaxed text-muted">
                    {award.by}
                  </p>

                  <ul className="relative mt-5 space-y-2.5 border-t border-ink/10 pt-5">
                    {award.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.68] text-ink/80"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-violet/70"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {award.link && (
                    <div className="relative mt-auto pt-7">
                      <a
                        href={award.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary group/link px-5 py-3 text-[13.5px]"
                      >
                        Visit
                        <ArrowUpRight
                          className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Certifications */}
        <Reveal className="mt-14 md:mt-16">
          <div className="flex items-center gap-3">
            <BadgeCheck
              className="h-4 w-4 shrink-0 text-violet"
              aria-hidden="true"
            />
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Certifications
            </h3>
            <span aria-hidden="true" className="h-px flex-1 bg-ink/10" />
          </div>

          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {certifications.map((certification) => (
              <li
                key={certification.title}
                className="card-lift group flex items-start justify-between gap-4 rounded-[24px] border border-violet/10 bg-ivory/85 p-5"
              >
                <div>
                  <p className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {certification.title}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-muted">
                    {certification.issuer}
                  </p>
                </div>
                <BadgeCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-violet"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
