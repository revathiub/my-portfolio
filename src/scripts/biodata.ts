import $ from 'jquery';
import { jsPDF } from 'jspdf';
import { hydrateSavedFields, showToast } from './common';

const QUAL_STORAGE_KEY = 'revathi_portfolio_v1_biodata_qual_rows';

interface QualificationRow {
  qualification: string;
  institution: string;
  year: string;
  score: string;
}

function hydrateQualificationTable(): void {
  let rows: QualificationRow[] | null = null;
  try {
    const saved = window.localStorage.getItem(QUAL_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as QualificationRow[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        rows = parsed;
      }
    }
  } catch {
    rows = null;
  }

  if (!rows) {
    return;
  }

  const $tbody = $('#qual-table-body').empty();
  rows.forEach((row) => {
    const $tr = $('<tr></tr>');
    $tr.append($('<td data-col="qualification" class="font-semibold"></td>').text(row.qualification));
    $tr.append($('<td data-col="institution"></td>').text(row.institution));
    $tr.append($('<td data-col="year" class="tabular-nums"></td>').text(row.year));
    $tr.append($('<td data-col="score" class="font-mono-tabular font-semibold"></td>').text(row.score));
    $tbody.append($tr);
  });
}

function generateBiodataPdf(): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const margin = 48;
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 54;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(28, 25, 23);
  doc.text('BIO-DATA', margin, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(93, 23, 39);
  doc.text($('[data-editable-key="full_name"]').text().trim() || 'Revathi UB', margin, y + 18);
  y += 34;

  doc.setDrawColor(28, 25, 23);
  doc.setLineWidth(1);
  doc.line(margin, y, pageWidth - margin, y);
  y += 22;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(93, 23, 39);
  doc.text('PERSONAL PARTICULARS', margin, y);
  y += 16;

  $('.dossier-row').each(function () {
    const label = $(this).find('.dossier-label').text().trim();
    const val = $(this).find('.dossier-value').text().trim();
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(87, 83, 78);
    doc.text(`${label}:`, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(28, 25, 23);
    const wrapped = doc.splitTextToSize(val, pageWidth - margin - 190);
    doc.text(wrapped, margin + 140, y);
    y += wrapped.length * 14 + 4;
  });

  y += 14;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(93, 23, 39);
  doc.text('EDUCATIONAL QUALIFICATIONS', margin, y);
  y += 16;

  $('#qual-table-body tr').each(function () {
    const $cells = $(this).find('td[data-col]');
    const q = $cells.filter('[data-col="qualification"]').text().trim();
    const inst = $cells.filter('[data-col="institution"]').text().trim();
    const yr = $cells.filter('[data-col="year"]').text().trim();
    const sc = $cells.filter('[data-col="score"]').text().trim();
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(28, 25, 23);
    doc.text(`${q}  |  ${inst}  |  ${yr}  |  ${sc}`, margin, y);
    y += 16;
  });

  y += 14;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(93, 23, 39);
  doc.text('PERSONAL INTERESTS', margin, y);
  y += 16;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(28, 25, 23);
  const interests = $('[data-editable-key="interests"]').text().trim();
  const intLines = doc.splitTextToSize(interests, pageWidth - margin * 2);
  doc.text(intLines, margin, y);
  y += intLines.length * 14 + 14;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(93, 23, 39);
  doc.text('STRENGTHS', margin, y);
  y += 16;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(28, 25, 23);
  const strengths = $('[data-editable-key="strengths"]').text().trim();
  doc.text(strengths, margin, y);

  doc.save('Revathi_UB_Biodata.pdf');
  showToast('Downloaded Revathi_UB_Biodata.pdf');
}

$(() => {
  hydrateSavedFields('biodata');
  hydrateQualificationTable();

  $('#download-biodata-btn').on('click', () => {
    generateBiodataPdf();
  });
});
