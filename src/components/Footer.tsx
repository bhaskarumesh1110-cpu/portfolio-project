import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#050508]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-base font-semibold text-white">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-zinc-400">
            {PROFILE.degree} · {PROFILE.university}
          </p>
          <p className="mt-2 text-xs text-zinc-500">
            &copy; {year} {PROFILE.name}. Built with React &amp; Vite.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bhaskar M. GitHub Profile"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm text-zinc-400 transition-colors duration-150 hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bhaskar M. LinkedIn Profile"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm text-zinc-400 transition-colors duration-150 hover:text-white"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>

          <a
            href="#top"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#0B0C13] px-3.5 py-2 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/25 hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
