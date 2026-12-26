export function SectionHeading({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="section-head">
      <div className="section-index" aria-hidden="true">
        {index}
      </div>
      <div className="section-title-wrap">
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
        {intro && <p className="section-intro">{intro}</p>}
      </div>
    </div>
  );
}