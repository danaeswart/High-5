import "./LiveSubjectsPanel.css";
import { Panel } from "../../common";
import SubjectCard from "../SubjectCard";
import AddPlayerSlot from "../AddPlayerSlot";

/**
 * LiveSubjectsPanel
 * Displays the grid of player slots. A slot with an avatar assigned
 * renders as a SubjectCard (clicking it is intended to open that
 * subject's full profile, wired up by the parent page); an empty slot
 * renders as an AddPlayerSlot the GM can click to seat a premade avatar.
 *
 * @param {object} props
 * @param {Array<{
 *   slotNumber: number,
 *   avatarId: string|null,
 *   player: {
 *     id: string,
 *     name: string,
 *     imageSrc?: string,
 *     tierLabel: string,
 *     rarityCounts: { common: number, uncommon: number, rare: number, legendary: number },
 *     clearanceCurrent: number,
 *     clearanceTotal: number
 *   }|null
 * }>} props.slots - Player slots to display, in order.
 * @param {(avatarId: string) => void} [props.onSelectSubject] - Called with a subject's id when its card is clicked.
 * @param {(slotNumber: number) => void} [props.onAddPlayer] - Called with a slot number when its "add player" card is clicked.
 */
function LiveSubjectsPanel({ slots, onSelectSubject = () => {}, onAddPlayer = () => {} }) {
  const activeCount = slots.filter((slot) => slot.player).length;

  return (
    <Panel
      title={`Live Subjects (${activeCount})`}
      headerAction={<span>Click a card to view profile</span>}
    >
      <div className="live-subjects-panel__grid">
        {slots.map((slot) =>
          slot.player ? (
            <SubjectCard
              key={slot.avatarId}
              name={slot.player.name}
              imageSrc={slot.player.imageSrc}
              tierLabel={slot.player.tierLabel}
              rarityCounts={slot.player.rarityCounts}
              clearanceCurrent={slot.player.clearanceCurrent}
              clearanceTotal={slot.player.clearanceTotal}
              onSelect={() => onSelectSubject(slot.avatarId)}
            />
          ) : (
            <AddPlayerSlot
              key={`slot-${slot.slotNumber}`}
              slotNumber={slot.slotNumber}
              onAddPlayer={() => onAddPlayer(slot.slotNumber)}
            />
          )
        )}
      </div>
    </Panel>
  );
}

export default LiveSubjectsPanel;
