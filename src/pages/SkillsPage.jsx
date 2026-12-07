import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SKILL_GROUPS, PROJECTS, UI_TEXT } from "../data/portfolioData";

export default function SkillsPage({
  lang,
  onSelectProject,
  onJumpToProjectsWithSkill,
}) {
  const [selectedSkill, setSelectedSkill] = useState("React");
  const t = UI_TEXT[lang].skills;

  const matchingProjects = PROJECTS.filter((p) =>
    p.stack.some((s) => s.toLowerCase() === selectedSkill.toLowerCase()),
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          {t.title}
        </h1>
        <p className="mt-2 text-sm text-white/60">{t.subtitle}</p>
      </div>

      {/* Kategori Kartları */}
      <div className="grid gap-4 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category} className="bento-card rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-white/45">
              {group.category}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => {
                const isSelected = selectedSkill === skill;
                return (
                  <button
                    key={skill}
                    onClick={() => setSelectedSkill(skill)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition cursor-pointer ${
                      isSelected
                        ? "border-white bg-white text-black font-medium"
                        : "border-white/15 bg-white/5 text-white/75 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Eşleşen Projeler */}
      <div className="bento-card rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-white/45">
              {t.matchingProjects} ({matchingProjects.length})
            </span>
            <h3 className="mt-1 text-lg font-semibold text-white">
              {selectedSkill}
            </h3>
          </div>

          <button
            onClick={() => onJumpToProjectsWithSkill(selectedSkill)}
            className="font-mono text-xs text-white/75 transition hover:text-white cursor-pointer"
          >
            {t.openInArchive}
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {matchingProjects.map((project) => (
            <button
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group flex items-start justify-between rounded-2xl border border-white/10 bg-[#121212] p-4 text-left transition hover:border-white/30 cursor-pointer"
            >
              <div>
                <div className="font-mono text-[10px] text-white/45">
                  {project.number}
                </div>
                <div className="mt-1 text-sm font-medium text-white">
                  {project.title}
                </div>
                <div className="mt-1 text-xs text-white/55">
                  {project.category}
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-white/35 transition group-hover:text-white" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
