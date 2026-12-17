'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const routeParams = useParams<{ locale?: string }>();
  const locale = routeParams?.locale || 'fa';
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        setError('That password did not work.');
        return;
      }
      router.replace(`/${locale}/admin`);
      router.refresh();
    } catch {
      setError('The request failed. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="studio">
      <div className="login">
        <form className="login__card" onSubmit={submit}>
          <p className="studio__brand">
            EHsan<span>·</span>RAHRO
          </p>
          <h1 className="login__title">Studio access</h1>
          <p className="login__sub">
            Private portfolio management. Enter the studio password to continue.
          </p>

          <div className="studio-field">
            <label className="studio-label" htmlFor="studio-password">
              Password
            </label>
            <input
              id="studio-password"
              className="studio-input"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoFocus
            />
          </div>

          {error ? <p className="studio-alert studio-alert--error">{error}</p> : null}

          <button className="studio-btn studio-btn--primary" type="submit" disabled={busy || !password}>
            {busy ? 'Checking…' : 'Enter studio'}
          </button>
        </form>
      </div>
    </div>
  );
}
