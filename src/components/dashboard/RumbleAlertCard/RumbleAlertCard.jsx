import "./RumbleAlertCard.css";
import { Button } from "../../common";
import { CloseIcon } from "../../../assets/icons";

/**
 * RumbleAlertCard
 * Displays a single rumble event as a camo-textured panel: a header bar
 * with a close control, and a bordered content box with an accent-colored
 * headline, body copy, and an optional call-to-action button. The alien
 * character art is NOT rendered here — RumbleScreenPage renders it
 * separately, anchored to the bottom-right of the whole screen, so it can
 * overflow past the viewport edge rather than being limited to this
 * card's bounds. Used by RumbleScreenPage, which picks a random entry
 * from `data/rumbleAlerts.js` to pass in.
 *
 * @param {object} props
 * @param {string} [props.eyebrow="RUMBLE ALERT"] - Header bar label.
 * @param {string} props.headline - The bordered box's accent-colored headline.
 * @param {string} props.body - Supporting line under the headline.
 * @param {"orange"|"green"|"red"} [props.accent="orange"] - Which accent token to use.
 * @param {string} [props.buttonLabel] - Optional CTA button text; omit to hide the button.
 * @param {() => void} [props.onButtonClick] - Called when the CTA button is clicked.
 * @param {() => void} [props.onClose] - Called when the header's close (X) control is clicked.
 */
function RumbleAlertCard({
  eyebrow = "RUMBLE ALERT",
  headline,
  body,
  accent = "orange",
  buttonLabel,
  onButtonClick = () => {},
  onClose,
}) {
  return (
    <div className={`rumble-alert-card rumble-alert-card--${accent}`}>
      <div className="rumble-alert-card__header">
        <span className="rumble-alert-card__eyebrow text-label">{eyebrow}</span>
        {onClose && (
          <button
            type="button"
            className="rumble-alert-card__close"
            onClick={onClose}
            aria-label="Close and return to dashboard"
          >
            <CloseIcon size={14} />
          </button>
        )}
      </div>

      <div className="rumble-alert-card__body">
        <div className="rumble-alert-card__box">
          <h1 className="rumble-alert-card__headline">{headline}</h1>
          <p className="rumble-alert-card__text">{body}</p>

          {buttonLabel && (
            <Button variant="solid-orange" onClick={onButtonClick}>
              {buttonLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default RumbleAlertCard;