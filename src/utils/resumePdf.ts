import {
  COMPUTER_SKILLS,
  EDUCATION_LIST,
  INTERNSHIP,
  PROFILE,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

function escapePdfText(input: string): string {
  return input
    .replace(/\u2013|\u2014/g, '-')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Builds a clean, spec-compliant single-page A4 PDF binary containing
 * Gomathi R's structured resume data without external libraries.
 */
export function buildResumePdfBlob(): Blob {
  const pageWidth = 595.28; // A4 width in pt
  const pageHeight = 841.89; // A4 height in pt
  const marginX = 52;
  const contentWidth = pageWidth - marginX * 2;
  const commands: string[] = [];

  let y = pageHeight - 58;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    font: 'F1' | 'F2',
    size: number,
    rgb: [number, number, number] = [0.06, 0.1, 0.17]
  ) => {
    const [r, g, b] = rgb;
    commands.push(
      `BT /${font} ${size} Tf ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg ${x.toFixed(
        2
      )} ${yPos.toFixed(2)} Td (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (yPos: number, rgb: [number, number, number] = [0.03, 0.57, 0.7], width = 0.8) => {
    const [r, g, b] = rgb;
    commands.push(
      `${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} RG ${width} w ${marginX.toFixed(
        2
      )} ${yPos.toFixed(2)} m ${(marginX + contentWidth).toFixed(2)} ${yPos.toFixed(2)} l S`
    );
  };

  const drawSectionHeading = (title: string) => {
    y -= 24;
    drawText(title.toUpperCase(), marginX, y, 'F2', 11, [0.03, 0.45, 0.62]);
    y -= 6;
    drawRule(y, [0.82, 0.87, 0.92], 0.7);
    y -= 16;
  };

  // Header
  drawText(PROFILE.name, marginX, y, 'F2', 24, [0.04, 0.09, 0.18]);
  y -= 20;
  drawText(PROFILE.title, marginX, y, 'F1', 12, [0.03, 0.45, 0.62]);
  y -= 18;
  drawText(
    `Phone: ${PROFILE.phone}   |   Email: ${PROFILE.email}`,
    marginX,
    y,
    'F1',
    10,
    [0.28, 0.34, 0.43]
  );
  y -= 12;
  drawRule(y, [0.03, 0.57, 0.7], 1.4);

  // Career Objective
  drawSectionHeading('Career Objective');
  const objectiveLines = wrapText(PROFILE.careerObjective, 84);
  for (const line of objectiveLines) {
    drawText(line, marginX, y, 'F1', 10.5, [0.15, 0.2, 0.28]);
    y -= 15;
  }

  // Educational Qualifications
  drawSectionHeading('Educational Qualifications');
  for (const edu of EDUCATION_LIST) {
    drawText(edu.degree, marginX, y, 'F2', 11, [0.05, 0.1, 0.18]);
    const metaLabel = edu.status ? `${edu.meta} (${edu.status})` : edu.meta;
    drawText(metaLabel, marginX + 310, y, 'F1', 10, [0.03, 0.45, 0.62]);
    y -= 15;

    const instLines = wrapText(edu.institution, 82);
    for (const instLine of instLines) {
      drawText(instLine, marginX, y, 'F1', 10, [0.28, 0.34, 0.43]);
      y -= 14;
    }
    y -= 8;
  }

  // Internship
  drawSectionHeading('Internship');
  drawText(INTERNSHIP.role, marginX, y, 'F2', 11, [0.05, 0.1, 0.18]);
  y -= 15;
  drawText(INTERNSHIP.company, marginX, y, 'F1', 10, [0.28, 0.34, 0.43]);
  y -= 10;

  // Technical Skills
  drawSectionHeading('Technical Skills');
  const techList = TECHNICAL_SKILLS.map((s) => s.name).join('   |   ');
  drawText(techList, marginX, y, 'F2', 10.5, [0.08, 0.13, 0.22]);
  y -= 10;

  // Computer Skills
  drawSectionHeading('Computer Skills');
  const compList = COMPUTER_SKILLS.map((s) => s.name).join('   |   ');
  drawText(compList, marginX, y, 'F2', 10.5, [0.08, 0.13, 0.22]);
  y -= 10;

  // Languages
  drawSectionHeading('Languages');
  drawText(PROFILE.languages.join('   |   '), marginX, y, 'F1', 10.5, [0.15, 0.2, 0.28]);

  const streamContent = commands.join('\n');
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent);

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadResumePdf(): void {
  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Gomathi_R_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
