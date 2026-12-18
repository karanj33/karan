import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { navItems, profile, type NavId } from "@/data/portfolio";
import { cn } from "@/utils/cn";

export function Header() {
  const [active, setActive] = useState<NavId>("home");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  /* Highlight the section currently in the middle of the viewport. */
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id as NavId);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Header background + reading-progress line. */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 10);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  /* Mobile menu: lock the page, close on Escape, close when resizing up. */
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const handleNav = (id: NavId) => {
    setActive(id);
    closeMenu();
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
          scrolled
            ? "border-violet/12 bg-paper/85 shadow-[0_14px_36px_-24px_rgba(63,36,160,0.5)] backdrop-blur-xl"
            : "border-transparent bg-paper/70 backdrop-blur-md",
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-3 md:h-20">
          <a
            href="#home"
            onClick={() => handleNav("home")}
            className="group flex items-center gap-3"
            aria-label="Karan Jatavath, back to top"
          >
            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet to-violet-2 font-display text-[17px] font-medium italic leading-none text-white shadow-[0_12px_26px_-10px_rgba(91,52,232,0.9)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              KJ
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-glow ring-2 ring-paper shadow-[0_0_12px_rgba(201,180,255,0.95)]"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[18px] font-medium tracking-[-0.01em] text-ink sm:text-[19px]">
                Karan Jatavath
              </span>
              <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-violet sm:block">
                {profile.tagline}
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-violet/12 bg-white/70 p-1.5 shadow-[0_16px_36px_-26px_rgba(63,36,160,0.6)] backdrop-blur lg:flex"
          >
            {navItems.map((item) => {
              const current = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNav(item.id)}
                  aria-current={current ? "location" : undefined}
                  className="nav-pill"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={closeMenu}
              className="btn btn-soft group hidden px-5 py-2.5 text-[13px] sm:inline-flex"
            >
              Let’s talk
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="btn btn-icon lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-violet via-violet-2 to-[#f0a6ff] shadow-[0_0_14px_rgba(138,99,255,0.85)] transition-opacity duration-300",
            scrolled ? "opacity-100" : "opacity-0",
          )}
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-paper/95 backdrop-blur-xl md:top-20 lg:hidden"
        >
          <div className="shell flex min-h-full flex-col py-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Menu
            </p>

            <nav
              aria-label="Mobile"
              className="mt-4 flex flex-col divide-y divide-ink/10 border-y border-ink/10"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNav(item.id)}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="font-display text-[2rem] font-medium leading-none tracking-[-0.02em] text-ink transition-colors group-hover:text-violet">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={closeMenu}
                className="btn btn-primary px-5 py-3 text-sm"
              >
                Let’s talk
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.resumeUrl}
                onClick={closeMenu}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Karan Jatavath resume PDF in a new tab"
                className="btn btn-soft px-5 py-3 text-sm"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            </div>

            <div className="mt-auto pt-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Direct lines
              </p>
              <ul className="mt-4 space-y-3 text-[15px] text-ink/85">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-3 transition-colors hover:text-violet"
                  >
                    <Mail className="h-[18px] w-[18px] text-violet" aria-hidden="true" />
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 transition-colors hover:text-violet"
                  >
                    <LinkedInIcon className="h-[18px] w-[18px] text-violet" />
                    linkedin.com/in/karan-jatavath
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 transition-colors hover:text-violet"
                  >
                    <GitHubIcon className="h-[18px] w-[18px] text-violet" />
                    github.com/karanj33
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
