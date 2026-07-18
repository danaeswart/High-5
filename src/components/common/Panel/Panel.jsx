import "./Panel.css";

/**
 * Panel
 * Generic card/surface container with an optional header (title + trailing
 * action/badge) used to wrap most dashboard sections so spacing, borders,
 * and background treatment stay consistent.
 *
 * @param {object} props
 * @param {string} [props.title] - Section heading text.
 * @param {React.ReactNode} [props.headerAction] - Content rendered on the right side of the header (badge, hint text, toggle).
 * @param {React.ReactNode} props.children - Panel body content.
 * @param {"default"|"raised"} [props.surface="default"] - Background treatment.
 * @param {string} [props.className] - Additional class names.
 */
function Panel({ title, headerAction, children, surface = "default", className = "" }) {
  return (
    <section className={`panel panel--${surface} ${className}`.trim()}>
      {(title || headerAction) && (
        <header className="panel__header">
          {title && <h2 className="panel__title">{title}</h2>}
          {headerAction && <div className="panel__header-action">{headerAction}</div>}
        </header>
      )}
      <div className="panel__body">{children}</div>
    </section>
  );
}

export default Panel;
