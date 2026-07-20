import "./AvatarThumbnail.css";

/**
 * AvatarThumbnail
 * Small rounded-square avatar image used to represent a premade avatar
 * on subject cards and in the Add Player selection list. Renders a plain
 * placeholder square until real artwork is wired up via `imageSrc` (see
 * src/assets/images/avatars/README.md).
 *
 * @param {object} props
 * @param {string} [props.imageSrc] - Source URL/import of the avatar artwork.
 * @param {string} props.name - Avatar name, used for alt text.
 * @param {"sm"|"md"} [props.size="md"] - Thumbnail size.
 * @param {string} [props.className] - Additional class names.
 */
function AvatarThumbnail({ imageSrc, name, size = "md", className = "" }) {
  return (
    <div className={`avatar-thumbnail avatar-thumbnail--${size} ${className}`.trim()}>
      {imageSrc ? (
        <img className="avatar-thumbnail__image" src={imageSrc} alt={name} />
      ) : (
        <span className="avatar-thumbnail__placeholder" role="img" aria-label={name} />
      )}
    </div>
  );
}

export default AvatarThumbnail;
