import { forwardRef, useEffect, useId, useRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { assignRefs } from "../../lib/refs";
import "./Checkbox.css";

export type CheckboxSize = "default" | "large";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Indeterminate state (third state) */
  indeterminate?: boolean;
  /** Invalid/error state */
  invalid?: boolean;
  /** Checkbox size */
  size?: CheckboxSize;
  /** The text shown next to the box */
  label?: string;
  children?: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    indeterminate = false,
    invalid = false,
    size = "default",
    label,
    className,
    children,
    id: idProp,
    ...rest
  },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const input = useRef<HTMLInputElement | null>(null);
  const text = label ?? children;

  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const classes = [
    "ds-checkbox",
    size === "large" && "ds-checkbox--large",
    indeterminate && "ds-checkbox--indeterminate",
    invalid && "ds-checkbox--invalid",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={classes} data-testid="ds-checkbox">
      <input
        ref={assignRefs(ref, input)}
        id={id}
        type="checkbox"
        className="ds-checkbox__field"
        aria-invalid={invalid || undefined}
        {...rest}
      />
      <span className="ds-checkbox__box" aria-hidden="true">
        <svg className="ds-checkbox__check" viewBox="0 0 14 14">
          <polyline points="2.5 7 5.5 10 11.5 4" />
        </svg>
        <span className="ds-checkbox__dash" />
      </span>
      {text ? <span className="ds-checkbox__label">{text}</span> : null}
    </label>
  );
});
