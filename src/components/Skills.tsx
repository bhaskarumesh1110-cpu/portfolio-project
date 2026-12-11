import { useState } from 'react';
import { Code2, Database, GitBranch, Globe } from 'lucide-react';
import { SKILLS, type SkillCategory } from '../data/portfolioData';

type FilterOption = 'All' | SkillCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Languages', 'Web', 'Database & Tools'];

function getCategoryIcon(category: SkillCategory) {
  switch (category) {
    case 'Languages':
      return <Code2 className="h-4 w-4 text-violet-400" aria-hidden="true" />;
    case 'Web':
      return <Globe className="h-4 w-4 text-blue-400" aria-hidden="true" />;
    case 'Database & Tools':
      return <Database className="h-4 w-4 text-indigo-400" aria-hidden="true" />;
  }
}

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const visibleSkills =
    activeFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-white/[0.08] bg-[#07080D]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-violet-300">03. Technical Skills</p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Core languages &amp; development tools.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0B0C13] p-1 self-start"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'accent-gradient-bg text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="group rounded-2xl border border-white/[0.08] bg-[#0B0C13] p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-violet-400/35 hover:bg-[#0F111B]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-zinc-400">
                  {skill.category}
                </span>
                {skill.id === 'git' || skill.id === 'github' ? (
                  <GitBranch className="h-4 w-4 text-blue-400" aria-hidden="true" />
                ) : (
                  getCategoryIcon(skill.category)
                )}
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                {skill.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {skill.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
