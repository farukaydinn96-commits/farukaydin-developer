import { useState, useEffect } from "react";
import { MapPin, Clock, FileText } from "lucide-react";
import { Github, Linkedin } from "../components/BrandIcons";
import { PROFILE, UI_TEXT, EXPERIENCE, EDUCATION } from "../data/portfolioData";

export default function ProfilePage({ lang, onOpenCv }) {
  const t = UI_TEXT[lang].profile;
  const [photoError, setPhotoError] = useState(false);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Intl.DateTimeFormat("en-GB", {
        timeZone: PROFILE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(new Date());
      setLocalTime(now);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            {t.title}
          </h1>
          <p className="mt-1 font-mono text-xs text-white/55">
            {PROFILE.status[lang]}
          </p>
        </div>

        <button
          onClick={onOpenCv}
          className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-semibold text-black transition hover:bg-white/85 cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5" />
          {lang === "en" ? "Preview CV" : "CV Önizle"}
        </button>
      </div>

      {/* Üst Bento Grid: Fotoğraf + Bio & Konum */}
      <div className="grid gap-4 md:grid-cols-12">
        {/* Temiz Portre Kartı */}
        <div className="bento-card rounded-3xl p-4 md:col-span-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#141414] flex items-center justify-center">
            {!photoError ? (
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                onError={() => setPhotoError(true)}
                className="h-full w-full object-cover grayscale contrast-110"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/5 font-mono text-xl font-bold">
                FA
              </div>
            )}
          </div>
        </div>

        {/* Bio + Bilgi Kutuları */}
        <div className="flex flex-col gap-4 md:col-span-8">
          <div className="bento-card flex-1 rounded-3xl p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-widest text-white/45">
              {t.bioTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              {t.bio}
            </p>
            <div className="mt-5 border-t border-white/10 pt-4 font-mono text-xs text-white/55">
              {PROFILE.languages[lang]}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="bento-card rounded-2xl p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-white/50">
                <MapPin className="h-3.5 w-3.5" />
                <span>Location & Time</span>
              </div>
              <div className="mt-2 text-base font-medium text-white">
                {PROFILE.location}
              </div>
              <div className="mt-1 flex items-center gap-1.5 font-mono text-xs text-white/60">
                <Clock className="h-3 w-3" />
                <span>{localTime} (UTC+3)</span>
              </div>
            </div>

            <div className="bento-card flex flex-col justify-between rounded-2xl p-5">
              <div className="font-mono text-xs text-white/50">Profiles</div>
              <div className="mt-3 flex gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-2 font-mono text-xs text-white transition hover:border-white/45"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-2 font-mono text-xs text-white transition hover:border-white/45"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deneyim ve Eğitim */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="bento-card rounded-3xl p-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-white/45">
            {t.experienceTitle}
          </h2>
          <div className="mt-5 space-y-5">
            {EXPERIENCE.map((item, i) => (
              <div key={i} className="border-l border-white/15 pl-4">
                <div className="font-mono text-[11px] text-white/45">
                  {item.period}
                </div>
                <div className="mt-1 text-sm font-semibold text-white">
                  {item.role}
                </div>
                <div className="text-xs text-white/60">{item.company}</div>
                <p className="mt-2 text-xs leading-relaxed text-white/70">
                  {item.details[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bento-card rounded-3xl p-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-white/45">
            {t.educationTitle}
          </h2>
          <div className="mt-5 space-y-5">
            {EDUCATION.map((item, i) => (
              <div key={i} className="border-l border-white/15 pl-4">
                <div className="font-mono text-[11px] text-white/45">
                  {item.period}
                </div>
                <div className="mt-1 text-sm font-semibold text-white">
                  {item.title}
                </div>
                <div className="text-xs text-white/60">{item.institution}</div>
                <p className="mt-2 text-xs leading-relaxed text-white/70">
                  {item.details[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
