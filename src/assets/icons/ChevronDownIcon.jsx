/**
 * ChevronDownIcon
 * Small caret glyph used to indicate expandable/select controls, such as
 * the Interrogate Subject dropdown.
 */
function ChevronDownIcon({ size = 14, className }) {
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
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default ChevronDownIcon;
