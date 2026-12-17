export default function Portrait({
  src,
  alt,
  hint,
  priority = false,
}: {
  src?: string | null;
  alt: string;
  hint?: string;
  priority?: boolean;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
      />
    );
  }

  return (
    <div className="portrait-ph" role="img" aria-label={alt}>
      <span className="portrait-ph__monogram" aria-hidden="true">
        ER
      </span>
      {hint ? <span className="portrait-ph__hint">{hint}</span> : null}
    </div>
  );
}
