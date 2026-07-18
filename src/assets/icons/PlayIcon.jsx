/**
 * PlayIcon
 * Simple triangular "play" glyph used on the Resume control button.
 */
function PlayIcon({ size = 16, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 4.5v15l13-7.5-13-7.5Z" />
    </svg>
  );
}

export default PlayIcon;
