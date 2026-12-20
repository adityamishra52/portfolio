import { FiAlertCircle, FiCheck } from "react-icons/fi";

const selectedClass = "border-teal-500 bg-teal-500/10 text-slate-950 dark:border-teal-400 dark:text-white";
const idleClass =
  "border-slate-200 bg-white/70 text-slate-700 hover:border-teal-400/70 dark:border-white/10 dark:bg-white/5 dark:text-slate-200";
const focusClass = "has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-teal-400/40";

export function FieldError({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} className="flex items-start gap-2 text-sm font-semibold text-rose-600 dark:text-rose-300">
      <FiAlertCircle className="mt-1 shrink-0" aria-hidden="true" /> <span>{children}</span>
    </p>
  );
}

export function Question({ legend, note, error, errorId, children }) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0" aria-describedby={error ? errorId : undefined}>
      <legend className="mb-3 p-0 text-base font-bold text-slate-950 dark:text-white">
        {legend} {note && <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{note}</span>}
      </legend>
      <div className="grid gap-3">
        {children}
        <FieldError id={errorId}>{error}</FieldError>
      </div>
    </fieldset>
  );
}

// A real checkbox or radio inside a styled label, so keyboards and screen readers work as usual.
export function Choice({ type = "radio", name, checked, onChange, icon: Icon, label, hint, card = false, field }) {
  return (
    <label
      className={`relative flex min-w-0 cursor-pointer border transition-colors ${focusClass} ${checked ? selectedClass : idleClass} ${
        card ? "items-start gap-3 rounded-2xl p-4" : "min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
      }`}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} data-field={field} className="sr-only" />
      {Icon && <Icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-600 dark:text-teal-300" aria-hidden="true" />}
      <span className="min-w-0 flex-1">
        <span className={card ? "block font-bold leading-snug" : ""}>{label}</span>
        {hint && <span className="mt-1 block text-sm font-normal leading-snug text-slate-600 dark:text-slate-400">{hint}</span>}
      </span>
      {(card || checked) && (
        <FiCheck
          className={`shrink-0 text-teal-600 dark:text-teal-300 ${card ? "mt-0.5 h-5 w-5" : "h-4 w-4"} ${checked ? "" : "opacity-0"}`}
          aria-hidden="true"
        />
      )}
    </label>
  );
}

// A row of choices. `value` is an array when `multiple`, otherwise a string.
export function ChoiceRow({ name, options, value, onChange, multiple = false, field }) {
  const chosen = multiple && Array.isArray(value) ? value : [];
  const isOn = (option) => (multiple ? chosen.includes(option) : value === option);
  const choose = (option) => {
    if (!multiple) onChange(option);
    else onChange(isOn(option) ? chosen.filter((item) => item !== option) : [...chosen, option]);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Choice
          key={option}
          type={multiple ? "checkbox" : "radio"}
          name={name}
          field={field}
          label={option}
          checked={isOn(option)}
          onChange={() => choose(option)}
        />
      ))}
    </div>
  );
}

export function TextField({ label, optional = false, error, field, multiline = false, footer, className = "", ...props }) {
  const Input = multiline ? "textarea" : "input";
  const id = `hire-${field}`;
  const describedBy = [error && `${id}-error`, footer && `${id}-footer`].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`grid min-w-0 content-start gap-2 ${className}`}>
      <label htmlFor={id} className="text-base font-bold text-slate-950 dark:text-white">
        {label} {optional && <span className="text-sm font-medium text-slate-500 dark:text-slate-400">optional</span>}
      </label>
      <Input
        id={id}
        data-field={field}
        className={`form-input ${multiline ? "min-h-36 resize-y" : ""}`}
        style={{ fontWeight: 500, ...(error ? { borderColor: "#f43f5e" } : {}) }}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        {...props}
      />
      <FieldError id={`${id}-error`}>{error}</FieldError>
      {footer && (
        <p id={`${id}-footer`} className="text-sm text-slate-500 dark:text-slate-400">
          {footer}
        </p>
      )}
    </div>
  );
}
