import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, FileText, Copy, Terminal, X } from "lucide-react";
import { PROJECTS, PROFILE } from "../data/portfolioData";

export default function CommandPalette({
  isOpen,
  onClose,
  setActivePage,
  onSelectProject,
  onOpenCv,
  onOpenTerminal,
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!isOpen) setQuery("");
  }, [isOpen]);

  const actions = [
    { id: "go-home", label: "Go to Home", run: () => setActivePage("home") },
    {
      id: "go-projects",
      label: "Go to Projects",
      run: () => setActivePage("projects"),
    },
    {
      id: "go-profile",
      label: "Go to Profile & Bio",
      run: () => setActivePage("profile"),
    },
    {
      id: "go-skills",
      label: "Go to Technical Skills",
      run: () => setActivePage("skills"),
    },
    {
      id: "go-contact",
      label: "Go to Contact",
      run: () => setActivePage("contact"),
    },
    {
      id: "open-cv",
      label: "Preview / Download CV (PDF)",
      icon: FileText,
      run: onOpenCv,
    },
    {
      id: "open-term",
      label: "Open Interactive Terminal",
      icon: Terminal,
      run: onOpenTerminal,
    },
    {
      id: "copy-email",
      label: `Copy Email (${PROFILE.email})`,
      icon: Copy,
      run: () => navigator.clipboard?.writeText(PROFILE.email),
    },
  ];

  const filteredActions = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase()),
  );

  const filteredProjects = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.stack.some((s) => s.toLowerCase().includes(query.toLowerCase())),
  ).slice(0, 5);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0d0d0d] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-white/50" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, page, or project..."
                className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
              />
              <button
                onClick={onClose}
                className="rounded-md border border-white/15 p-1 text-white/50 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filteredActions.length > 0 && (
                <div className="mb-2">
                  <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/40">
                    Navigation & Actions
                  </div>
                  {filteredActions.map((action) => {
                    const Icon = action.icon || ArrowRight;
                    return (
                      <button
                        key={action.id}
                        onClick={() => {
                          action.run();
                          onClose();
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-white/80 transition hover:bg-white/10 hover:text-white cursor-pointer"
                      >
                        <span>{action.label}</span>
                        <Icon className="h-3.5 w-3.5 text-white/45" />
                      </button>
                    );
                  })}
                </div>
              )}

              {filteredProjects.length > 0 && (
                <div>
                  <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/40">
                    Projects
                  </div>
                  {filteredProjects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => {
                        onSelectProject(project);
                        onClose();
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-white/80 transition hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      <span>{project.title}</span>
                      <span className="font-mono text-[11px] text-white/45">
                        {project.category}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
