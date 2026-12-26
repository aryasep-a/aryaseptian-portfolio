import type { StatusKind } from "@/content/projects";

const fallback: Record<StatusKind, string> = {
  active: "Aktif",
  freeze: "Freeze",
  archived: "Archived",
  private: "Privat",
};

export function StatusStamp({
  status,
  label,
}: {
  status: StatusKind;
  label?: string;
}) {
  return (
    <span className={`stamp stamp--${status}`}>
      <span className="stamp-dot" aria-hidden="true" />
      {label ?? fallback[status]}
    </span>
  );
}