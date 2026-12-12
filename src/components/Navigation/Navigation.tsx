import type { HTMLAttributes, ReactNode } from "react";
import "./Navigation.css";

export type NavigationSize = "default" | "medium" | "compact";

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  /** Logo element on the left */
  logo?: ReactNode;
  /** Navigation links in the center */
  children?: ReactNode;
  /** Action buttons on the right */
  actions?: ReactNode;
  /** Navigation height */
  size?: NavigationSize;
  /** Stick to top on scroll */
  sticky?: boolean;
}

export function Navigation({
  logo,
  children,
  actions,
  size = "default",
  sticky = false,
  className,
  ...rest
}: NavigationProps) {
  const classes = [
    "ds-navigation",
    size !== "default" && `ds-navigation--${size}`,
    sticky && "ds-navigation--sticky",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={classes} data-testid="ds-navigation" {...rest}>
      {logo && <div className="ds-navigation__logo">{logo}</div>}
      {children && <div className="ds-navigation__links">{children}</div>}
      {actions && <div className="ds-navigation__actions">{actions}</div>}
    </nav>
  );
}

/* ── Sub-components for convenience ── */

export interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean;
  children: ReactNode;
}

export function NavLink({ active, className, children, ...rest }: NavLinkProps) {
  const classes = ["ds-navigation__link", active && "ds-navigation__link--active", className]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      className={classes}
      aria-current={active ? "page" : undefined}
      {...rest}
    >
      {children}
    </a>
  );
}

export interface NavActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function NavAction({ className, children, ...rest }: NavActionProps) {
  const classes = ["ds-navigation__action", className].filter(Boolean).join(" ");

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

export interface NavIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  "aria-label": string;
}

export function NavIconButton({ className, children, ...rest }: NavIconButtonProps) {
  const classes = ["ds-navigation__icon-button", className].filter(Boolean).join(" ");

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
