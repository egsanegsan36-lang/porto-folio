import { redirect } from 'next/navigation';
import { isAuthed } from '@/lib/auth';
import StudioNav from '@/components/admin/StudioNav';

export default async function StudioLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!(await isAuthed())) redirect(`/${locale}/admin/login`);

  return (
    <div className="studio">
      <div className="studio__bar">
        <span className="studio__brand">
          EHsan<span>·</span>RAHRO
        </span>
        <span className="studio__tag">Studio</span>
        <StudioNav locale={locale} />
      </div>
      <div className="studio__main">{children}</div>
    </div>
  );
}
