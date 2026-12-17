import Link from 'next/link';
import ProjectForm from '@/components/admin/ProjectForm';

export default async function NewProjectPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <>
      <div className="studio__head">
        <div>
          <h1 className="studio__title">New project</h1>
          <p className="studio__sub">Both languages are required for a complete entry.</p>
        </div>
        <Link className="studio-btn" href={`/${locale}/admin`}>
          ← Back
        </Link>
      </div>

      <ProjectForm locale={locale} />
    </>
  );
}
