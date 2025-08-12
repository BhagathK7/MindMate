import { jsPDF } from 'jspdf';
import { format } from 'date-fns';

export function generatePDF({ score, severity, sentiment, recommendation }) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;

  const primaryGreen = [34, 139, 87];
  const lightGreen = [144, 238, 144];
  const darkGreen = [20, 60, 45];
  const textColor = [50, 50, 50];
  const lightTextColor = [100, 100, 100];
  const importantBlockBg = [82, 183, 136];

  doc.setFillColor(darkGreen[0], darkGreen[1], darkGreen[2]);
  doc.rect(0, 0, pageWidth, 40, 'F');

  doc.setTextColor(lightGreen[0], lightGreen[1], lightGreen[2]);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(36);
  doc.text('MindEase', margin, 28);

  doc.setTextColor(255, 255, 255);
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(18);
  doc.text('Mental Health Report', margin + 75, 28);

  let y = 60;

  doc.setFontSize(11);
  doc.setTextColor(lightTextColor[0], lightTextColor[1], lightTextColor[2]);
  doc.setFont('Helvetica', 'italic');
  doc.text('Your Personalized Mental Wellness Assessment', margin, y);
  y += 15;

  doc.setDrawColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 10;

  doc.setFontSize(16);
  doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
  doc.setFont('Helvetica', 'bold');
  doc.text('Assessment Summary', margin, y);
  y += 10;

  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(12);

  doc.text(`PHQ-9 Score: ${score}`, margin + 5, y); y += 8;
  doc.text(`Severity Level: ${severity} Depression`, margin + 5, y); y += 8;
  doc.text(`Sentiment Analysis: ${sentiment}`, margin + 5, y); y += 15;

  doc.line(margin, y, pageWidth - margin, y);
  y += 10;

  doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
  doc.setFontSize(16);
  doc.setFont('Helvetica', 'bold');
  doc.text('Recommendation', margin, y);
  y += 10;

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  const recLines = doc.splitTextToSize(recommendation, pageWidth - 2 * margin);
  doc.text(recLines, margin + 5, y);
  y += recLines.length * 7 + 15;

  doc.line(margin, y, pageWidth - margin, y);
  y += 10;

  doc.setDrawColor(importantBlockBg[0], importantBlockBg[1], importantBlockBg[2]);
  doc.setFillColor(importantBlockBg[0], importantBlockBg[1], importantBlockBg[2]);
  doc.rect(margin, y, pageWidth - 2 * margin, 40, 'FD');

  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('Important Advice', margin + 5, y + 12);

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  let summary = '';
  if (score >= 20 || sentiment === 'Negative') {
    summary = 'Your results indicate high distress. Please consult a licensed mental health provider immediately.';
  } else if (score >= 10) {
    summary = 'You may benefit from talking to a counselor or therapist soon.';
  } else {
    summary = 'You seem to be in a positive state. Maintain your well-being practices and stay mindful.';
  }
  const summaryLines = doc.splitTextToSize(summary, pageWidth - 2 * margin - 10);
  doc.text(summaryLines, margin + 5, y + 27);
  y += 50;

  doc.setFontSize(9);
  doc.setTextColor(lightTextColor[0], lightTextColor[1], lightTextColor[2]);
  doc.setFont('Helvetica', 'italic');

  doc.text(
    'Note: This report is a self-assessment and does not constitute a medical diagnosis.',
    pageWidth / 2,
    pageHeight - 25,
    { align: 'center' }
  );
  doc.text(
    'If in doubt, always consult a licensed healthcare professional.',
    pageWidth / 2,
    pageHeight - 18,
    { align: 'center' }
  );

  doc.setFontSize(8);
  doc.setTextColor(lightTextColor[0], lightTextColor[1], lightTextColor[2]);
  doc.text(
    `Generated on ${format(new Date(), 'dd MMM yyyy, HH:mm')}`,
    pageWidth / 2,
    pageHeight - 10,
    { align: 'center' }
  );

  doc.save('MindEase_Assessment_Report.pdf');
}