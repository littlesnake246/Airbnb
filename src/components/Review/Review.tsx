import type { HTMLAttributes, ReactNode } from "react";
import "./Review.css";

export interface ReviewProps extends HTMLAttributes<HTMLDivElement> {
  /** Reviewer's name */
  name: string;
  /** Review date (e.g., "March 2024") */
  date?: string;
  /** Avatar element (img or placeholder) */
  avatar?: ReactNode;
  /** Star rating (1-5) */
  rating?: number;
  /** Review title */
  title?: string;
  /** Review body text */
  children?: ReactNode;
  /** Compact horizontal layout */
  compact?: boolean;
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className={`ds-review__star ${filled ? "ds-review__star--filled" : "ds-review__star--empty"}`}
      viewBox="0 0 20 20"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.51.91-5.32L2.27 6.69l5.34-.78L10 1z" />
    </svg>
  );
}

export function Review({
  name,
  date,
  avatar,
  rating,
  title,
  children,
  compact = false,
  className,
  ...rest
}: ReviewProps) {
  const classes = ["ds-review", compact && "ds-review--compact", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-testid="ds-review" {...rest}>
      {avatar && <div className="ds-review__avatar">{avatar}</div>}
      <div className="ds-review__content">
        <div className="ds-review__header">
          <span className="ds-review__name">{name}</span>
          {date && <span className="ds-review__date">{date}</span>}
        </div>
        {rating !== undefined && (
          <div className="ds-review__rating" aria-label={`Rating: ${rating} out of 5`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon key={star} filled={star <= rating} />
            ))}
          </div>
        )}
        {title && <h4 className="ds-review__title">{title}</h4>}
        {children && <p className="ds-review__body">{children}</p>}
      </div>
    </div>
  );
}
