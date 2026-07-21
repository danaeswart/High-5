import "./PlayerProfileModal.css";
import { Button, ProgressBar } from "../../common";
import RarityIcon from "../RarityIcon";
import { CLEARANCE_TARGET } from "../../../hooks/usePlayerInventory";

const COW_TYPES = [
  { rarity: "common", label: "Yellow" },
  { rarity: "uncommon", label: "Orange" },
  { rarity: "rare", label: "Blue" },
  { rarity: "legendary", label: "Gold" },
];

const TIERS = [1, 2, 3];

/**
 * PlayerProfileModal
 * Full player profile popup shown when the GM taps a subject card on the
 * dashboard. Lets the GM adjust each cow colour count (+/-) and change
 * the player's tier (1-3); every change is persisted immediately via the
 * `onAdjustCow`/`onChangeTier` callbacks (backed by usePlayerInventory's
 * localStorage-based storage).
 *
 * @param {object} props
 * @param {{ id: string, name: string, tier: number, rarityCounts: object }} props.player - Player to display.
 * @param {() => void} props.onClose - Called to dismiss the modal.
 * @param {(playerId: string, rarity: string, delta: number) => void} props.onAdjustCow - Called to add/remove one cow of a colour.
 * @param {(playerId: string, tier: number) => void} props.onChangeTier - Called when the tier dropdown changes.
 * @param {(playerId: string) => void} [props.onEndGame] - Called when "End Game" is clicked.
 */
function PlayerProfileModal({ player, onClose, onAdjustCow, onChangeTier, onEndGame = () => {} }) {
  if (!player) return null;

  const totalCows = COW_TYPES.reduce((sum, { rarity }) => sum + (player.rarityCounts[rarity] ?? 0), 0);
  const tokensNeeded = Math.max(0, CLEARANCE_TARGET - totalCows);

  return (
    <div className="player-profile-modal__overlay" onClick={onClose}>
      <div
        className="player-profile-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${player.name} profile`}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="player-profile-modal__header">
          <h2 className="player-profile-modal__name">{player.name}</h2>
          <div className="player-profile-modal__header-actions">
            <Button variant="solid-red" size="sm" onClick={() => onEndGame(player.id)}>
              End Game
            </Button>
            <button type="button" className="player-profile-modal__close" onClick={onClose} aria-label="Close profile">
              ×
            </button>
          </div>
        </header>

        <section className="player-profile-modal__section">
          <div className="player-profile-modal__clearance-header">
            <span className="text-label">Clearance Status</span>
            <span className="player-profile-modal__tokens-needed">
              {tokensNeeded} tokens needed to escape
            </span>
          </div>
          <p className="player-profile-modal__clearance-value">
            {totalCows} / {CLEARANCE_TARGET}
          </p>
          <ProgressBar value={totalCows} max={CLEARANCE_TARGET} label={`${player.name} clearance progress`} />
        </section>

        <section className="player-profile-modal__section">
          <label className="text-label" htmlFor="player-profile-tier-select">
            Tier
          </label>
          <select
            id="player-profile-tier-select"
            className="player-profile-modal__tier-select"
            value={player.tier}
            onChange={(event) => onChangeTier(player.id, Number(event.target.value))}
          >
            {TIERS.map((tier) => (
              <option key={tier} value={tier}>
                Tier {tier}
              </option>
            ))}
          </select>
        </section>

        <section className="player-profile-modal__section">
          <span className="text-label">Herd Inventory — {totalCows} Total</span>
          <div className="player-profile-modal__cow-grid">
            {COW_TYPES.map(({ rarity, label }) => (
              <div key={rarity} className="player-profile-modal__cow-card">
                <RarityIcon rarity={rarity} />
                <span className="player-profile-modal__cow-count">{player.rarityCounts[rarity] ?? 0}</span>
                <span className="player-profile-modal__cow-label">{label}</span>
                <div className="player-profile-modal__cow-controls">
                  <button
                    type="button"
                    className="player-profile-modal__cow-btn"
                    onClick={() => onAdjustCow(player.id, rarity, -1)}
                    aria-label={`Remove one ${label} cow from ${player.name}`}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    className="player-profile-modal__cow-btn"
                    onClick={() => onAdjustCow(player.id, rarity, 1)}
                    aria-label={`Add one ${label} cow to ${player.name}`}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default PlayerProfileModal;
