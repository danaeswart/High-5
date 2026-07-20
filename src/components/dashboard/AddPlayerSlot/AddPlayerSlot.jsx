import "./AddPlayerSlot.css";

/**
 * AddPlayerSlot
 * Empty player slot shown in the Live Subjects grid before the GM has
 * assigned an avatar to it. Clicking it opens AddPlayerModal so the GM
 * can pick which premade avatar sits in this slot.
 *
 * @param {object} props
 * @param {number} props.slotNumber - 1-based slot position, e.g. 1 for "Player 1".
 * @param {() => void} props.onAddPlayer - Called when the slot is clicked.
 */
function AddPlayerSlot({ slotNumber, onAddPlayer }) {
  return (
    <div className="add-player-slot">
      <div className="add-player-slot__label">
        <span className="add-player-slot__accent" aria-hidden="true" />
        <span>Player {slotNumber}</span>
      </div>
      <button type="button" className="add-player-slot__card" onClick={onAddPlayer}>
        <span className="add-player-slot__plus" aria-hidden="true">
          +
        </span>
        <span className="add-player-slot__hint">add player</span>
      </button>
    </div>
  );
}

export default AddPlayerSlot;
