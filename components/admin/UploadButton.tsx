'use client';

import { useState } from 'react';
import { uploadFile } from './upload';

export default function UploadButton({
  label,
  onUploaded,
  multiple = false,
  accept = 'image/jpeg,image/png,image/webp,image/avif,image/gif',
}: {
  label: string;
  onUploaded: (url: string) => void;
  multiple?: boolean;
  accept?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setBusy(true);
    setError('');
    try {
      for (const file of files) {
        const url = await uploadFile(file);
        onUploaded(url);
      }
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Upload failed');
    } finally {
      setBusy(false);
      event.target.value = '';
    }
  }

  return (
    <div className="upload__row">
      <label className="studio-btn studio-btn--sm" style={{ cursor: 'pointer' }}>
        {busy ? 'Uploading…' : label}
        <input type="file" accept={accept} multiple={multiple} onChange={handleChange} hidden />
      </label>
      {error ? <span className="studio-alert studio-alert--error">{error}</span> : null}
    </div>
  );
}
