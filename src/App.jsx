import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import ProjectDrawer from "./components/ProjectDrawer";
import CommandPalette from "./components/CommandPalette";
import TerminalModal from "./components/TerminalModal";
import CvModal from "./components/CvModal";

import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import ProfilePage from "./pages/ProfilePage";
import SkillsPage from "./pages/SkillsPage";
import ContactPage from "./pages/ContactPage";

const VALID_PAGES = ["home", "projects", "profile", "skills", "contact"];

function getPageFromHash() {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  return VALID_PAGES.includes(hash) ? hash : "home";
}

export default function App() {
  const [activePage, setActivePageState] = useState(getPageFromHash);
  const [lang, setLang] = useState("en");
  const [selectedProject, setSelectedProject] = useState(null);
  const [skillFilter, setSkillFilter] = useState(null);

  const [cmdOpen, setCmdOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  const setActivePage = (page) => {
    setActivePageState(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
  };

  // Tarayıcı Geri / İleri butonları için Hash senkronizasyonu
  useEffect(() => {
    const onHashChange = () => setActivePageState(getPageFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Cmd+K / Ctrl+K kısayolu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activePage]);

  const handleJumpToProjectsWithSkill = (skill) => {
    setSkillFilter(skill);
    setActivePage("projects");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#050505] text-white">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        lang={lang}
        setLang={setLang}
        onOpenCmd={() => setCmdOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-24 pb-20 sm:px-6 md:pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {activePage === "home" && (
              <HomePage
                lang={lang}
                setActivePage={setActivePage}
                onSelectProject={setSelectedProject}
                onOpenCv={() => setCvOpen(true)}
              />
            )}

            {activePage === "projects" && (
              <ProjectsPage
                lang={lang}
                onSelectProject={setSelectedProject}
                initialSkillFilter={skillFilter}
                clearSkillFilter={() => setSkillFilter(null)}
              />
            )}

            {activePage === "profile" && (
              <ProfilePage lang={lang} onOpenCv={() => setCvOpen(true)} />
            )}

            {activePage === "skills" && (
              <SkillsPage
                lang={lang}
                onSelectProject={setSelectedProject}
                onJumpToProjectsWithSkill={handleJumpToProjectsWithSkill}
              />
            )}

            {activePage === "contact" && <ContactPage lang={lang} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Minimalist Footer */}
      <footer className="border-t border-white/10 pb-20 md:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 font-mono text-[11px] text-white/40 sm:flex-row sm:px-6">
          <span>© 2026 Faruk Aydın</span>
          <span>Built with React, Tailwind CSS & Framer Motion</span>
        </div>
      </footer>

      {/* Modallar ve Proje Çekmecesi */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        lang={lang}
      />

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        setActivePage={setActivePage}
        onSelectProject={setSelectedProject}
        onOpenCv={() => setCvOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} lang={lang} />
    </div>
  );
}
