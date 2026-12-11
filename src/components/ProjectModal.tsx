import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Pencil, RotateCcw, X } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  customDescription?: {
    shortDescription: string;
    fullDescription: string;
  };
  onClose: () => void;
  onSaveDescription: (
    projectId: string,
    shortDescription: string,
    fullDescription: string
  ) => void;
  onResetDescription: (projectId: string) => void;
}

export function ProjectModal({
  project,
  customDescription,
  onClose,
  onSaveDescription,
  onResetDescription,
}: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [shortDraft, setShortDraft] = useState('');
  const [fullDraft, setFullDraft] = useState('');

  useEffect(() => {
    if (!project) return;
    setIsEditing(false);
    setShortDraft(customDescription?.shortDescription ?? project.shortDescription);
    setFullDraft(customDescription?.fullDescription ?? project.fullDescription);
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, customDescription, onClose]);

  if (!project) return null;

  const activeShort = customDescription?.shortDescription ?? project.shortDescription;
  const activeFull = customDescription?.fullDescription ?? project.fullDescription;
  const hasCustomOverride = Boolean(customDescription);

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    onSaveDescription(
      project.id,
      shortDraft.trim() || project.shortDescription,
      fullDraft.trim() || project.fullDescription
    );
    setIsEditing(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0B0C14] shadow-2xl">
        <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.08] bg-[#10121F]">
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C14] via-transparent to-black/30"
          />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-black/70 text-zinc-200 transition-colors duration-150 hover:bg-black hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-zinc-400">
              {project.domain}
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              {hasCustomOverride ? 'Customized Locally' : project.statusLabel}
            </p>

            <div className="flex items-center gap-2">
              {hasCustomOverride && !isEditing && (
                <button
                  type="button"
                  onClick={() => onResetDescription(project.id)}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.1] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors duration-150 hover:border-white/25 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Default
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#121422] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors duration-150 hover:border-violet-400/40 hover:text-white"
              >
                <Pencil className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                {isEditing ? 'Cancel Edit' : 'Edit Description'}
              </button>
            </div>
          </div>

          <h3
            id="project-modal-title"
            className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl"
          >
            {project.title}
          </h3>

          {isEditing ? (
            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="short-desc-input"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Card Summary
                </label>
                <textarea
                  id="short-desc-input"
                  rows={3}
                  value={shortDraft}
                  onChange={(event) => setShortDraft(event.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#06070B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="full-desc-input"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Detailed Overview
                </label>
                <textarea
                  id="full-desc-input"
                  rows={4}
                  value={fullDraft}
                  onChange={(event) => setFullDraft(event.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/[0.12] bg-[#06070B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg px-4 py-2 text-sm font-medium text-white accent-gradient-bg hover:brightness-110"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">{activeShort}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{activeFull}</p>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h4 className="text-xs font-medium text-zinc-400">Planned Focus Areas</h4>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  {project.focusAreas.map((area, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span className="mt-1 font-mono text-xs text-violet-400">
                        0{index + 1}.
                      </span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h4 className="text-xs font-medium text-zinc-400">Relevant Technologies</h4>
                <p className="mt-2 text-sm text-zinc-200">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white accent-gradient-bg hover:brightness-110"
              >
                Open GitHub Repository
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs text-zinc-500">
                  Repository URL not yet linked in portfolioData.ts
                </span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#111320] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors duration-150 hover:border-blue-400/50 hover:text-white"
                >
                  Visit GitHub Profile
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg border border-white/[0.1] px-4 py-2 text-sm font-medium text-zinc-300 transition-colors duration-150 hover:border-white/25 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
