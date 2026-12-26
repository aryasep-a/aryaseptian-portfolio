export function SectionHeading({
  index,
  eyebrow,
  title,
  note,
}: {
  index: string;
  eyebrow: string;
  title: string;
  note?: string;
}) {
  return (
    <header className="section-head">
      <div className="section-index" aria-hidden="true">
        {index}
      </div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {note ? <p className="section-note">{note}</p> : null}
      </div>
    </header>
  );
}