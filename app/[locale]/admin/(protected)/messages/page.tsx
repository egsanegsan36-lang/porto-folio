import MessageList from '@/components/admin/MessageList';
import { listMessages } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function StudioMessagesPage() {
  const messages = listMessages();

  return (
    <>
      <div className="studio__head">
        <div>
          <h1 className="studio__title">Messages</h1>
          <p className="studio__sub">Submissions from the public contact form.</p>
        </div>
      </div>
      <MessageList messages={messages} />
    </>
  );
}
