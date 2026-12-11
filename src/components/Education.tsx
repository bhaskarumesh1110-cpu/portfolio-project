import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-white/[0.08] bg-[#050508]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-300">02. Education</p>
          <h2
            id="education-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Academic background &amp; milestones.
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Academic progression from secondary schooling in Sira to undergraduate engineering studies in Bengaluru.
          </p>
        </div>

        <ol className="mt-12 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#0B0C13]">
          {EDUCATION.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-1 gap-4 p-6 sm:p-8 md:grid-cols-12 md:items-start md:gap-8 transition-colors duration-150 hover:bg-white/[0.02]"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-sm font-medium tabular-nums text-zinc-300">
                  {item.period}
                </p>
                <p className="mt-1 text-sm text-zinc-500">{item.location}</p>
              </div>

              <div className="md:col-span-6">
                <div className="flex items-start gap-3">
                  <GraduationCap
                    className="mt-1 h-5 w-5 shrink-0 text-violet-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {item.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-300">
                      {item.credential}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {item.note}
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-3 md:text-right">
                <p className="text-xs font-medium text-zinc-500">Academic Record</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-white">
                  {item.result}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
