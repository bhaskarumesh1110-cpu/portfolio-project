import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.emailPlaceholder);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleComposeSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setFormFeedback('Please fill in your name, email, and message before preparing the note.');
      return;
    }

    const formattedNote = `Message for ${PROFILE.name}\nFrom: ${name.trim()} (${senderEmail.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formattedNote);
      setCopiedDraft(true);
      setFormFeedback(
        'Message prepared and copied to your clipboard. Connect directly via LinkedIn, GitHub, or replace the email placeholder in portfolioData.ts to enable mailto links.'
      );
      window.setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      setFormFeedback(
        'Message validated. Because the email address is currently a placeholder, please reach out via LinkedIn or GitHub.'
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#050508]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-300">06. Contact</p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Connect &amp; collaborate.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Open to connecting with fellow students, developers, and mentors in AI, machine learning, and software engineering.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Placeholder Card */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0B0C13] p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs font-medium text-amber-300/90">
                    <Mail className="h-4 w-4 text-violet-400" aria-hidden="true" />
                    <span>Email Placeholder</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.1] px-3 py-1 text-xs font-medium text-zinc-300 transition-colors duration-150 hover:border-white/25 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 font-mono text-sm text-white break-all">
                  {PROFILE.emailPlaceholder}
                </p>
                <p className="mt-1.5 text-xs text-zinc-500">
                  Update <code className="font-mono text-zinc-400">emailPlaceholder</code> in{' '}
                  <code className="font-mono text-zinc-400">src/data/portfolioData.ts</code> when ready.
                </p>
              </div>

              {/* Real GitHub Link */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[64px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0B0C13] p-5 transition-colors duration-150 hover:border-violet-400/40 hover:bg-[#10121E]"
              >
                <div className="flex items-center gap-3.5">
                  <Github className="h-5 w-5 text-zinc-200 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white">GitHub</p>
                    <p className="text-xs text-zinc-400">{PROFILE.githubHandle}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
              </a>

              {/* Real LinkedIn Link */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[64px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0B0C13] p-5 transition-colors duration-150 hover:border-blue-400/40 hover:bg-[#10121E]"
              >
                <div className="flex items-center gap-3.5">
                  <Linkedin className="h-5 w-5 text-blue-400 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white">LinkedIn</p>
                    <p className="text-xs text-zinc-400">{PROFILE.linkedinHandle}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Accessible Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeSubmit}
              className="rounded-2xl border border-white/[0.08] bg-[#0B0C13] p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-white">
                Prepare a message
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Draft your note below to format and copy it to your clipboard for LinkedIn or email.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                    className="mt-2 h-11 w-full rounded-lg border border-white/[0.12] bg-[#06070B] px-3.5 text-sm text-white placeholder-zinc-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(event) => setSenderEmail(event.target.value)}
                    placeholder="name@domain.com"
                    className="mt-2 h-11 w-full rounded-lg border border-white/[0.12] bg-[#06070B] px-3.5 text-sm text-white placeholder-zinc-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Write a brief note about a project, study collaboration, or opportunity..."
                  className="mt-2 w-full rounded-lg border border-white/[0.12] bg-[#06070B] px-3.5 py-3 text-sm text-white placeholder-zinc-500 focus:border-violet-400 focus:outline-none"
                />
              </div>

              {formFeedback && (
                <p
                  role="status"
                  className="mt-4 rounded-lg border border-white/[0.08] bg-[#111320] px-4 py-3 text-xs leading-relaxed text-zinc-200"
                >
                  {formFeedback}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white accent-gradient-bg whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Copied Message to Clipboard
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Copy Formatted Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
