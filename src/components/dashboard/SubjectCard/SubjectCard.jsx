import "./SubjectCard.css";
import { Badge, ProgressBar } from "../../common";
import RarityIcon from "../RarityIcon";
import AvatarThumbnail from "../AvatarThumbnail";

/**
 * SubjectCard
 * Summary card for a single abduction subject, shown in the "Live
 * Subjects" grid. Displays the subject's avatar, name, tier, collected
 * cow rarity counts, and progress toward their next clearance tier.
 *
 * @param {object} props
 * @param {string} props.name - Subject's display name.
 * @param {string} [props.imageSrc] - Avatar artwork for this subject.
 * @param {string} props.tierLabel - Tier badge text, e.g. "Tier 2".
 * @param {{ common: number, uncommon: number, rare: number, legendary: number }} props.rarityCounts - Collected cow counts by rarity.
 * @param {number} props.clearanceCurrent - Current clearance progress value.
 * @param {number} props.clearanceTotal - Clearance value required for the next tier.
 * @param {() => void} [props.onSelect] - Called when the card is clicked to view the subject's profile.
 */
function SubjectCard({
  name,
  imageSrc,
  tierLabel,
  rarityCounts,
  clearanceCurrent,
  clearanceTotal,
  onSelect,
}) {
  return (
    <button type="button" className="subject-card" onClick={onSelect}>
      <div className="subject-card__header">
        <div className="subject-card__identity">
          <AvatarThumbnail imageSrc={imageSrc} name={name} size="sm" />
          <span className="subject-card__name">{name}</span>
        </div>
        <Badge tone="success">{tierLabel}</Badge>
      </div>

      <div className="subject-card__rarity-counts">
        <span className="subject-card__rarity-count">
          <RarityIcon rarity="common" /> {rarityCounts.common}
        </span>
        <span className="subject-card__rarity-count">
          <RarityIcon rarity="uncommon" /> {rarityCounts.uncommon}
        </span>
        <span className="subject-card__rarity-count">
          <RarityIcon rarity="rare" /> {rarityCounts.rare}
        </span>
        <span className="subject-card__rarity-count">
          <RarityIcon rarity="legendary" /> {rarityCounts.legendary}
        </span>
      </div>

      <div className="subject-card__clearance">
        <div className="subject-card__clearance-header">
          <span className="text-label">Clearance</span>
          <span className="subject-card__clearance-value">
            {clearanceCurrent} / {clearanceTotal}
          </span>
        </div>
        <ProgressBar
          value={clearanceCurrent}
          max={clearanceTotal}
          label={`${name} clearance progress`}
        />
      </div>
    </button>
  );
}

export default SubjectCard;
