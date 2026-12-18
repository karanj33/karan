import { Award, School } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { education } from "@/data/portfolio";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative overflow-hidden bg-ink text-paper"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid-light mask-edu absolute inset-0" />
        <div className="float-slower absolute -left-40 bottom-[-20%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,77,255,0.55),transparent_65%)]" />
        <div className="float-slow absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(240,166,255,0.3),transparent_66%)]" />
      </div>

      <div className="shell relative py-20 md:py-24 lg:py-28">
        <SectionIntro
          tone="dark"
          kicker="Academic journey"
          title={<span id="education-title">Education</span>}
          lede="Structuring a robust foundation in engineering, mathematical analysis, and machine intelligence models."
        />

        <div className="mt-10 md:mt-14">
          {education.map((item, index) => (
            <Reveal
              key={item.degree}
              delay={index * 70}
              className={index > 0 ? "mt-4 md:mt-5" : undefined}
            >
              <article className="grid gap-4 md:grid-cols-12 md:gap-8">
                {/* When */}
                <div className="md:col-span-3 md:pt-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-glow/25 bg-glow/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-glow shadow-[0_0_22px_-6px_rgba(201,180,255,0.7)]">
                    {item.period}
                  </span>
                  <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.2em] text-paper/45">
                    {item.level}
                  </p>
                </div>

                {/* What */}
                <div className="group rounded-[32px] border border-white/10 bg-white/[0.05] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-glow/35 hover:bg-white/[0.075] hover:shadow-[0_0_44px_-14px_rgba(138,99,255,0.65)] md:col-span-9 md:p-8">
                  <h3 className="font-display text-[1.65rem] font-medium leading-[1.12] tracking-[-0.02em] text-paper md:text-[1.95rem]">
                    {item.degree}
                  </h3>

                  <p className="mt-3 flex items-start gap-2.5 text-[13.5px] leading-relaxed text-paper/60">
                    <School
                      className="mt-0.5 h-4 w-4 shrink-0 text-paper/40"
                      aria-hidden="true"
                    />
                    <span>{item.institution}</span>
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/10 pt-5">
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-glow"
                      aria-hidden="true"
                    >
                      <Award className="h-[18px] w-[18px]" />
                    </span>

                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper/45">
                        Academic score
                      </p>
                      <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-[13px] font-medium text-paper">
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-paper/55">
                          CGPA
                        </span>
                        <span className="font-display text-[1.35rem] font-medium leading-none text-glow">
                          {item.cgpa.toFixed(2)} / 10.00
                        </span>
                      </p>
                    </div>

                    <span
                      className="ml-auto hidden h-1.5 w-28 overflow-hidden rounded-full bg-white/10 sm:block lg:w-36"
                      aria-hidden="true"
                    >
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-violet-2 to-glow"
                        style={{ width: `${item.cgpa * 10}%` }}
                      />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
