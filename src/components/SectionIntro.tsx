import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/utils/cn";

type SectionIntroProps = {
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionIntro({
  kicker,
  title,
  lede,
  tone = "light",
  className,
}: SectionIntroProps) {
  const dark = tone === "dark";

  return (
    <Reveal className={className}>
      <header className="max-w-3xl">
        <div
          className={cn(
            "flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em]",
            dark ? "text-glow" : "text-violet",
          )}
        >
          <span aria-hidden="true" className="h-px w-7 bg-current" />
          <span>{kicker}</span>
        </div>

        <h2
          className={cn(
            "mt-4 font-display text-[clamp(2.05rem,4.4vw,3.2rem)] font-medium leading-[1.03] tracking-[-0.028em]",
            dark ? "text-paper" : "text-ink",
          )}
        >
          {title}
        </h2>

        {lede ? (
          <p
            className={cn(
              "mt-4 max-w-2xl text-[14.5px] leading-[1.78] md:text-[15.5px]",
              dark ? "text-paper/65" : "text-muted",
            )}
          >
            {lede}
          </p>
        ) : null}
      </header>
    </Reveal>
  );
}
