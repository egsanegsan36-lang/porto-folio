import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectForm from '@/components/admin/ProjectForm';
import { getProjectById } from '@/lib/data';

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const project = getProjectById(Number(id));
  if (!project) notFound();

  return (
    <>
      <div className="studio__head">
        <div>
          <h1 className="studio__title">{project.title_en || project.title_fa}</h1>
          <p className="studio__sub">
            /projects/{project.slug}
            {project.demo ? ' · demonstration entry' : ''}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link className="studio-btn" href={`/${locale}/projects/${project.slug}`}>
            View
          </Link>
          <Link className="studio-btn" href={`/${locale}/admin`}>
            ← Back
          </Link>
        </div>
      </div>

      <ProjectForm locale={locale} project={project} />
    </>
  );
}
