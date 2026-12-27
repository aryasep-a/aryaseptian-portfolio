import type { SimpleIcon } from "simple-icons";

export function BrandIcon({
  icon,
  label,
}: {
  icon: SimpleIcon;
  label: string;
}) {
  return (
    <svg
      className="brand-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path fill="currentColor" d={icon.path} />
      <title>{label}</title>
    </svg>
  );
}