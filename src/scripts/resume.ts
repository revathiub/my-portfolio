import $ from 'jquery';
import { jsPDF } from 'jspdf';
import { hydrateSavedFields, showToast } from './common';

function initSkillFilter(): void {
  const $tabs = $('.skill-filter-btn');
  const $groups = $('.skill-group');
  if ($tabs.length === 0) return;

  $tabs.on('click', function () {
    const category = $(this).attr('data-skill-filter') || 'all';
    $tabs.removeClass('is-active').attr('aria-pressed', 'false');
    $(this).addClass('is-active').attr('aria-pressed', 'true');

    if (category === 'all') {
      $groups.show();
    } else {
      $groups.each(function () {
        const groupCat = $(this).attr('data-skill-category');
        $(this).toggle(groupCat === category);
      });
    }
  });
}

function generateResumePdf(): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 46;
  const contentWidth = pageWidth - margin * 2;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 52;
    }
  };

  const addSectionHeading = (title: string) => {
    ensureSpace(34);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(93, 23, 39);
    doc.text(title.toUpperCase(), margin, y);
    y += 5;
    doc.setDrawColor(28, 25, 23);
    doc.setLineWidth(0.8);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  };

  const addWrappedBody = (
    text: string,
    fontSize = 10,
    isBold = false,
    color: [number, number, number] = [28, 25, 23]
  ) => {
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text.trim(), contentWidth);
    ensureSpace(lines.length * (fontSize + 4) + 6);
    doc.text(lines, margin, y);
    y += lines.length * (fontSize + 3.5) + 4;
  };

  const fullName = $('#res-name').text().trim() || 'REVATHI UB';
  const role = $('#res-role').text().trim() || 'B.E. Computer Science and Engineering Student';
  const email = $('#res-email').text().trim();
  const phone = $('#res-phone').text().trim();
  const linkedin = $('#res-linkedin').text().trim();
  const github = $('#res-github').text().trim();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(28, 25, 23);
  doc.text(fullName, margin, y);
  y += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(93, 23, 39);
  doc.text(role, margin, y);
  y += 16;

  const contactLine = [email, phone, linkedin, github].filter(Boolean).join('  |  ');
  addWrappedBody(contactLine, 9, false, [87, 83, 78]);

  addSectionHeading('Profile');
  addWrappedBody($('#res-profile').text(), 10);

  addSectionHeading('Education');
  addWrappedBody($('#res-degree').text(), 10.5, true);
  addWrappedBody(
    `${$('#res-college').text().trim()}  ·  Graduation: ${$('#res-grad-year').text().trim()}  ·  CGPA: ${$('#res-cgpa').text().trim()}`,
    9.5,
    false,
    [87, 83, 78]
  );

  addSectionHeading('Technical Skills');
  $('.skill-group').each(function () {
    const label = $(this).find('.skill-group-label').text().trim();
    const items = $(this).find('.skill-group-items').text().trim();
    addWrappedBody(`${label}: ${items}`, 10);
  });

  addSectionHeading('Projects');
  $('.resume-project-item').each(function () {
    const title = $(this).find('.resume-project-title').text().trim();
    const meta = $(this).find('.resume-project-meta').text().trim();
    const desc = $(this).find('.resume-project-desc').text().trim();
    addWrappedBody(`${title} — ${meta}`, 10.5, true);
    addWrappedBody(desc, 9.5, false, [68, 64, 60]);
    y += 2;
  });

  addSectionHeading('Certifications & Achievements');
  $('.resume-cert-item').each(function () {
    addWrappedBody(`• ${$(this).text().trim()}`, 9.8);
  });

  addSectionHeading('Areas of Interest');
  addWrappedBody($('#res-interests').text(), 10);

  doc.save('Revathi_UB_Resume.pdf');
  showToast('Downloaded Revathi_UB_Resume.pdf');
}

function setPrintPreview(enabled: boolean): void {
  $('body').toggleClass('is-print-preview', enabled);
  $('#print-resume-btn').attr('aria-pressed', String(enabled));
  if (enabled) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

$(() => {
  hydrateSavedFields('resume');
  initSkillFilter();

  $('#download-resume-btn, #preview-download-pdf').on('click', () => {
    generateResumePdf();
  });

  $('#print-resume-btn').on('click', () => {
    setPrintPreview(true);
  });

  $('#exit-print-view-btn').on('click', () => {
    setPrintPreview(false);
  });

  $('#preview-browser-print').on('click', () => {
    const inIframe = window.self !== window.top;
    try {
      window.print();
      if (inIframe) {
        showToast('If print dialog is blocked in preview, click "Save as PDF".');
      }
    } catch {
      showToast('Print dialog blocked in preview — use "Save as PDF" instead.');
    }
  });

  $(document).on('keydown', (e) => {
    if (e.key === 'Escape' && $('body').hasClass('is-print-preview')) {
      setPrintPreview(false);
    }
  });
});
