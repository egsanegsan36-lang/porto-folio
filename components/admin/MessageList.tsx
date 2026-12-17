'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Message } from '@/lib/data';

export default function MessageList({ messages }: { messages: Message[] }) {
  const [items, setItems] = useState(messages);
  const router = useRouter();

  async function remove(id: number) {
    if (!window.confirm('Delete this message?')) return;
    const response = await fetch(`/api/admin/messages/${id}`, { method: 'DELETE' });
    if (response.ok) setItems((previous) => previous.filter((item) => item.id !== id));
    router.refresh();
  }

  if (!items.length) {
    return (
      <div className="studio-card">
        <p className="studio-muted">No messages yet. Contact form submissions appear here.</p>
      </div>
    );
  }

  return (
    <div className="studio-list">
      {items.map((message) => (
        <article className="studio-msg" key={message.id}>
          <div className="studio-msg__head">
            <span>
              <strong style={{ color: '#151515' }}>{message.name}</strong> · {message.email}
            </span>
            <span>{message.created_at}</span>
          </div>
          <p style={{ margin: 0, fontWeight: 600, fontSize: '0.85rem' }}>{message.subject}</p>
          <p className="studio-msg__body">{message.message}</p>
          <div>
            <a className="studio-btn studio-btn--sm" href={`mailto:${message.email}?subject=Re: ${encodeURIComponent(message.subject)}`}>
              Reply by email
            </a>
            <button
              type="button"
              className="studio-btn studio-btn--sm studio-btn--danger"
              onClick={() => remove(message.id)}
              style={{ marginInlineStart: '0.4rem' }}
            >
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
