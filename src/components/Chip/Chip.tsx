import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export type ChipSize = "default" | "compact";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Whether the chip is selected */
  selected?: boolean;
  /** Chip size */
  size?: ChipSize;
  /** Optional icon before the label */
  icon?: ReactNode;
  children?: ReactNode;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { selected = false, size = "default", icon, className, children, type = "button", disabled, ...rest },
  ref,
) {
  const classes = [
    "ds-chip",
    size === "compact" && "ds-chip--compact",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-chip"
      aria-pressed={selected}
      disabled={disabled}
      {...rest}
    >
      {icon && <span className="ds-chip__icon">{icon}</span>}
      {children}
    </button>
  );
});
