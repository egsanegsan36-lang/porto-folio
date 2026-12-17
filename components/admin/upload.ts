'use client';

export async function uploadFile(file: File): Promise<string> {
  const data = new FormData();
  data.append('file', file);

  const response = await fetch('/api/admin/upload', { method: 'POST', body: data });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || 'Upload failed');
  }
  const payload = (await response.json()) as { url: string };
  return payload.url;
}
