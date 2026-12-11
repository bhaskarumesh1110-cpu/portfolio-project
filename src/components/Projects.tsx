import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, FolderCode } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

const STORAGE_KEY = 'bhaskar_portfolio_project_descriptions_v1';

type CustomDescriptionsMap = Record<
  string,
  { shortDescription: string; fullDescription: string }
>;

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [customDescriptions, setCustomDescriptions] = useState<CustomDescriptionsMap>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCustomDescriptions(JSON.parse(saved) as CustomDescriptionsMap);
      }
    } catch {
      // Ignore storage parsing issues cleanly
    }
  }, []);

  const persistDescriptions = (next: CustomDescriptionsMap) => {
    setCustomDescriptions(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleSaveDescription = (
    projectId: string,
    shortDescription: string,
    fullDescription: string
  ) => {
    persistDescriptions({
      ...customDescriptions,
      [projectId]: { shortDescription, fullDescription },
    });
  };

  const handleResetDescription = (projectId: string) => {
    const next = { ...customDescriptions };
    delete next[projectId];
    persistDescriptions(next);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-white/[0.08] bg-[#050508]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-300">04. Projects</p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Selected builds &amp; project concepts.
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Project descriptions are editable directly in{' '}
              <code className="font-mono text-xs text-zinc-300">src/data/portfolioData.ts</code>{' '}
              or interactively inside each project card. GitHub repository links appear as they are published.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-white/[0.12] bg-[#0B0C13] px-4 py-2 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-blue-400/50 hover:text-white"
          >
            GitHub Profile
            <ExternalLink className="h-4 w-4 text-blue-400" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project) => {
            const description =
              customDescriptions[project.id]?.shortDescription ?? project.shortDescription;
            const isBroken = failedImages[project.id];

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0C13] transition-all duration-200 hover:-translate-y-1 hover:border-violet-400/40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#10121E]">
                  {!isBroken ? (
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#101222] via-[#13162B] to-[#0B0C14] p-6 text-center">
                      <FolderCode className="h-9 w-9 text-violet-400" aria-hidden="true" />
                      <p className="mt-3 font-display text-lg font-medium text-white">
                        {project.title}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">{project.domain}</p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C13]/75 via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-xs font-medium text-zinc-400">
                      {project.domain}
                      <span aria-hidden="true" className="mx-2 text-zinc-600">
                        ·
                      </span>
                      {customDescriptions[project.id] ? 'Edited' : project.statusLabel}
                    </p>

                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {description}
                    </p>

                    <p className="mt-4 font-mono text-xs text-zinc-400">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-white accent-gradient-bg whitespace-nowrap shrink-0 transition duration-150 hover:brightness-110"
                    >
                      View &amp; Edit Details
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-blue-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white"
                      >
                        GitHub Repo
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-zinc-500">
                        GitHub link pending
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        customDescription={selectedProject ? customDescriptions[selectedProject.id] : undefined}
        onClose={() => setSelectedProject(null)}
        onSaveDescription={handleSaveDescription}
        onResetDescription={handleResetDescription}
      />
    </section>
  );
}
