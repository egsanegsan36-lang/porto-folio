import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="shell">
      <div className="not-found">
        <p className="not-found__code">404</p>
        <p className="muted">
          این صفحه پیدا نشد. — This page could not be found.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/fa" className="btn btn--solid">
            خانه
          </Link>
          <Link href="/en" className="btn btn--outline">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
