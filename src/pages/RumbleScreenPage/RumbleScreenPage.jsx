import { useCallback, useState } from "react";
import "./RumbleScreenPage.css";
import { RumbleAlertCard, AlienAvatar } from "../../components/dashboard";
import { Button } from "../../components/common";
import { ArrowLeftIcon, RefreshIcon } from "../../assets/icons";
import { rumbleAlerts } from "../../data/rumbleAlerts";
import { rumbleAvatars } from "../../data/rumbleAvatars";

function pickRandom(pool, current) {
  if (pool.length === 0) return undefined;
  if (pool.length === 1) return pool[0];
  let next = pool[Math.floor(Math.random() * pool.length)];
  // don't repeat the exact same pick twice in a row
  while (next === current) {
    next = pool[Math.floor(Math.random() * pool.length)];
  }
  return next;
}

function pickRandomAlert(excludeId) {
  if (rumbleAlerts.length === 1) return rumbleAlerts[0];
  let next = rumbleAlerts[Math.floor(Math.random() * rumbleAlerts.length)];
  while (next.id === excludeId) {
    next = rumbleAlerts[Math.floor(Math.random() * rumbleAlerts.length)];
  }
  return next;
}

/**
 * RumbleScreenPage
 * Full-screen event display shown to the room when the GM triggers a
 * rumble. Picks one alert at random from `data/rumbleAlerts.js`, and
 * independently one alien avatar image at random from
 * `data/rumbleAvatars.js` (auto-populated from
 * src/assets/images/rumble-aliens/), each time the screen is shown or the
 * GM rolls a new alert. The avatar is rendered here, anchored to the
 * bottom-right of the whole screen (not inside the card), so it can bleed
 * off the viewport edge. The card's own header close (X) and the
 * explicit "Back to Dashboard" button both return to the dashboard.
 *
 * @param {object} props
 * @param {() => void} props.onBackToDashboard - Called when the GM wants to return to the dashboard.
 */
function RumbleScreenPage({ onBackToDashboard = () => {} }) {
  const [alert, setAlert] = useState(() => pickRandomAlert());
  const [avatarSrc, setAvatarSrc] = useState(() => pickRandom(rumbleAvatars));

  const rollNewAlert = useCallback(() => {
    setAlert((prev) => pickRandomAlert(prev.id));
    setAvatarSrc((prev) => pickRandom(rumbleAvatars, prev));
  }, []);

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
          accent={alert.accent}
          buttonLabel={alert.buttonLabel}
          onButtonClick={rollNewAlert}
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