/**
 * BookIcon
 * Navigation rail glyph representing the Rulebook/Log destination.
 */
function BookIcon({ size = 20, className }) {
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
      <path d="M4 5.5c2-1 5-1 8 0.5 3-1.5 6-1.5 8-0.5v13c-2-1-5-1-8 0.5-3-1.5-6-1.5-8-0.5v-13Z" />
      <path d="M12 6v13" />
    </svg>
  );
}

export default BookIcon;
