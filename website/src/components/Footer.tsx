import { Github, Linkedin, Mail } from "lucide-react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-lg font-extrabold text-ink">VoiceDine AI</p>
          <p className="mt-1 text-sm text-muted">Built by Maulik Gupta</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-slate-600 transition hover:-translate-y-0.5 hover:border-brand/30 hover:text-brand"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-slate-600 transition hover:-translate-y-0.5 hover:border-brand/30 hover:text-brand"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-slate-600 transition hover:-translate-y-0.5 hover:border-brand/30 hover:text-brand"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
      <div className="border-t border-line/80 py-4 text-center text-xs text-muted">
        © {year} VoiceDine AI. All rights reserved.
      </div>
    </footer>
  );
}
