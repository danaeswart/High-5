/**
 * TrophyIcon
 * Trophy glyph used for the Leaderboard nav destination.
 */
function TrophyIcon({ size = 16, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 3h12v2h2a1 1 0 0 1 1 1v1c0 2.21-1.79 4-4 4h-.06A6.02 6.02 0 0 1 13 14.83V17h3v2H8v-2h3v-2.17A6.02 6.02 0 0 1 7.06 11H7c-2.21 0-4-1.79-4-4V6a1 1 0 0 1 1-1h2V3Zm0 4H5c0 1.1.9 2 2 2V7Zm12 2c1.1 0 2-.9 2-2h-2v2Z" />
    </svg>
  );
}

export default TrophyIcon;
