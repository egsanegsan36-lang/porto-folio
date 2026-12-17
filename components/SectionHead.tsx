export default function SectionHead({
  index,
  label,
  title,
  lead,
  id,
}: {
  index: string;
  label: string;
  title: string;
  lead?: string;
  id?: string;
}) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">
          <span className="eyebrow__index">{index}</span>
          <span>{label}</span>
        </p>
        <h2 className="section-title" id={id} style={{ marginBlockStart: '0.75rem' }}>
          {title}
        </h2>
      </div>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </div>
  );
}
