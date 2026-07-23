import "./TowerRumblePanel.css";
import { Panel, Button } from "../../common";
import { BoltIcon } from "../../../assets/icons";

/**
 * TowerRumblePanel
 * Control card that lets the GM manually trigger a "Tower Rumble" event,
 * with an indicator showing whether it currently runs automatically.
 *
 * @param {object} props
 * @param {boolean} [props.isAutoOn=true] - Whether Tower Rumble triggers automatically.
 * @param {() => void} [props.onForceRumble] - Called when "Force Rumble" is clicked.
 */
function TowerRumblePanel({ isAutoOn = true, onForceRumble = () => {} }) {
  return (
    <Panel
      // title="Tower Rumble"
      // headerAction={
      //   <span className={`tower-rumble-panel__auto-status ${isAutoOn ? "is-on" : ""}`}>
      //     {isAutoOn ? "Auto On" : "Auto Off"}
      //   </span>
      // }
    >
      <Button variant="solid-orange" size="lg" icon={<BoltIcon />} fullWidth onClick={onForceRumble}>
        Force Rumble
      </Button>
    </Panel>
  );
}

export default TowerRumblePanel;
