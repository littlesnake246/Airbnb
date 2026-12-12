import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardVariant = "default" | "reservation";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: CardVariant;
  imageSrc?: string;
  imageAlt?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  onReserveClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children?: ReactNode;
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, variant = "default", imageSrc, imageAlt, onClick, onReserveClick, children, ...rest },
  ref,
) {
  const classes = ["ds-card", `ds-card--${variant}`, className].filter(Boolean).join(" ");

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick(e as unknown as React.MouseEvent<HTMLDivElement>);
    }
  };

  const isClickable = !!onClick && variant !== "reservation";

  return (
    <div
      ref={ref}
      className={classes}
      data-testid="ds-card"
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {variant === "default" ? <DefaultCardContent imageSrc={imageSrc} imageAlt={imageAlt} /> : <ReservationCardContent onReserveClick={onReserveClick} />}
      {children}
    </div>
  );
});

function DefaultCardContent({ imageSrc, imageAlt }: { imageSrc?: string; imageAlt?: string }) {
  return (
    <>
      <div className="ds-card__image" aria-label="Property image">
        {imageSrc ? (
          <img src={imageSrc} alt={imageAlt ?? ""} className="ds-card__image-img" />
        ) : (
          <div className="ds-card__image-placeholder" />
        )}
      </div>
      <div className="ds-card__heart" aria-label="Save to wishlist">
        <HeartIcon />
      </div>
      <div className="ds-card__ellipses" aria-hidden="true">
        <EllipsesIcon />
      </div>
      <div className="ds-card__info">
        <div className="ds-card__details">
          <p className="ds-card__location">Groveland, California</p>
          <p className="ds-card__park">Yosemite National Park</p>
          <p className="ds-card__dates">Oct 23 - 28</p>
        </div>
        <div className="ds-card__price-rating">
          <div className="ds-card__rating">
            <StarIcon />
            <span>4.91</span>
          </div>
          <div className="ds-card__price">
            <span className="ds-card__price-amount">$289</span>
            <span className="ds-card__price-unit"> night</span>
          </div>
        </div>
      </div>
    </>
  );
}

function ReservationCardContent({ onReserveClick }: { onReserveClick?: (e: React.MouseEvent<HTMLButtonElement>) => void }) {
  return (
    <>
      <div className="ds-card__reservation-header">
        <div className="ds-card__original-price">
          <span className="ds-card__price-strikethrough">$500</span>
        </div>
        <div className="ds-card__current-price">
          <span className="ds-card__price-amount-large">$440</span>
          <span className="ds-card__price-night"> night</span>
        </div>
        <div className="ds-card__rating-small">
          <StarIcon />
          <span>4.99</span>
          <span className="ds-card__dot" aria-hidden="true">·</span>
          <span className="ds-card__reviews">337 reviews</span>
        </div>
      </div>
      <div className="ds-card__date-inputs">
        <div className="ds-card__date-input ds-card__date-input--left">
          <span className="ds-card__date-label">CHECK-IN</span>
          <span className="ds-card__date-value">2/6/2023</span>
        </div>
        <div className="ds-card__date-input ds-card__date-input--right">
          <span className="ds-card__date-label">CHECKOUT</span>
          <span className="ds-card__date-value">2/11/2023</span>
        </div>
      </div>
      <div className="ds-card__guests">
        <span className="ds-card__date-label">GUESTS</span>
        <span className="ds-card__date-value">1 guest</span>
      </div>
      <button
        type="button"
        className="ds-card__reserve-button"
        onClick={(e) => {
          e.stopPropagation();
          onReserveClick?.(e);
        }}
      >
        Reserve
      </button>
      <div className="ds-card__pricing-details">
        <div className="ds-card__pricing-image" aria-hidden="true">
          <RectangleIcon />
        </div>
        <div className="ds-card__pricing-row">
          <span className="ds-card__pricing-label">500 x 5 nights</span>
          <span className="ds-card__pricing-value">$2,500</span>
        </div>
        <div className="ds-card__pricing-row">
          <span className="ds-card__pricing-label">Long stay discount</span>
          <span className="ds-card__pricing-value ds-card__pricing-value--discount">-$300</span>
        </div>
        <div className="ds-card__pricing-row">
          <span className="ds-card__pricing-label">Cleaning fee</span>
          <span className="ds-card__pricing-value">$200</span>
        </div>
        <div className="ds-card__pricing-row">
          <span className="ds-card__pricing-label">Service fee</span>
          <span className="ds-card__pricing-value">$0</span>
        </div>
        <div className="ds-card__divider" aria-hidden="true">
          <LineDividerIcon />
        </div>
        <div className="ds-card__pricing-row ds-card__pricing-row--total">
          <span className="ds-card__pricing-label">Total before taxes</span>
          <span className="ds-card__pricing-value">$2,400</span>
        </div>
      </div>
      <p className="ds-card__no-charge">You won't be charged yet</p>
    </>
  );
}

function HeartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z" fill="#222222" fillOpacity="0.3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 13.9913 13.3556" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" fill="#222222"/>
    </svg>
  );
}

function EllipsesIcon() {
  return (
    <svg width="49" height="6" viewBox="0 0 49 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="3" cy="3" r="3" fill="#222222"/>
      <circle cx="24.5" cy="3" r="3" fill="#222222"/>
      <circle cx="46" cy="3" r="3" fill="#222222"/>
    </svg>
  );
}

function LineDividerIcon() {
  return (
    <svg width="325" height="1" viewBox="0 0 325 1" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="0" y1="0.5" x2="325" y2="0.5" stroke="#DDDDDD"/>
    </svg>
  );
}

function RectangleIcon() {
  return (
    <svg width="325" height="56" viewBox="0 0 325 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="325" height="56" fill="#F7F7F7"/>
    </svg>
  );
}

