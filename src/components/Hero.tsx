import { ArrowDownRight, FileText, Mail } from "lucide-react";
import portrait from "@/assets/karan.jpg";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/portfolio";

function Portrait() {
  return (
    <figure
      className="rise mx-auto my-[18px] flex w-full max-w-[28rem] flex-col items-center gap-3 md:col-start-2 md:row-span-2 md:row-start-1 md:my-0 md:self-center md:gap-6"
      style={{ animationDelay: "180ms" }}
    >
      <div className="avatar-halo relative grid aspect-square w-[min(49vw,13rem)] place-items-center md:w-[86%]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="bg-dots-ink absolute -right-6 top-1 hidden size-24 opacity-60 md:block" />
          <div className="absolute inset-[5%] rounded-full border border-violet/20" />
          <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-violet/35">
            <span className="absolute left-[80%] top-[10%] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-2 ring-4 ring-violet/10" />
            <span className="absolute left-[10%] top-[80%] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet ring-4 ring-violet/10" />
          </div>
        </div>
        <div className="avatar-ring w-[84%] overflow-hidden">
          <img
            src={portrait}
            width={460}
            height={460}
            alt={profile.name}
            fetchPriority="high"
            draggable={false}
            className="aspect-square w-full object-cover transition-transform duration-700 motion-safe:hover:scale-[1.025]"
          />
        </div>
      </div>

      <figcaption className="profile-caption">
        <p>
          {profile.branch} <span aria-hidden="true">|</span>{" "}
          {profile.location}
        </p>
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="hero-section relative isolate overflow-hidden"
    >
      <div className="shell grid content-center pb-10 pt-6 text-center md:py-8 md:text-left lg:grid-cols-[1.25fr_1fr] lg:gap-x-[5vw]">
        <div className="self-end">
          <p className="rise inline-flex items-center gap-2.5 rounded-full border border-violet/15 bg-white/70 px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-violet md:text-[11px]">
            <span
              className="dot-pulse size-1.5 rounded-full bg-violet ring-4 ring-violet/10"
              aria-hidden="true"
            />
            {profile.availability}
          </p>
          <p
            className="rise mb-1 mt-3 text-lg font-medium text-muted md:mb-2 md:mt-7 md:text-[22px]"
            style={{ animationDelay: "60ms" }}
          >
            Hi, I&apos;m
          </p>
          <h1
            id="hero-title"
            className="rise font-display text-[min(12vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.04em] md:text-[min(8.2vw,6.65rem)]"
            style={{ animationDelay: "120ms" }}
          >
            {profile.firstName}{" "}
            <span className="ml-[0.08em] italic text-violet md:ml-0 md:block">
              {profile.lastName}
              <span className="not-italic">.</span>
            </span>
          </h1>
        </div>

        <Portrait />

        <div className="self-start md:mt-7">
          <p
            className="rise mx-auto mt-4 max-w-[56ch] text-pretty text-[15px] leading-[1.6] text-muted md:mx-0 md:mt-6 md:leading-[1.75] lg:text-[16px]"
            style={{ animationDelay: "250ms" }}
          >
            {profile.summary}
          </p>
          <div
            className="rise mt-5 flex flex-wrap items-center justify-center gap-3 gap-y-4 text-[13px] min-[350px]:text-sm md:mt-8 md:justify-start"
            style={{ animationDelay: "300ms" }}
          >
            <a
              href="#projects"
              className="btn btn-primary group min-h-12 px-3 min-[350px]:px-4 sm:px-5 min-[1120px]:px-6"
            >
              Explore my work
              <ArrowDownRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Karan Jatavath resume PDF in a new tab"
              className="btn btn-soft group min-h-12 px-3 min-[350px]:px-4 sm:px-5 min-[1120px]:px-6"
            >
              <FileText
                className="size-4 transition-transform duration-300 group-hover:-rotate-6"
                aria-hidden="true"
              />
              Resume
            </a>
            <div className="flex items-center gap-2.5 min-[1120px]:ml-2 min-[1120px]:border-l min-[1120px]:border-violet/15 min-[1120px]:pl-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Karan Jatavath on GitHub"
                className="btn btn-icon"
              >
                <GitHubIcon className="size-[18px]" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Karan Jatavath on LinkedIn"
                className="btn btn-icon"
              >
                <LinkedInIcon className="size-[18px]" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Karan Jatavath"
                className="btn btn-icon"
              >
                <Mail className="size-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
