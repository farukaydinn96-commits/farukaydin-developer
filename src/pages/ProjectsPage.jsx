import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, LayoutGrid, List, ArrowUpRight, X } from "lucide-react";
import { PROJECTS, UI_TEXT } from "../data/portfolioData";

const CATEGORIES = [
  "All",
  "Full-Stack",
  "Frontend",
  "3D & Games",
  "Team Projects",
];

export default function ProjectsPage({
  lang,
  onSelectProject,
  initialSkillFilter,
  clearSkillFilter,
}) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const t = UI_TEXT[lang].projects;

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchCategory = category === "All" || p.category === category;
      const matchSkill =
        !initialSkillFilter ||
        p.stack.some(
          (s) => s.toLowerCase() === initialSkillFilter.toLowerCase(),
        );
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDesc[lang].toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchCategory && matchSkill && matchSearch;
    });
  }, [category, search, initialSkillFilter, lang]);

  return (
    <div className="space-y-6">
      {/* Başlık */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          {t.title}
        </h1>
        <p className="mt-2 text-sm text-white/60">{t.subtitle}</p>
      </div>

      {/* Arama & Görünüm Kontrolleri */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-full border border-white/15 bg-[#0d0d0d] py-2.5 pr-4 pl-10 text-xs text-white placeholder-white/40 outline-none transition focus:border-white/40"
          />
        </div>

        <div className="flex items-center gap-2">
          {initialSkillFilter && (
            <button
              onClick={clearSkillFilter}
              className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-mono text-xs font-medium text-black cursor-pointer"
            >
              <span>Skill: {initialSkillFilter}</span>
              <X className="h-3 w-3" />
            </button>
          )}

          <div className="flex rounded-full border border-white/15 bg-[#0d0d0d] p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`rounded-full p-1.5 transition cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white text-black"
                  : "text-white/50 hover:text-white"
              }`}
              title="Grid View"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`rounded-full p-1.5 transition cursor-pointer ${
                viewMode === "list"
                  ? "bg-white text-black"
                  : "text-white/50 hover:text-white"
              }`}
              title="List View"
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Kategori Sekmeleri */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition cursor-pointer ${
                active
                  ? "border-white bg-white text-black font-medium"
                  : "border-white/15 bg-[#0d0d0d] text-white/65 hover:border-white/40 hover:text-white"
              }`}
            >
              {cat === "All" ? t.all : cat}
            </button>
          );
        })}
      </div>

      {/* Proje Kartları */}
      <motion.div
        layout
        className={
          viewMode === "grid"
            ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            : "flex flex-col gap-3"
        }
      >
        {filtered.map((project) => (
          <motion.div
            layout
            key={project.id}
            onClick={() => onSelectProject(project)}
            className={`bento-card group rounded-2xl p-5 cursor-pointer ${
              viewMode === "list"
                ? "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                : "flex flex-col justify-between"
            }`}
          >
            <div className={viewMode === "list" ? "max-w-xl" : ""}>
              <div className="flex items-center justify-between font-mono text-[11px] text-white/45">
                <span>
                  {project.number} • {project.category}
                </span>
                {viewMode === "grid" && (
                  <ArrowUpRight className="h-4 w-4 text-white/35 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                )}
              </div>

              <h3 className="mt-3 text-base font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                {project.shortDesc[lang]}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:mt-0">
              {project.stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/75"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
