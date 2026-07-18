import "./HerdPoolPanel.css";
import { Panel } from "../../common";
import HerdPoolRow from "../HerdPoolRow";

/**
 * HerdPoolPanel
 * Lists how many cows of each rarity remain available to be drawn from
 * the herd pool during the game.
 *
 * @param {object} props
 * @param {Array<{ rarity: "common"|"uncommon"|"rare"|"legendary", label: string, count: number }>} props.herdPool - Remaining cow counts by rarity.
 */
function HerdPoolPanel({ herdPool }) {
  return (
    <Panel title="Available Herd Pool">
      <ul className="herd-pool-panel__list">
        {herdPool.map((entry) => (
          <HerdPoolRow key={entry.rarity} rarity={entry.rarity} label={entry.label} count={entry.count} />
        ))}
      </ul>
    </Panel>
  );
}

export default HerdPoolPanel;
