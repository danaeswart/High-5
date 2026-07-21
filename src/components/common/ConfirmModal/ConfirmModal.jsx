import "./ConfirmModal.css";
import Button from "../Button";

/**
 * ConfirmModal
 * Generic yes/no confirmation dialog used for actions that need a
 * deliberate confirmation step before proceeding — e.g. stopping the
 * current game or restarting the roster from the Leaderboard page.
 *
 * @param {object} props
 * @param {string} props.title - Dialog heading.
 * @param {string} props.message - Explanatory body text.
 * @param {string} [props.confirmLabel="Confirm"] - Confirm button text.
 * @param {string} [props.cancelLabel="Cancel"] - Cancel button text.
 * @param {"solid-red"|"solid-green"|"solid-orange"} [props.confirmVariant="solid-red"] - Confirm button style.
 * @param {() => void} props.onConfirm - Called when the confirm button is clicked.
 * @param {() => void} props.onCancel - Called when the cancel button or backdrop is clicked.
 */
function ConfirmModal({
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmVariant = "solid-red",
  onConfirm,
  onCancel,
}) {
  return (
    <div className="confirm-modal__overlay" onClick={onCancel}>
      <div
        className="confirm-modal"
        role="alertdialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="confirm-modal__title">{title}</h2>
        <p className="confirm-modal__message">{message}</p>
        <div className="confirm-modal__actions">
          <Button variant="outline-green" fullWidth onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={confirmVariant} fullWidth onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
