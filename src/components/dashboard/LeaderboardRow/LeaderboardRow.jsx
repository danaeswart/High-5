import "./LeaderboardRow.css";
import { Badge } from "../../common";
import AvatarThumbnail from "../AvatarThumbnail";
import RarityIcon from "../RarityIcon";

const RANK_MEDALS = { 1: "🥇", 2: "🥈", 3: "🥉" };

/**
 * LeaderboardRow
 * Single ranked player row on the Leaderboard page — shows placement,
 * avatar/name, tier, cow breakdown, and the herd value used as a
 * tiebreaker between players on the same tier.
 *
 * @param {object} props
 * @param {number} props.rank - 1-based placement (1 = first place).
 * @param {string} props.name - Player's display name.
 * @param {string} [props.imageSrc] - Avatar artwork.
 * @param {string} props.tierLabel - Tier badge text, e.g. "Tier 2".
 * @param {{ common: number, uncommon: number, rare: number, legendary: number }} props.rarityCounts - Collected cow counts by rarity.
 * @param {number} props.herdValue - Weighted cow value (yellow lowest, gold highest) used to rank players within the same tier.
 */
function LeaderboardRow({ rank, name, imageSrc, tierLabel, rarityCounts, herdValue }) {
  return (
    <li className={`leaderboard-row ${rank <= 3 ? "leaderboard-row--podium" : ""}`.trim()}>
      <span className="leaderboard-row__rank">{RANK_MEDALS[rank] ?? rank}</span>

      <div className="leaderboard-row__identity">
        <AvatarThumbnail imageSrc={imageSrc} name={name} size="sm" />
        <span className="leaderboard-row__name">{name}</span>
      </div>

      <Badge tone="success">{tierLabel}</Badge>

      <div className="leaderboard-row__rarity-counts">
        <span className="leaderboard-row__rarity-count">
          <RarityIcon rarity="common" /> {rarityCounts.common}
        </span>
        <span className="leaderboard-row__rarity-count">
          <RarityIcon rarity="uncommon" /> {rarityCounts.uncommon}
        </span>
        <span className="leaderboard-row__rarity-count">
          <RarityIcon rarity="rare" /> {rarityCounts.rare}
        </span>
        <span className="leaderboard-row__rarity-count">
          <RarityIcon rarity="legendary" /> {rarityCounts.legendary}
        </span>
      </div>

      <span className="leaderboard-row__score">{herdValue} Herd Value</span>
    </li>
  );
}

export default LeaderboardRow;
