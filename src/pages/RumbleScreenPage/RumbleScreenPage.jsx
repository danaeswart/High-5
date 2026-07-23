import { useCallback, useState } from "react";
import "./RumbleScreenPage.css";
import { RumbleAlertCard, AlienAvatar } from "../../components/dashboard";
import { Button } from "../../components/common";
import { ArrowLeftIcon, RefreshIcon } from "../../assets/icons";
import { pickRandomAlert } from "../../data/rumbleAlerts";
import { rumbleAvatars } from "../../data/rumbleAvatars";

function pickRandom(pool, current) {
  if (pool.length === 0) return undefined;
  if (pool.length === 1) return pool[0];
  let next = pool[Math.floor(Math.random() * pool.length)];
  while (next === current) {
    next = pool[Math.floor(Math.random() * pool.length)];
  }
  return next;
}

/**
 * RumbleScreenPage
 * Full-screen event display shown to the room when the GM triggers a
 * rumble. The alert itself is chosen by the parent (App) so the same
 * alert can be logged to the dashboard's System Log — this component
 * just displays whatever `alert` it's given, and reports back up via
 * `onRollNewAlert` when the GM rolls a fresh one so that gets logged too.
 *
 * @param {object} props
 * @param {{ id: string, eyebrow?: string, headline: string, body: string, detail?: string, accent?: string }} props.alert - The alert to display.
 * @param {(alert: object) => void} props.onRollNewAlert - Called with the newly rolled alert.
 * @param {() => void} props.onBackToDashboard - Called when the GM wants to return to the dashboard.
 */
function RumbleScreenPage({ alert, onRollNewAlert = () => {}, onBackToDashboard = () => {} }) {
  const [avatarSrc, setAvatarSrc] = useState(() => pickRandom(rumbleAvatars));

  const rollNewAlert = useCallback(() => {
    onRollNewAlert(pickRandomAlert(alert?.id));
    setAvatarSrc((prev) => pickRandom(rumbleAvatars, prev));
  }, [alert, onRollNewAlert]);

  if (!alert) return null;

  return (
    <div className="rumble-screen-page">
      <AlienAvatar
        className="rumble-screen-page__avatar"
        imageSrc={avatarSrc}
        altText="Alien character reacting to the rumble"
      />

      <div className="rumble-screen-page__stage">
        <RumbleAlertCard
          eyebrow={alert.eyebrow}
          headline={alert.headline}
          body={alert.body}
          detail={alert.detail}
          accent={alert.accent}
          onClose={onBackToDashboard}
        />
      </div>

      <div className="rumble-screen-page__bottom-bar">
        <Button variant="outline-green" icon={<ArrowLeftIcon />} onClick={onBackToDashboard}>
          Back to Dashboard
        </Button>
        <Button variant="outline-green" icon={<RefreshIcon />} onClick={rollNewAlert}>
          Trigger Another Rumble
        </Button>
      </div>
    </div>
  );
}

export default RumbleScreenPage;