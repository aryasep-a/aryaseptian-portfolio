import { TextReveal } from "@/components/motion-reveal";

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  note,
}: {
  id?: string;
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
        <TextReveal id={id} text={title} />
        {note ? <p className="section-note">{note}</p> : null}
      </div>
    </header>
  );
}