import { motion, useScroll, useSpring } from "framer-motion";
import {
  Command,
  Terminal,
  Home,
  FolderGit2,
  User,
  Cpu,
  Mail,
} from "lucide-react";
import { PROFILE, UI_TEXT } from "../data/portfolioData";

export default function Navbar({
  activePage,
  setActivePage,
  lang,
  setLang,
  onOpenCmd,
  onOpenTerminal,
}) {
  const t = UI_TEXT[lang].nav;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = [
    { id: "home", label: t.home, icon: Home },
    { id: "projects", label: t.projects, icon: FolderGit2 },
    { id: "profile", label: t.profile, icon: User },
    { id: "skills", label: t.skills, icon: Cpu },
    { id: "contact", label: t.contact, icon: Mail },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-[#050505]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <button
            onClick={() => setActivePage("home")}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/20 bg-white/5 font-mono text-xs font-semibold text-white transition group-hover:bg-white group-hover:text-black">
              FA
            </span>
            <span className="font-mono text-xs font-semibold tracking-widest text-white">
              {PROFILE.name}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-[#0d0d0d] p-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`relative rounded-full px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    isActive ? "text-black" : "text-white/60 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "tr" : "en")}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/80 transition hover:border-white/40 hover:text-white cursor-pointer"
              title="Switch Language"
            >
              {lang === "en" ? "TR" : "EN"}
            </button>

            <button
              onClick={onOpenCmd}
              className="hidden sm:flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/75 transition hover:border-white/40 hover:text-white cursor-pointer"
              title="Command Palette (Cmd+K)"
            >
              <Command className="h-3.5 w-3.5" />
              <span>K</span>
            </button>

            <button
              onClick={onOpenTerminal}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-white/40 hover:text-white cursor-pointer"
              title="Terminal Mode"
            >
              <Terminal className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 1px Scroll Progress Çizgisi */}
        <motion.div
          style={{ scaleX }}
          className="h-[1px] w-full origin-left bg-white/80"
        />
      </header>

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#050505]/95 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-5 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`flex flex-col items-center gap-1 py-1 text-[10px] font-mono transition ${
                  isActive ? "text-white" : "text-white/45"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
