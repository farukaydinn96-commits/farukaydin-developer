import { useState } from "react";
import { Copy, Check, Mail, Send } from "lucide-react";
import { Github, Linkedin } from "../components/BrandIcons";
import { PROFILE, UI_TEXT } from "../data/portfolioData";

export default function ContactPage({ lang }) {
  const t = UI_TEXT[lang].contact;
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setOpened(true);
    setTimeout(() => setOpened(false), 3000);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      {/* Sol Bilgi Kartı */}
      <div className="bento-card flex flex-col justify-between rounded-3xl p-8 md:col-span-5">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            {t.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/65">
            {t.subtitle}
          </p>

          <div className="mt-8 space-y-3">
            <button
              onClick={handleCopy}
              className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-left transition hover:border-white/40 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-white/70" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-white/45">
                    {copied ? t.copied : t.copyEmail}
                  </div>
                  <div className="text-xs font-medium text-white">
                    {PROFILE.email}
                  </div>
                </div>
              </div>
              {copied ? (
                <Check className="h-4 w-4 text-white" />
              ) : (
                <Copy className="h-4 w-4 text-white/50" />
              )}
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-xs font-medium text-white transition hover:border-white/40"
            >
              <span className="flex items-center gap-3">
                <Linkedin className="h-4 w-4 text-white/70" />
                LinkedIn Profile
              </span>
              <span className="font-mono text-white/45">↗</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-xs font-medium text-white transition hover:border-white/40"
            >
              <span className="flex items-center gap-3">
                <Github className="h-4 w-4 text-white/70" />
                GitHub Repositories
              </span>
              <span className="font-mono text-white/45">↗</span>
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 font-mono text-[11px] text-white/45">
          {PROFILE.location} • UTC+3
        </div>
      </div>

      {/* Sağ Mesaj Formu */}
      <form
        onSubmit={handleSubmit}
        className="bento-card flex flex-col justify-between rounded-3xl p-8 md:col-span-7 space-y-5"
      >
        <div className="space-y-4">
          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-white/50">
              {t.formName}
            </label>
            <input
              required
              name="name"
              type="text"
              className="mt-2 w-full rounded-xl border border-white/15 bg-[#121212] px-4 py-3 text-sm text-white outline-none transition focus:border-white/50"
            />
          </div>

          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-white/50">
              {t.formEmail}
            </label>
            <input
              required
              name="email"
              type="email"
              className="mt-2 w-full rounded-xl border border-white/15 bg-[#121212] px-4 py-3 text-sm text-white outline-none transition focus:border-white/50"
            />
          </div>

          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-white/50">
              {t.formMessage}
            </label>
            <textarea
              required
              name="message"
              rows={5}
              className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-[#121212] px-4 py-3 text-sm text-white outline-none transition focus:border-white/50"
            />
          </div>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 font-mono text-xs font-semibold text-black transition hover:bg-white/85 cursor-pointer"
        >
          {opened ? (
            <>
              <Check className="h-3.5 w-3.5" />
              {lang === "en"
                ? "Opening Email Client..."
                : "E-posta Uygulaması Açılıyor..."}
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5" />
              {t.send}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
