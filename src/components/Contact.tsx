import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/portfolio";
import { cn } from "@/utils/cn";

const iconTileClass =
  "grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet to-violet-2 text-white shadow-[0_12px_24px_-12px_rgba(91,52,232,0.85)] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:shadow-[0_16px_30px_-10px_rgba(138,99,255,0.9)]";

const rowLabelClass =
  "block font-mono text-[9px] uppercase tracking-[0.18em] text-paper/45";

const rowValueClass = "mt-1 block truncate text-[14px] text-paper/90";

/** Contact call-to-action + page footer. */
export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const field = document.createElement("textarea");
        field.value = profile.email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        document.body.removeChild(field);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const scrollToTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-ink-2 text-paper"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid-light mask-footer absolute inset-0" />
        <div className="float-slower absolute -bottom-40 left-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,77,255,0.55),transparent_65%)]" />
        <div className="float-slow absolute -top-32 right-[-5%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(240,166,255,0.3),transparent_65%)]" />
      </div>

      <div className="shell relative pb-8 pt-20 md:pt-28 lg:pt-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-glow">
              Next step
            </p>
            <h2
              id="contact-title"
              className="mt-5 font-display text-[clamp(2.35rem,5.2vw,4.1rem)] font-medium leading-[1.0] tracking-[-0.03em] text-paper"
            >
              Let’s turn your data into{" "}
              <span className="italic text-glow">decisions.</span>
            </h2>
            <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.78] text-paper/65">
              I&apos;m open to entry-level roles in analytics, business intelligence
              and AI. If your team is hiring or you&apos;d like to discuss a project,
              I&apos;d love to hear from you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="btn btn-glow group px-6 py-3.5 text-sm"
              >
                Email me
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                aria-live="polite"
                className={cn(
                  "btn px-6 py-3.5 text-sm",
                  copied ? "btn-glow" : "btn-glass",
                )}
              >
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                {copied ? "Email copied" : "Copy email"}
              </button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-sm md:p-7">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-paper/45">
                Direct lines
              </p>

              <ul className="mt-3 divide-y divide-white/10">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className={iconTileClass} aria-hidden="true">
                      <Mail className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={rowLabelClass}>Email</span>
                      <span
                        className={cn(
                          rowValueClass,
                          "transition-colors duration-300 group-hover:text-paper",
                        )}
                      >
                        {profile.email}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-paper/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-glow"
                      aria-hidden="true"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className={iconTileClass} aria-hidden="true">
                      <LinkedInIcon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={rowLabelClass}>LinkedIn</span>
                      <span
                        className={cn(
                          rowValueClass,
                          "transition-colors duration-300 group-hover:text-paper",
                        )}
                      >
                        linkedin.com/in/karan-jatavath
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-paper/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-glow"
                      aria-hidden="true"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className={iconTileClass} aria-hidden="true">
                      <GitHubIcon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={rowLabelClass}>GitHub</span>
                      <span
                        className={cn(
                          rowValueClass,
                          "transition-colors duration-300 group-hover:text-paper",
                        )}
                      >
                        github.com/karanj33
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-paper/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-glow"
                      aria-hidden="true"
                    />
                  </a>
                </li>

                <li className="flex items-center gap-4 py-4">
                  <span className={iconTileClass} aria-hidden="true">
                    <MapPin className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={rowLabelClass}>Based in</span>
                    <span className={rowValueClass}>{profile.location}</span>
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 text-[12px] text-paper/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Karan Jatavath. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="btn btn-glass group w-fit px-4 py-2 text-[12px]"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
