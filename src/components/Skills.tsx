import { useState } from "react";
import { Info, MousePointerClick } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { skills } from "@/data/portfolio";

type Skill = (typeof skills)[number];

export function Skills() {
  const [selected, setSelected] = useState<Skill | null>(null);
  const HintIcon = selected ? Info : MousePointerClick;

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      tabIndex={-1}
      className="skills-page border-y border-violet/10 bg-ivory outline-none"
    >
      <div className="shell">
        <SectionIntro
          kicker="Expertise"
          title={
            <span id="skills-title">
              Technical <em className="text-violet">Skills</em>
            </span>
          }
        />
        <Reveal className="skills-overview">
          <ul className="skills-grid" aria-labelledby="skills-title">
            {skills.map((skill) => (
              <li key={skill.name} className="skill-item">
                <img
                  src={skill.icon}
                  alt=""
                  width={40}
                  height={40}
                  className="skill-icon"
                />
                <div>
                  <h3>{skill.name}</h3>
                  <p className="skill-detail">{skill.detail}</p>
                </div>
                <button
                  type="button"
                  className="skill-select"
                  aria-label={`${skill.name} details`}
                  aria-pressed={selected === skill}
                  aria-controls="skill-note"
                  onClick={() => setSelected(selected === skill ? null : skill)}
                />
              </li>
            ))}
          </ul>
          <p id="skill-note" role="status" className="skill-note">
            <HintIcon
              aria-hidden="true"
              className="size-4 shrink-0 text-violet"
            />
            <span>{selected?.detail ?? "Select a skill for details"}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
