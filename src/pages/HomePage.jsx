import { motion } from "framer-motion";
import { ArrowRight, FileText, ArrowUpRight, Radio } from "lucide-react";
import { Github, Linkedin } from "../components/BrandIcons";
import SpotlightCard from "../components/SpotlightCard";
import { PROFILE, UI_TEXT, PROJECTS } from "../data/portfolioData";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const FEATURED_METRICS = {
  "teamsync-ai": "Socket.io • Gemini 4 • RBAC",
  devgear: "Atomic Rollback • Redis Cache",
  gymnote: "iOS / Android / Web • TypeScript",
};

const RECRUITER_PROOF = {
  en: [
    { value: "11+", label: "Live Deployed Builds" },
    { value: "Full-Stack", label: "Web, Mobile & 3D" },
    { value: "AI / LLM", label: "Model Eval Background" },
    { value: "UTC+3", label: "Remote Ready (EU/UK/TR)" },
  ],
  tr: [
    { value: "11+", label: "Yayında Proje" },
    { value: "Full-Stack", label: "Web, Mobil & 3D" },
    { value: "AI / LLM", label: "Model Değerlendirme" },
    { value: "UTC+3", label: "Remote Hazır (EU/UK/TR)" },
  ],
};

export default function HomePage({
  lang,
  setActivePage,
  onSelectProject,
  onOpenCv,
}) {
  const t = UI_TEXT[lang].hero;
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const proofs = RECRUITER_PROOF[lang];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-10"
    >
      {/* Hero Spotlight Kartı */}
      <motion.div variants={itemVariants}>
        <SpotlightCard className="rounded-3xl p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-white/80">
            <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
            {t.badge}
          </div>

          <h1 className="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            {t.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
            {t.subtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActivePage("projects")}
              className="flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-xs font-semibold text-black transition hover:bg-white/85 cursor-pointer"
            >
              {t.ctaPrimary}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={onOpenCv}
              className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-mono text-xs font-medium text-white transition hover:border-white/50 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              {t.ctaSecondary}
            </button>

            <div className="ml-auto flex items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-white/40 hover:text-white"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-white/40 hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* 4'lü Recruiter Proof Metrik Şeridi */}
      <motion.section
        variants={itemVariants}
        className="grid grid-cols-2 gap-3 md:grid-cols-4"
      >
        {proofs.map((item) => (
          <div key={item.label} className="bento-card rounded-2xl px-5 py-4">
            <div className="font-mono text-lg font-semibold tracking-tight text-white">
              {item.value}
            </div>
            <div className="mt-1 text-xs text-white/55">{item.label}</div>
          </div>
        ))}
      </motion.section>

      {/* Öne Çıkan 3 Proje */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-widest text-white/50">
            {t.featuredTitle}
          </h2>
          <button
            onClick={() => setActivePage("projects")}
            className="font-mono text-xs text-white/70 transition hover:text-white cursor-pointer"
          >
            {t.viewAll}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <SpotlightCard
                onClick={() => onSelectProject(project)}
                className="group h-full rounded-2xl p-6 cursor-pointer"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-white/45">
                      <span>{project.category}</span>
                      <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-white">
                      {project.title}
                    </h3>

                    {FEATURED_METRICS[project.id] && (
                      <div className="mt-2 inline-block rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/80">
                        {FEATURED_METRICS[project.id]}
                      </div>
                    )}

                    <p className="mt-3 text-xs leading-relaxed text-white/65">
                      {project.shortDesc[lang]}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Currently Building Mini Şeridi */}
      <motion.section variants={itemVariants}>
        <div className="bento-card flex flex-col items-start justify-between gap-3 rounded-2xl px-6 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Radio className="h-4 w-4 shrink-0 text-white/75 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-wider text-white/45">
              {lang === "en" ? "Currently Building" : "Şu An Geliştiriyorum"}
            </span>
          </div>
          <p className="text-xs text-white/80">
            {lang === "en"
              ? "Unreal Engine 5 survival prototype & real-time AI web architectures."
              : "Unreal Engine 5 hayatta kalma prototipi ve gerçek zamanlı yapay zeka web mimarileri."}
          </p>
        </div>
      </motion.section>
    </motion.div>
  );
}
