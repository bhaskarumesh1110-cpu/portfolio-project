import { useState } from 'react';
import { ArrowRight, Download, Cpu } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadPlaceholderResumePdf } from '../utils/generatePlaceholderPdf';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#050508]"
    >
      {/* Subtle atmospheric gradient glow behind hero content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-700/15 via-blue-600/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & Primary CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium tracking-wide text-zinc-400">
                {PROFILE.role}
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                {PROFILE.university}
              </p>

              <h1
                id="hero-heading"
                className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
              >
                {PROFILE.name}{' '}
                <span className="block accent-gradient-text">{PROFILE.headlineTag}</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {PROFILE.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white accent-gradient-bg whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={downloadPlaceholderResumePdf}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-white/[0.14] bg-[#0E0F17] px-6 py-3 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-violet-400/50 hover:bg-[#141624] hover:text-white"
                >
                  <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  Download Resume
                </button>
              </div>
            </div>

            <p className="mt-10 text-xs text-zinc-500">
              Resume download currently provides a clearly marked placeholder PDF until a final PDF is supplied.
            </p>
          </div>

          {/* Right Column: Matching-Height Visual Frame */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B0C14]">
              {!imageError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#0F101B] via-[#131526] to-[#0A0B12] p-8 text-center">
                  <Cpu className="h-10 w-10 text-violet-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-medium text-white">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">{PROFILE.degree}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508]/60 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Baseline Summary Strip */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-zinc-400">Degree Program</dt>
            <dd className="mt-1.5 font-display text-base font-medium text-white">
              B.Tech AI &amp; ML
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-zinc-400">Institution</dt>
            <dd className="mt-1.5 font-display text-base font-medium text-white">
              REVA University
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-zinc-400">Expected Graduation</dt>
            <dd className="mt-1.5 font-mono text-base font-medium tabular-nums text-white">
              {PROFILE.graduationYear}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-zinc-400">Location</dt>
            <dd className="mt-1.5 font-display text-base font-medium text-white">
              Bengaluru, India
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
