import "./TowerRumblePanel.css";
import { Panel, Button } from "../../common";
import { BoltIcon } from "../../../assets/icons";

/**
 * TowerRumblePanel
 * Control card that lets the GM manually trigger the Rumble Screen.
 * Rumbles only ever happen when this button is pressed — there is no
 * automatic trigger.
 *
 * @param {object} props
 * @param {() => void} [props.onForceRumble] - Called when "Rumble" is clicked.
 */
function TowerRumblePanel({ onForceRumble = () => {} }) {
  return (
    <Panel title="Tower Rumble">
      <Button variant="solid-orange" size="lg" icon={<BoltIcon />} fullWidth onClick={onForceRumble}>
        Rumble
      </Button>
    </Panel>
  );
}

export default TowerRumblePanel;