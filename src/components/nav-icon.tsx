export function NavIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={open ? "nav-icon nav-icon--open" : "nav-icon"}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 8h16" />
      <path d="M4 16h10" />
      <circle cx="18" cy="16" r="1.6" />
    </svg>
  );
}