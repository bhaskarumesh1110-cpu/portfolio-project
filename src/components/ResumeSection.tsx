import { useState } from 'react';
import { Download, Eye, FileText } from 'lucide-react';
import { downloadPlaceholderResumePdf } from '../utils/generatePlaceholderPdf';
import { ResumeModal } from './ResumeModal';

export function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="border-b border-white/[0.08] bg-[#07080D]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0C13] p-8 md:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 text-sm font-medium text-violet-300">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>05. Resume</span>
              </div>

              <h2
                id="resume-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              >
                Download resume document.
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
                Currently serving a clearly labeled placeholder PDF built from Bhaskar M.&apos;s verified academic background and technical skills. Once your final resume PDF is ready, replace the generator call in{' '}
                <code className="font-mono text-xs text-zinc-200">ResumeSection.tsx</code> with a static file in{' '}
                <code className="font-mono text-xs text-zinc-200">/public/resume.pdf</code>.
              </p>

              <p className="mt-3 text-xs font-medium text-amber-300/90">
                Placeholder Notice: Marked clearly inside the downloaded PDF until your final resume file is supplied.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <button
                type="button"
                onClick={downloadPlaceholderResumePdf}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white accent-gradient-bg whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume (PDF)
              </button>

              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#111320] px-6 py-3 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-blue-400/50 hover:text-white"
              >
                <Eye className="h-4 w-4 text-blue-400" aria-hidden="true" />
                Preview Placeholder PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      <ResumeModal open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </section>
  );
}
