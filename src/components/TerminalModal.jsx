import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Terminal } from "lucide-react";
import { PROFILE, PROJECTS, SKILL_GROUPS } from "../data/portfolioData";

export default function TerminalModal({ isOpen, onClose }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    "FarukOS v2.6 — Monochrome Portfolio CLI",
    'Type "help" to see available commands.',
  ]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let output = [];
    if (cmd === "help") {
      output = [
        "Commands: whoami | projects | skills | contact | clear | exit",
      ];
    } else if (cmd === "whoami") {
      output = [
        `${PROFILE.name} — ${PROFILE.role}`,
        `Location: ${PROFILE.location}`,
        `Status: ${PROFILE.status.en}`,
      ];
    } else if (cmd === "projects") {
      output = PROJECTS.map((p) => `[${p.number}] ${p.title} (${p.category})`);
    } else if (cmd === "skills") {
      output = SKILL_GROUPS.map((g) => `${g.category}: ${g.items.join(", ")}`);
    } else if (cmd === "contact") {
      output = [
        `Email: ${PROFILE.email}`,
        `GitHub: ${PROFILE.github}`,
        `LinkedIn: ${PROFILE.linkedin}`,
      ];
    } else if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    } else if (cmd === "exit") {
      onClose();
      setInput("");
      return;
    } else {
      output = [`Command not found: "${cmd}". Type "help" for options.`];
    }

    setHistory((prev) => [...prev, `faruk@portfolio:~$ ${cmd}`, ...output]);
    setInput("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#080808] font-mono text-xs shadow-2xl"
          >
            {/* Üst Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#111111] px-4 py-3">
              <div className="flex items-center gap-2 text-white/75">
                <Terminal className="h-3.5 w-3.5" />
                <span>faruk@portfolio:~</span>
              </div>
              <button
                onClick={onClose}
                className="text-white/50 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Çıktı Alanı */}
            <div className="h-72 overflow-y-auto p-4 space-y-1.5 text-white/80">
              {history.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.startsWith("faruk@")
                      ? "text-white font-semibold"
                      : "text-white/65"
                  }
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Komut Girişi */}
            <form
              onSubmit={handleCommand}
              className="flex items-center gap-2 border-t border-white/10 bg-[#0c0c0c] px-4 py-3"
            >
              <span className="text-white/50">faruk@portfolio:~$</span>
              <input
                autoFocus
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="help, whoami, projects, skills..."
                className="w-full bg-transparent text-white placeholder-white/30 outline-none"
              />
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
