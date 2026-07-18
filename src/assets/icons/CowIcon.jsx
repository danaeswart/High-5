/**
 * CowIcon
 * Herd/livestock glyph used next to the "Active Herd" summary stat.
 */
function CowIcon({ size = 16, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 10c-1.2 0-2-1-2-2s1-2 2-2" />
      <path d="M19 10c1.2 0 2-1 2-2s-1-2-2-2" />
      <path d="M6 9.5c0-2.5 2.5-4.5 6-4.5s6 2 6 4.5v4c0 3-2.5 5.5-6 5.5s-6-2.5-6-5.5v-4Z" />
      <circle cx="9.5" cy="11.5" r="0.6" fill="currentColor" />
      <circle cx="14.5" cy="11.5" r="0.6" fill="currentColor" />
      <path d="M10 14.5c.6.6 1.4.6 2 0" />
    </svg>
  );
}

export default CowIcon;
