import { motion, AnimatePresence } from "framer-motion";
import { X, Printer } from "lucide-react";
import {
  PROFILE,
  EXPERIENCE,
  EDUCATION,
  SKILL_GROUPS,
  PROJECTS,
} from "../data/portfolioData";

export default function CvModal({ isOpen, onClose, lang }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0c0c0c]"
          >
            {/* Üst Aksiyon Barı */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-6 py-4">
              <span className="font-mono text-xs uppercase tracking-wider text-white/60">
                CV Preview — ATS Friendly
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-mono text-xs font-semibold text-black transition hover:bg-white/85 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Yazdırılabilir CV İçeriği */}
            <div
              id="cv-printable"
              className="overflow-y-auto p-6 sm:p-8 space-y-6 text-sm"
            >
              <div className="border-b border-white/15 pb-4">
                <h1 className="text-2xl font-bold tracking-tight">
                  {PROFILE.name}
                </h1>
                <p className="font-mono text-xs text-white/65 mt-1">
                  {PROFILE.role} • {PROFILE.location} • {PROFILE.email} •{" "}
                  {PROFILE.phone}
                </p>
              </div>

              <div>
                <h2 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-2">
                  Featured Projects
                </h2>
                <div className="space-y-2.5">
                  {PROJECTS.filter((p) => p.featured).map((p) => (
                    <div key={p.id}>
                      <div className="font-semibold">
                        {p.title}{" "}
                        <span className="font-mono text-xs font-normal text-white/55">
                          ({p.stack.join(", ")})
                        </span>
                      </div>
                      <p className="text-xs text-white/75 mt-0.5">
                        {p.architecture[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-2">
                  Experience
                </h2>
                <div className="space-y-2.5">
                  {EXPERIENCE.map((exp, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between font-medium">
                        <span>
                          {exp.role} — {exp.company}
                        </span>
                        <span className="font-mono text-xs text-white/50">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs text-white/75 mt-0.5">
                        {exp.details[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h2 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-2">
                    Education
                  </h2>
                  {EDUCATION.map((edu, idx) => (
                    <div key={idx} className="mb-2">
                      <div className="font-medium">{edu.title}</div>
                      <div className="text-xs text-white/60">
                        {edu.institution} ({edu.period})
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h2 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-2">
                    Technical Skills
                  </h2>
                  <div className="space-y-1 text-xs text-white/75">
                    {SKILL_GROUPS.map((g) => (
                      <div key={g.category}>
                        <strong className="text-white">{g.category}:</strong>{" "}
                        {g.items.join(", ")}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
