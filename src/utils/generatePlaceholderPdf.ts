import { EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

function escapePdfText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars) {
      if (current) lines.push(current.trim());
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines;
}

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  gapAfter?: number;
}

/**
 * Generates a valid, standards-compliant single-page PDF placeholder resume
 * purely on the client so visitors always receive an actual downloadable .pdf file
 * until a final static PDF is supplied.
 */
export function buildPlaceholderResumePdfBlob(): Blob {
  const rows: PdfLine[] = [
    { text: PROFILE.name, size: 20, bold: true, gapAfter: 6 },
    {
      text: `${PROFILE.role} | ${PROFILE.university} (Class of ${PROFILE.graduationYear})`,
      size: 10,
      gapAfter: 4,
    },
    {
      text: `GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
      size: 9,
      gapAfter: 4,
    },
    {
      text: `Email: ${PROFILE.emailPlaceholder} (Placeholder — replace before sharing)`,
      size: 9,
      gapAfter: 14,
    },
    {
      text: '[PLACEHOLDER RESUME TEMPLATE — REPLACE WITH FINAL SUPPLIED PDF]',
      size: 10,
      bold: true,
      gapAfter: 16,
    },
    { text: 'PROFILE SUMMARY', size: 12, bold: true, gapAfter: 6 },
    ...wrapLine(PROFILE.intro, 88).map((line) => ({ text: line, size: 10, gapAfter: 4 })),
    { text: '', size: 6, gapAfter: 8 },
    { text: 'EDUCATION', size: 12, bold: true, gapAfter: 6 },
    ...EDUCATION.flatMap((edu) => [
      {
        text: `${edu.credential} — ${edu.institution}, ${edu.location}`,
        size: 10,
        bold: true,
        gapAfter: 3,
      },
      {
        text: `${edu.period} | Result: ${edu.result}`,
        size: 9,
        gapAfter: 8,
      },
    ]),
    { text: 'TECHNICAL SKILLS', size: 12, bold: true, gapAfter: 6 },
    {
      text: SKILLS.map((skill) => skill.name).join('  |  '),
      size: 10,
      gapAfter: 14,
    },
    { text: 'PROJECTS (EDITABLE DESCRIPTIONS)', size: 12, bold: true, gapAfter: 6 },
    ...PROJECTS.flatMap((project) => [
      {
        text: `${project.title} (${project.domain})`,
        size: 10,
        bold: true,
        gapAfter: 3,
      },
      ...wrapLine(project.shortDescription, 90).map((line) => ({
        text: line,
        size: 9,
        gapAfter: 3,
      })),
      { text: '', size: 4, gapAfter: 5 },
    ]),
  ];

  const streamOps: string[] = ['BT'];
  let y = 760;

  for (const row of rows) {
    if (y < 52) break;
    if (row.text.trim().length > 0) {
      const fontRef = row.bold ? '/F2' : '/F1';
      streamOps.push(`${fontRef} ${row.size} Tf`);
      streamOps.push(`1 0 0 1 54 ${y} Tm`);
      streamOps.push(`(${escapePdfText(row.text)}) Tj`);
    }
    y -= row.size + (row.gapAfter ?? 5);
  }
  streamOps.push('ET');

  const contentStream = streamOps.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadPlaceholderResumePdf(): void {
  const blob = buildPlaceholderResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Bhaskar_M_Resume_Placeholder.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
