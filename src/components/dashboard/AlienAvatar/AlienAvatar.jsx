import "./AlienAvatar.css";
import alien from "../../../assets/images/mission-alien.png";

/**
 * AlienAvatar
 * Displays the leading alien character artwork for the current phase.
 * Renders a labeled placeholder box until a real image is supplied so
 * teammates know exactly where to drop the final asset.
 *
 * To add the real artwork:
 *   1. Save the image under `src/assets/images/` (e.g. `alien-broker.png`).
 *   2. Import it and pass it as the `imageSrc` prop, e.g.
 *        import alienBroker from "../../../assets/images/alien-broker.png";
 *        <AlienAvatar imageSrc={alienBroker} altText="The Broker" />
 *
 * @param {object} props
 * @param {string} [props.imageSrc] - Source URL/import of the alien artwork.
 * @param {string} [props.altText="Alien character artwork"] - Alt text for the image.
 * @param {string} [props.className] - Additional class names.
 */
function AlienAvatar({ imageSrc, altText = "Alien character artwork", className = "" }) {
  return (
    <div className={`alien-avatar ${className}`.trim()}>
      {imageSrc ? (
        <img className="alien-avatar__image" src={imageSrc} alt={altText} />
      ) : (
        <div className="alien-avatar__placeholder" role="img" aria-label={altText}>
          <img className="alien-avatar__placeholder-image" src={alien} alt="" />
        </div>
      )}
    </div>
  );
}

export default AlienAvatar;
