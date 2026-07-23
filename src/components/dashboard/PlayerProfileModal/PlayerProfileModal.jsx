import { useState } from "react";
import "./PlayerProfileModal.css";
import { Button } from "../../common";
import { ConfirmModal } from "../../common";
import RarityIcon from "../RarityIcon";

const COW_TYPES = [
  { rarity: "common", label: "Yellow" },
  { rarity: "uncommon", label: "Orange" },
  { rarity: "rare", label: "Blue" },
  { rarity: "legendary", label: "Gold" },
];

const TIERS = [1, 2, 3];

function PlayerProfileModal({ player, onClose, onAdjustCow, onChangeTier, onEndGame = () => {} }) {
  const [isEndGameConfirmOpen, setIsEndGameConfirmOpen] = useState(false); // ADD THIS

  if (!player) return null;

  const totalCows = COW_TYPES.reduce((sum, { rarity }) => sum + (player.rarityCounts[rarity] ?? 0), 0);

  const handleConfirmEndGame = () => { // ADD THIS
    setIsEndGameConfirmOpen(false);
    onEndGame(player.id);
  };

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
            <Button variant="solid-red" size="sm" onClick={() => setIsEndGameConfirmOpen(true)}>
              End Game
            </Button>
            <button type="button" className="player-profile-modal__close" onClick={onClose} aria-label="Close profile">
              ×
            </button>
          </div>
        </header>

        <section className="player-profile-modal__section">
          <div className="player-profile-modal__clearance-header">
            <span className="text-label">Herd Count</span>
          </div>
          <p className="player-profile-modal__clearance-value">{totalCows}</p>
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

      {isEndGameConfirmOpen && ( // ADD THIS BLOCK
        <ConfirmModal
          title="End Game for This Player?"
          message={`This removes ${player.name} from the game and clears their inventory. This can't be undone.`}
          confirmLabel="End Game"
          confirmVariant="solid-red"
          onConfirm={handleConfirmEndGame}
          onCancel={() => setIsEndGameConfirmOpen(false)}
        />
      )}
    </div>
  );
}

export default PlayerProfileModal;