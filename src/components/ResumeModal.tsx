import { useEffect, useRef } from 'react';
import { Download, X } from 'lucide-react';
import { EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';
import { downloadPlaceholderResumePdf } from '../utils/generatePlaceholderPdf';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0B0C14] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <p className="text-xs font-medium text-amber-300">
              Placeholder Resume Document
            </p>
            <h3
              id="resume-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-white"
            >
              {PROFILE.name} — Resume Preview
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#121422] text-zinc-200 transition-colors duration-150 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6 rounded-xl border border-white/[0.08] bg-[#06070B] p-6">
          <div className="border-b border-white/[0.08] pb-4">
            <h4 className="font-display text-xl font-semibold text-white">{PROFILE.name}</h4>
            <p className="mt-1 text-sm text-zinc-300">
              {PROFILE.degree} · {PROFILE.university} ({PROFILE.studySpan})
            </p>
            <p className="mt-2 text-xs text-zinc-400">
              GitHub: {PROFILE.githubHandle} · LinkedIn: {PROFILE.linkedinHandle} · Email:{' '}
              {PROFILE.emailPlaceholder} (Placeholder)
            </p>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wide text-violet-300">
              Education
            </h5>
            <ul className="mt-3 space-y-3 text-sm">
              {EDUCATION.map((item) => (
                <li key={item.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-medium text-white">{item.credential}</span>
                    <span className="text-zinc-400"> — {item.institution}, {item.location}</span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-zinc-400">
                    {item.period} · {item.result}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wide text-blue-300">
              Technical Skills
            </h5>
            <p className="mt-2 text-sm text-zinc-200">
              {SKILLS.map((skill) => skill.name).join(' · ')}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wide text-violet-300">
              Projects
            </h5>
            <ul className="mt-3 space-y-2.5 text-sm">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <span className="font-medium text-white">{project.title}</span>
                  <span className="text-zinc-400"> — {project.domain}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="border-t border-white/[0.08] pt-4 text-xs text-amber-200/90">
            Notice: This downloadable PDF is a clearly marked placeholder generated from your portfolio data until you supply your final resume PDF.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] cursor-pointer items-center rounded-lg border border-white/[0.12] px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white"
          >
            Close
          </button>
          <button
            type="button"
            onClick={downloadPlaceholderResumePdf}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-white accent-gradient-bg hover:brightness-110"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Placeholder PDF
          </button>
        </div>
      </div>
    </div>
  );
}
