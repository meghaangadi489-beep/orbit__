import {
  PROFILE_INFO,
  EDUCATION_DATA,
  SKILLS_DATA,
  PROJECTS_DATA,
  CERTIFICATIONS_DATA,
  ACHIEVEMENTS_DATA,
} from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

/**
 * Generates a real, standards-compliant PDF 1.4 resume document for Megha Angadi
 * and triggers an immediate browser download without external dependencies.
 */
export function downloadResumePdf(): void {
  const commands: string[] = [];
  let y = 795;
  const leftMargin = 48;
  const rightEdge = 547;

  const addLine = (
    text: string,
    font: 'F1' | 'F2' | 'F3',
    size: number,
    lineGap: number,
    indent = 0,
    rgb: [number, number, number] = [0.08, 0.1, 0.16]
  ) => {
    const safe = escapePdfText(text);
    commands.push(
      `BT /${font} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg ${leftMargin + indent} ${y} Td (${safe}) Tj ET`
    );
    y -= lineGap;
  };

  const addRule = (gapBefore = 4, gapAfter = 12) => {
    y -= gapBefore;
    commands.push(`0.35 0.42 0.55 RG 0.6 w ${leftMargin} ${y} m ${rightEdge} ${y} l S`);
    y -= gapAfter;
  };

  const addSectionHeader = (title: string) => {
    y -= 6;
    addLine(title.toUpperCase(), 'F2', 10.5, 5, 0, [0.24, 0.15, 0.62]);
    addRule(2, 11);
  };

  // Header
  addLine(PROFILE_INFO.name.toUpperCase(), 'F2', 20, 18, 0, [0.06, 0.08, 0.14]);
  addLine(
    'Computer Science & Engineering (AI & ML)  |  REVA University, Bengaluru',
    'F2',
    10.5,
    14,
    0,
    [0.04, 0.45, 0.55]
  );
  addLine(
    `Email: ${PROFILE_INFO.email}  |  LinkedIn: linkedin.com/in/megha-angadi-795619384`,
    'F3',
    8.5,
    10,
    0,
    [0.28, 0.33, 0.41]
  );
  addRule(4, 12);

  // Summary
  addSectionHeader('Professional Summary');
  for (const line of wrapText(PROFILE_INFO.heroLead, 92)) {
    addLine(line, 'F1', 9.5, 13);
  }

  // Education
  addSectionHeader('Education');
  addLine(`${EDUCATION_DATA.degree}`, 'F2', 10, 13);
  addLine(
    `${EDUCATION_DATA.specialization}  -  ${EDUCATION_DATA.institution}, ${EDUCATION_DATA.location}`,
    'F1',
    9.5,
    13,
    0,
    [0.2, 0.25, 0.33]
  );
  for (const line of wrapText(`Coursework: ${EDUCATION_DATA.coursework.join(', ')}`, 92)) {
    addLine(line, 'F1', 8.8, 12, 0, [0.3, 0.35, 0.44]);
  }

  // Technical Skills
  addSectionHeader('Technical Skills');
  const skillNames = SKILLS_DATA.map((s) => s.name).join(', ');
  addLine(`Core Stack: ${skillNames}`, 'F2', 9.5, 13);
  addLine(
    'Domains: Artificial Intelligence & ML, 2D Computer Graphics in C, Full-Stack React.js Web Apps, Relational SQL',
    'F1',
    9,
    13,
    0,
    [0.22, 0.27, 0.35]
  );

  // Projects
  addSectionHeader('Selected Engineering Projects');
  for (const proj of PROJECTS_DATA) {
    addLine(`${proj.title}  [${proj.techStack.join(', ')}]`, 'F2', 9.6, 12.5);
    for (const line of wrapText(proj.summary, 90)) {
      addLine(line, 'F1', 8.9, 11.8, 8, [0.2, 0.24, 0.32]);
    }
    y -= 3;
  }

  // Certifications
  addSectionHeader('Certifications');
  for (const cert of CERTIFICATIONS_DATA) {
    addLine(`${cert.issuer} - ${cert.title} (${cert.domain})`, 'F2', 9.3, 12.5);
  }

  // Achievements & Hackathons
  addSectionHeader('Achievements & Hackathon Participation');
  for (const ach of ACHIEVEMENTS_DATA) {
    addLine(`* ${ach.title} - ${ach.organization}`, 'F2', 9.2, 12);
    for (const line of wrapText(ach.description, 90)) {
      addLine(line, 'F1', 8.7, 11.5, 10, [0.24, 0.28, 0.36]);
    }
    y -= 2;
  }

  const contentStream = commands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>\nendobj\n',
    `7 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    const offsetStr = String(offsets[i]).padStart(10, '0');
    pdf += `${offsetStr} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Megha_Angadi_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
