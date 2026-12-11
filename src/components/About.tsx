import { PROFILE } from '../data/portfolioData';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/[0.08] bg-[#07080D]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-violet-300">01. About Me</p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Learning the craft of software &amp; AI.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-5 text-base leading-relaxed text-zinc-300">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Strong Foundations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Practicing core programming logic in Python and C alongside relational data design in MySQL.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Practical Web Building
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Creating responsive, accessible web pages with semantic HTML, modern CSS, and JavaScript.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Consistent Growth
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Using Git and GitHub daily to document progress, iterate cleanly, and build real-world habits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
