import Link from 'next/link';
import ProjectList from '@/components/admin/ProjectList';
import { listMessages, listProjects } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function StudioProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const projects = listProjects();
  const unread = listMessages().filter((message) => !message.is_read).length;

  return (
    <>
      <div className="studio__head">
        <div>
          <h1 className="studio__title">Projects</h1>
          <p className="studio__sub">
            {projects.length} entries · {unread} unread message{unread === 1 ? '' : 's'}
          </p>
        </div>
        <Link className="studio-btn studio-btn--primary" href={`/${locale}/admin/projects/new`}>
          + New project
        </Link>
      </div>

      <div className="studio-note">
        Demonstration entries are marked <strong>Demo</strong> on the public site. Editing one and saving
        removes the label, because it is then your own content. Everything here is stored in the site
        database — no frontend-only state.
      </div>

      <ProjectList projects={projects} locale={locale} />
    </>
  );
}
