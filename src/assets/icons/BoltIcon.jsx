/**
 * BoltIcon
 * Lightning bolt glyph used on the "Force Rumble" call-to-action button.
 */
function BoltIcon({ size = 16, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13 2 3 14h7l-1 8 11-14h-7l0-6Z" />
    </svg>
  );
}

export default BoltIcon;
