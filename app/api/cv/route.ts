import { NextResponse } from 'next/server';
import { getSettings, listExperiences, listProjects } from '@/lib/data';
import { getDict, bi, type Locale } from '@/lib/i18n';
import { SITE, categoryLabel } from '@/lib/site';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * A real, downloadable CV generated from the studio data. Uploading a PDF in
 * the studio replaces this link entirely (settings.cv_url).
 */
export async function GET(request: Request) {
  const locale: Locale = new URL(request.url).searchParams.get('locale') === 'en' ? 'en' : 'fa';
  const t = getDict(locale);
  const settings = getSettings();
  const education = listExperiences('education');
  const experience = listExperiences('experience');
  const projects = listProjects().slice(0, 6);
  const dir = locale === 'fa' ? 'rtl' : 'ltr';

  const entries = (items: typeof education) =>
    items
      .map((item) => {
        const period = [item.start_label, item.end_label || t.resume.present].filter(Boolean).join(' — ');
        return `<li><p class="period">${escapeHtml(period)}</p><h3>${escapeHtml(
          bi(locale, item.title_fa, item.title_en),
        )}</h3>${item.org_fa || item.org_en
          ? `<p class="org">${escapeHtml(bi(locale, item.org_fa, item.org_en))}</p>`
          : ''}<p>${escapeHtml(bi(locale, item.desc_fa, item.desc_en))}</p></li>`;
      })
      .join('');

  const projectList = projects
    .map(
      (project) =>
        `<li><strong>${escapeHtml(bi(locale, project.title_fa, project.title_en))}</strong> — ${escapeHtml(
          categoryLabel(project.category, locale),
        )}${project.year ? ` · ${escapeHtml(project.year)}` : ''}<br/><span>${escapeHtml(
          bi(locale, project.summary_fa, project.summary_en),
        )}</span></li>`,
    )
    .join('');

  const skills = t.skills.groups
    .map(
      (group) =>
        `<p class="skillgroup"><strong>${escapeHtml(group.title)}</strong> — ${group.items
          .map((item) => escapeHtml(item.name))
          .join(' · ')}</p>`,
    )
    .join('');

  const html = `<!doctype html>
<html lang="${locale}" dir="${dir}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(locale === 'fa' ? 'رزومه — احسان راهرو' : 'CV — Ehsan Rahro')}</title>
<style>
  :root { --ink:#12241d; --muted:#5c6b63; --line:#e2ded8; --accent:#0a2920; }
  * { box-sizing:border-box; }
  body { margin:0; padding:48px 40px; background:#f8f4ed; color:var(--ink);
    font-family:'Segoe UI', Tahoma, Arial, sans-serif; line-height:1.7; }
  main { max-width:820px; margin:0 auto; background:#fff; border:1px solid var(--line);
    border-radius:16px; padding:48px; }
  h1 { font-size:34px; margin:0 0 4px; letter-spacing:-.02em; }
  .role { color:var(--accent); font-weight:600; margin:0 0 4px; }
  .tagline { color:var(--muted); margin:0 0 24px; }
  .contact { font-size:13px; color:var(--muted); display:flex; flex-wrap:wrap; gap:6px 18px;
    border-block:1px solid var(--line); padding:12px 0; margin-bottom:32px; }
  h2 { font-size:13px; letter-spacing:.16em; text-transform:uppercase; color:var(--muted);
    border-bottom:1px solid var(--line); padding-bottom:8px; margin:32px 0 16px; }
  ul { list-style:none; padding:0; margin:0; }
  li { margin-bottom:18px; }
  li h3 { font-size:16px; margin:0; }
  li p { margin:2px 0; font-size:14px; color:var(--muted); }
  .period { color:var(--accent) !important; font-size:12px !important; letter-spacing:.08em; }
  .org { font-weight:600; color:var(--ink) !important; }
  .skillgroup { font-size:14px; margin:0 0 8px; }
  .note { margin-top:36px; font-size:12px; color:var(--muted); }
  @media print { body { background:#fff; padding:0; } main { border:0; border-radius:0; padding:0; } }
</style>
</head>
<body>
<main>
  <h1>${escapeHtml(locale === 'fa' ? 'احسان راهرو' : 'Ehsan Rahro')}</h1>
  <p class="role">${escapeHtml(t.hero.role)}</p>
  <p class="tagline">${escapeHtml(t.footer.tagline)}</p>
  <div class="contact">
    <span>${escapeHtml(settings.contact_email || SITE.email)}</span>
    <span dir="ltr">${escapeHtml(settings.contact_phone || SITE.phone)}</span>
    <span>${escapeHtml(SITE.instagram)}</span>
    <span>${escapeHtml(SITE.github)}</span>
  </div>

  <h2>${escapeHtml(t.about.label)}</h2>
  ${t.about.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}

  <h2>${escapeHtml(t.resume.education)}</h2>
  <ul>${entries(education)}</ul>

  ${experience.length ? `<h2>${escapeHtml(t.resume.experience)}</h2><ul>${entries(experience)}</ul>` : ''}

  <h2>${escapeHtml(t.skills.label)}</h2>
  ${skills}

  <h2>${escapeHtml(t.projects.label)}</h2>
  <ul>${projectList}</ul>

  <p class="note">${escapeHtml(t.resume.cvNote)}</p>
</main>
</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'content-disposition': `attachment; filename="Ehsan-Rahro-CV-${locale}.html"`,
      'cache-control': 'no-store',
    },
  });
}
