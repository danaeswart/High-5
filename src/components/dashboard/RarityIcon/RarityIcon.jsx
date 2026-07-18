import "./RarityIcon.css";

const RARITY_CONFIG = {
  common: { label: "Common", shape: "circle" },
  uncommon: { label: "Uncommon", shape: "triangle" },
  rare: { label: "Rare", shape: "square" },
  legendary: { label: "Legendary", shape: "star" },
};

/**
 * RarityIcon
 * Renders the small colored glyph used to represent cow rarity tiers
 * (common/uncommon/rare/legendary) across the Subject cards and the
 * Available Herd Pool list.
 *
 * @param {object} props
 * @param {"common"|"uncommon"|"rare"|"legendary"} props.rarity - Rarity tier.
 * @param {string} [props.className] - Additional class names.
 */
function RarityIcon({ rarity, className = "" }) {
  const config = RARITY_CONFIG[rarity] ?? RARITY_CONFIG.common;

  return (
    <span
      className={`rarity-icon rarity-icon--${rarity} rarity-icon--${config.shape} ${className}`.trim()}
      role="img"
      aria-label={config.label}
    />
  );
}

export default RarityIcon;
