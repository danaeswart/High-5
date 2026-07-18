import "./HerdPoolRow.css";
import RarityIcon from "../RarityIcon";

/**
 * HerdPoolRow
 * Single row within the Available Herd Pool list, showing a rarity's
 * color glyph, label, and the number of cows of that rarity left in the
 * draw pool.
 *
 * @param {object} props
 * @param {"common"|"uncommon"|"rare"|"legendary"} props.rarity - Rarity tier.
 * @param {string} props.label - Display label, e.g. "Green (Common)".
 * @param {number} props.count - Number of cows remaining in the pool.
 */
function HerdPoolRow({ rarity, label, count }) {
  return (
    <li className="herd-pool-row">
      <span className="herd-pool-row__label">
        <RarityIcon rarity={rarity} />
        {label}
      </span>
      <span className="herd-pool-row__count">{count}</span>
    </li>
  );
}

export default HerdPoolRow;
