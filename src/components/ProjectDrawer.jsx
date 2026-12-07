import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Layers, ShieldCheck, ArrowRight } from "lucide-react";
import { Github } from "./BrandIcons";
import { UI_TEXT } from "../data/portfolioData";

const ARCH_FLOWS = {
  "teamsync-ai": [
    "Client (React/TS)",
    "JWT RBAC",
    "Rate Limiter",
    "Zod",
    "Socket.io / Gemini 4",
    "MongoDB",
  ],
  devgear: [
    "React + Redux",
    "JWT Auth",
    "Redis Cache",
    "Atomic Stock TX",
    "MongoDB",
  ],
  gymnote: [
    "Expo Web/Mobile",
    "TypeScript Store",
    "Local Persistence",
    "GitHub Pages",
  ],
  slimmoms: ["React + Redux", "JWT Middleware", "Express REST API", "MongoDB"],
  "r3f-cyber-runner": [
    "R3F Render Loop",
    "Zustand State",
    "Zero-Alloc Physics",
    "Web Audio",
  ],
};

export default function ProjectDrawer({ project, onClose, lang }) {
  const [tab, setTab] = useState("overview");
  const t = UI_TEXT[lang].projects;

  useEffect(() => {
    setTab("overview");
  }, [project]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const flowSteps = project ? ARCH_FLOWS[project.id] : null;

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-lg overflow-y-auto border-l border-white/15 bg-[#0a0a0a] p-6 sm:p-8"
          >
            {/* Üst Başlık */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-white/50">
                  <span>{project.category}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                  {project.title}
                </h2>
              </div>

              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:border-white/40 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Kısa Özet */}
            <p className="mt-5 text-sm leading-relaxed text-white/75">
              {project.shortDesc[lang]}
            </p>

            {/* İK / Teknik Sekmeleri */}
            <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-[#121212] p-1">
              <button
                onClick={() => setTab("overview")}
                className={`flex items-center justify-center gap-2 rounded-lg py-2 font-mono text-xs transition cursor-pointer ${
                  tab === "overview"
                    ? "bg-white text-black font-medium"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                {t.overviewTab}
              </button>
              <button
                onClick={() => setTab("architecture")}
                className={`flex items-center justify-center gap-2 rounded-lg py-2 font-mono text-xs transition cursor-pointer ${
                  tab === "architecture"
                    ? "bg-white text-black font-medium"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {t.archTab}
              </button>
            </div>

            {/* Sistem Akışı Diyagramı (Sadece Architecture Sekmesinde) */}
            {tab === "architecture" && flowSteps && (
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#111111] p-4">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-white/45">
                  System Flow
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {flowSteps.map((step, i) => (
                    <div key={step} className="flex items-center gap-1.5">
                      <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/90">
                        {step}
                      </span>
                      {i < flowSteps.length - 1 && (
                        <ArrowRight className="h-3 w-3 text-white/35" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sekme İçeriği */}
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#0f0f0f] p-5">
              <p className="text-sm leading-relaxed text-white/80">
                {tab === "overview"
                  ? project.overview[lang]
                  : project.architecture[lang]}
              </p>
            </div>

            {/* Teknoloji Yığını */}
            <div className="mt-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-white/45">
                Tech Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Linkler */}
            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 font-mono text-xs font-medium text-black transition hover:bg-white/85"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {t.liveDemo}
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 font-mono text-xs font-medium text-white transition hover:border-white/50"
              >
                <Github className="h-3.5 w-3.5" />
                {t.sourceCode}
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
