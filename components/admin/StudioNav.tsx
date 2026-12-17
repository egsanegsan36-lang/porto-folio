'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const TABS = [
  { path: '/admin', label: 'Projects' },
  { path: '/admin/content', label: 'Content' },
  { path: '/admin/messages', label: 'Messages' },
];

export default function StudioNav({ locale }: { locale: string }) {
  const pathname = usePathname() || '';
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function logout() {
    setBusy(true);
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace(`/${locale}`);
    router.refresh();
  }

  return (
    <nav className="studio__nav" aria-label="Studio">
      {TABS.map((tab) => (
        <Link
          key={tab.path}
          href={`/${locale}${tab.path}`}
          data-active={
            tab.path === '/admin' ? pathname === `/${locale}/admin` : pathname.startsWith(`/${locale}${tab.path}`)
          }
        >
          {tab.label}
        </Link>
      ))}
      <Link href={`/${locale}`}>View site</Link>
      <button type="button" onClick={logout} disabled={busy}>
        {busy ? 'Signing out…' : 'Sign out'}
      </button>
    </nav>
  );
}
