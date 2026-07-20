import { useState } from "react";
import "./AddPlayerModal.css";
import { Button } from "../../common";
import AvatarThumbnail from "../AvatarThumbnail";

/**
 * AddPlayerModal
 * Popup opened from an empty player slot in the Live Subjects grid. Lets
 * the GM pick which premade avatar sits in this slot from the avatars
 * that aren't already in the game; confirming calls `onConfirm` with the
 * chosen avatar id, which the dashboard uses to seat that avatar (see
 * usePlayerInventory's `assignAvatarToSlot`). Every new player starts
 * with the same blank inventory (Tier 1, zero cows).
 *
 * @param {object} props
 * @param {number} props.slotNumber - 1-based slot position, e.g. 1 for "Add Player 1".
 * @param {Array<{ id: string, name: string, role: string, imageSrc?: string }>} props.avatarOptions - Avatars not yet in the game.
 * @param {(avatarId: string) => void} props.onConfirm - Called with the selected avatar's id.
 * @param {() => void} props.onClose - Called to dismiss the modal without assigning anyone.
 */
function AddPlayerModal({ slotNumber, avatarOptions, onConfirm, onClose }) {
  const [selectedAvatarId, setSelectedAvatarId] = useState(avatarOptions[0]?.id ?? "");

  const handleConfirm = () => {
    if (!selectedAvatarId) return;
    onConfirm(selectedAvatarId);
  };

  return (
    <div className="add-player-modal__overlay" onClick={onClose}>
      <div
        className="add-player-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Add player ${slotNumber}`}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="add-player-modal__header">
          <h2 className="add-player-modal__title">Add Player {slotNumber}</h2>
          <button type="button" className="add-player-modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <div className="add-player-modal__list">
          {avatarOptions.length === 0 ? (
            <p className="add-player-modal__empty">All avatars are already in the game.</p>
          ) : (
            avatarOptions.map((avatar) => {
              const isSelected = avatar.id === selectedAvatarId;
              return (
                <button
                  type="button"
                  key={avatar.id}
                  className={`add-player-modal__row ${isSelected ? "add-player-modal__row--selected" : ""}`.trim()}
                  onClick={() => setSelectedAvatarId(avatar.id)}
                >
                  <AvatarThumbnail imageSrc={avatar.imageSrc} name={avatar.name} size="md" />
                  <span className="add-player-modal__identity">
                    <span className="add-player-modal__name">{avatar.name}</span>
                    <span className="add-player-modal__role">{avatar.role}</span>
                  </span>
                  <span
                    className={`add-player-modal__radio ${isSelected ? "add-player-modal__radio--selected" : ""}`.trim()}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        <Button
          variant="solid-green"
          size="lg"
          fullWidth
          disabled={!selectedAvatarId}
          onClick={handleConfirm}
        >
          Add Player
        </Button>
      </div>
    </div>
  );
}

export default AddPlayerModal;
