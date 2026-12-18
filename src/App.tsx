import { useEffect } from "react";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function App() {
  // On deep links the portrait and text above the target must finish sizing first.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled || hash !== window.location.hash) return;
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
      </main>

      <Contact />

    </div>
  );
}
