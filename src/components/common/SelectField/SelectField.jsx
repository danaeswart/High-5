import "./SelectField.css";
import { ChevronDownIcon } from "../../../assets/icons";

/**
 * SelectField
 * Styled native <select> control used for choices like picking which
 * subject to interrogate.
 *
 * @param {object} props
 * @param {{ value: string, label: string }[]} props.options - Selectable options.
 * @param {string} props.value - Currently selected option value.
 * @param {(value: string) => void} props.onChange - Change handler.
 * @param {string} [props.ariaLabel] - Accessible label for the select element.
 * @param {string} [props.className] - Additional class names.
 */
function SelectField({ options, value, onChange, ariaLabel = "Select an option", className = "" }) {
  return (
    <div className={`select-field ${className}`.trim()}>
      <select
        className="select-field__control"
        value={value}
        aria-label={ariaLabel}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="select-field__chevron" />
    </div>
  );
}

export default SelectField;
