// ds-page-plan: docs/plans/pages/Airbnb.md 9719840f78e8b0a3f0293bb1802dcbd3891c12a4a548ec34aa869a08fecff120
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Navigation } from "@/components/Navigation";
import { Text } from "@/components/Text";
import "./ListingPage.css";

export default function ListingPage() {
  const handleReserveClick = () => {
    alert("Thanks! This is a demo — no booking was made.");
  };
  return (
    <main className="page-Listing">
      <section className="page-Listing__nav" data-section="nav">
        <Navigation
          key="nav-component"
          size={"default"}
          logo={
            <a href="/" aria-label="Airbnb home">
              <img src="/images/airbnb-logo.png" alt="Airbnb" height="32" />
            </a>
          }
          actions={
            <div className="page-Listing__nav-actions">
              <a href="#" className="page-Listing__become-host">Become a Host</a>
              <button className="page-Listing__user-menu" type="button" aria-label="User menu">
                <svg viewBox="0 0 32 32" width="16" height="16" fill="#222">
                  <path d="M16 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12zm0 2c-4.418 0-8 2.686-8 6v2h16v-2c0-3.314-3.582-6-8-6z"/>
                </svg>
                <svg viewBox="0 0 32 32" width="16" height="16" fill="#222">
                  <path d="M16 20l-8-8h16l-8 8z"/>
                </svg>
              </button>
            </div>
          }
        >
          <div className="page-Listing__search-bar">
            <button className="page-Listing__search-btn" type="button">Anywhere</button>
            <div className="page-Listing__search-divider" />
            <button className="page-Listing__search-btn" type="button">Any week</button>
            <div className="page-Listing__search-divider" />
            <button className="page-Listing__search-btn page-Listing__search-btn--guests" type="button">Add guests</button>
            <button className="page-Listing__search-icon-btn" type="button" aria-label="Search">
              <svg viewBox="0 0 32 32" width="16" height="16" fill="#fff">
                <path d="M13 24a11 11 0 1 0 0-22 11 11 0 0 0 0 22zm8-3 9 9-3 3-9-9v-.01A11 11 0 0 1 13 26a11 11 0 1 1 0-22 11 11 0 0 1 8 19z"/>
              </svg>
            </button>
          </div>
        </Navigation>
      </section>

      {/* Title row */}
      <section className="page-Listing__header" data-section="header">
        <div className="page-Listing__header-left">
          <h1 className="page-Listing__title">Kalani's guesthouse TAHAA</h1>
          <p className="page-Listing__subtitle">Entire home in Gangneung-si, South Korea</p>
          <p className="page-Listing__details">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
        </div>
        <div className="page-Listing__guest-favourite" data-section="guest-favourite">
          <div className="page-Listing__favourite-left">
            <div className="page-Listing__favourite-badge">
              <span className="page-Listing__medal-icon">🏅</span>
              <span>Guest favourite</span>
            </div>
            <p className="page-Listing__favourite-text">One of the most loved homes on Airbnb, according to guests.</p>
          </div>
          <div className="page-Listing__rating">
            <span className="page-Listing__rating-score">4.98</span>
            <div className="page-Listing__stars">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <div className="page-Listing__rating-divider" />
            <div className="page-Listing__reviews">
              <span className="page-Listing__reviews-count">487</span>
              <span className="page-Listing__reviews-label">Reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Photo gallery */}
      <section className="page-Listing__gallery" data-section="gallery">
        <div className="page-Listing__gallery-grid">
          <div className="page-Listing__gallery-main">
            <img src="/images/listing-gallery-1.png" alt="Dining room with bamboo plant" />
          </div>
          <div className="page-Listing__gallery-col">
            <div className="page-Listing__gallery-img">
              <img src="/images/listing-gallery-2.png" alt="Hallway with wooden doors" />
            </div>
            <div className="page-Listing__gallery-img">
              <img src="/images/listing-gallery-3.png" alt="Dining room from another angle" />
            </div>
          </div>
          <div className="page-Listing__gallery-col">
            <div className="page-Listing__gallery-img">
              <img src="/images/listing-gallery-4.png" alt="Christmas decorations" />
            </div>
            <div className="page-Listing__gallery-img">
              <img src="/images/listing-gallery-5.png" alt="Santa ornament" />
            </div>
          </div>
        </div>
        <button className="page-Listing__gallery-btn" type="button">
          <span className="page-Listing__gallery-btn-icon">🖼</span>
          사진 모두 보기
        </button>
      </section>

      {/* Share / Save actions */}
      <section className="page-Listing__actions" data-section="actions">
        <Button key="share-button" variant={"secondary"}>
          <img src="/images/share.png" alt="" width="16" height="16" />
          공유하기
        </Button>
        <Button key="save-button" variant={"secondary"}>
          <img src="/images/heart.png" alt="" width="16" height="16" />
          저장
        </Button>
      </section>

      {/* Two-column body */}
      <div className="page-Listing__body">
        <div className="page-Listing__main">
          <section className="page-Listing__info" data-section="info">
            <div className="page-Listing__info-row">
              <div className="page-Listing__info-icon">🏆</div>
              <div className="page-Listing__info-text">
                <h3>Top 10% of homes</h3>
                <p>This home is highly ranked based on ratings, reviews and reliability.</p>
              </div>
            </div>
            <div className="page-Listing__info-row">
              <div className="page-Listing__info-icon">🏖</div>
              <div className="page-Listing__info-text">
                <h3>Near Anmok Beach</h3>
                <p>Anmok Beach is about an 8-min walk away, with the ocean close by for a peaceful morning.</p>
              </div>
            </div>
            <div className="page-Listing__info-row">
              <div className="page-Listing__info-icon">🍳</div>
              <div className="page-Listing__info-text">
                <h3>Roomy home with a full kitchen</h3>
                <p>A roomy private home with a full kitchen gives you space to cook and settle in.</p>
              </div>
            </div>
            <div className="page-Listing__info-row">
              <div className="page-Listing__info-icon">✨</div>
              <div className="page-Listing__info-text">
                <h3>Guests praise the cleanliness</h3>
                <p>Guests repeatedly praise the spotless rooms and the well-kept spaces throughout the home.</p>
              </div>
            </div>
            <div className="page-Listing__info-row">
              <div className="page-Listing__info-icon">👤</div>
              <div className="page-Listing__info-text">
                <h3>Hosted by 준구</h3>
                <p>Superhost · 6 years hosting</p>
                <a href="#" className="page-Listing__learn-more">
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="#6C6C6C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="8" cy="8" r="7"/>
                    <path d="M8 7.5v4M8 5.5v.5"/>
                  </svg>
                  Learn more about summaries
                </a>
              </div>
            </div>
          </section>

          <section className="page-Listing__description" data-section="description">
            <p>Inbyulgram | @stay_2572 This is 'stay 2572', located on the way to Anmok Coffee Street. We will try to provide a comfortable rest for our guests. Stay 2572 provides a 40 pyeong space consisting of the first and second floors. (This is for 4 people)</p>
            <Link key="show-more" variant={"default"} size={"md"}>Show more</Link>
          </section>

          <section className="page-Listing__sleep" data-section="sleep">
            <h2>Where you'll sleep</h2>
            <div className="page-Listing__sleep-grid">
              <div className="page-Listing__sleep-card">
                <div className="page-Listing__sleep-card-img">
                  <img src="/images/listing-bedroom-1.png" alt="Bedroom 1 with white bedding" />
                </div>
                <p className="page-Listing__sleep-card-title">Bedroom 1</p>
                <p className="page-Listing__sleep-card-beds">1 queen bed</p>
              </div>
              <div className="page-Listing__sleep-card">
                <div className="page-Listing__sleep-card-img">
                  <img src="/images/listing-bedroom-2.png" alt="Bedroom 2 with warm lighting" />
                </div>
                <p className="page-Listing__sleep-card-title">Bedroom 2</p>
                <p className="page-Listing__sleep-card-beds">1 queen bed</p>
              </div>
            </div>
          </section>
        </div>

        <aside className="page-Listing__sidebar" data-section="book">
          <div className="page-Listing__book-card">
            <div className="page-Listing__book-price">
              <span className="page-Listing__book-amount">$460</span>
              <span className="page-Listing__book-night">night</span>
            </div>
            <div className="page-Listing__book-dates">
              <div className="page-Listing__book-date">
                <label>CHECK-IN</label>
                <span>10/23/26</span>
              </div>
              <div className="page-Listing__book-date">
                <label>CHECKOUT</label>
                <span>10/28/26</span>
              </div>
            </div>
            <div className="page-Listing__book-guests">
              <label>GUESTS</label>
              <span>1 guest</span>
            </div>
            <Button key="book-reserve" variant={"primary"} onClick={handleReserveClick}>Reserve</Button>
            <p className="page-Listing__book-note">You won't be charged yet</p>
            <div className="page-Listing__book-breakdown">
              <div className="page-Listing__book-row">
                <span>$460 x 5 nights</span>
                <span>$2,300</span>
              </div>
              <div className="page-Listing__book-row">
                <span>Airbnb service fee</span>
                <span>$100</span>
              </div>
              <div className="page-Listing__book-row">
                <span>Cleaning fee</span>
                <span>$0</span>
              </div>
              <div className="page-Listing__book-row page-Listing__book-total">
                <span>Total before taxes</span>
                <span>$2,400</span>
              </div>
            </div>
          </div>
          <button className="page-Listing__report-btn" type="button">🚩 리스팅 신고하기</button>
        </aside>
      </div>

      <section className="page-Listing__inspiration" data-section="inspiration">
        <h2>Inspiration for future getaways</h2>
        <div className="page-Listing__inspiration-tabs">
          <div className="page-Listing__tab-list">
            <button className="page-Listing__tab page-Listing__tab--active" type="button">Popular</button>
            <button className="page-Listing__tab" type="button">Arts &amp; culture</button>
            <button className="page-Listing__tab" type="button">Beach</button>
            <button className="page-Listing__tab" type="button">Mountains</button>
            <button className="page-Listing__tab" type="button">Outdoors</button>
            <button className="page-Listing__tab" type="button">Things to do</button>
            <button className="page-Listing__tab" type="button">Travel tips &amp; inspiration</button>
            <button className="page-Listing__tab" type="button">Airbnb-friendly apartments</button>
          </div>
          <div className="page-Listing__tab-divider" />
        </div>
        <div className="page-Listing__inspiration-links">
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Washington</a>
            <a href="#" className="page-Listing__link-type">Apartment rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">West Palm Beach</a>
            <a href="#" className="page-Listing__link-type">Cottage rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Savannah</a>
            <a href="#" className="page-Listing__link-type">Villa rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Manhattan</a>
            <a href="#" className="page-Listing__link-type">Vacation rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Kansas City</a>
            <a href="#" className="page-Listing__link-type">Apartment rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Destin</a>
            <a href="#" className="page-Listing__link-type">House rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Amsterdam</a>
            <a href="#" className="page-Listing__link-type">Cabin rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">St. Petersburg</a>
            <a href="#" className="page-Listing__link-type">Vacation rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Las Vegas</a>
            <a href="#" className="page-Listing__link-type">House rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Cartagena</a>
            <a href="#" className="page-Listing__link-type">Villa rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Milan</a>
            <a href="#" className="page-Listing__link-type">Condo rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Pocono Mountains</a>
            <a href="#" className="page-Listing__link-type">Monthly Rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Sacramento</a>
            <a href="#" className="page-Listing__link-type">Apartment rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Jersey City</a>
            <a href="#" className="page-Listing__link-type">House rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Broken Bow</a>
            <a href="#" className="page-Listing__link-type">Cottage rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Osaka</a>
            <a href="#" className="page-Listing__link-type">House rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <a href="#" className="page-Listing__link-city">Sarasota</a>
            <a href="#" className="page-Listing__link-type">House rentals</a>
          </div>
          <div className="page-Listing__link-col">
            <button className="page-Listing__show-more" type="button">Show more <span>›</span></button>
          </div>
        </div>
      </section>

      <footer className="page-Listing__footer" data-section="footer">
        <div className="page-Listing__footer-columns">
          <div className="page-Listing__footer-col">
            <h3>Support</h3>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Get help with a safety issue</a></li>
              <li><a href="#">AirCover</a></li>
              <li><a href="#">Travel insurance</a></li>
              <li><a href="#">Anti-discrimination</a></li>
              <li><a href="#">Disability support</a></li>
              <li><a href="#">Cancellation options</a></li>
              <li><a href="#">Report neighborhood concern</a></li>
            </ul>
          </div>
          <div className="page-Listing__footer-col">
            <h3>Hosting</h3>
            <ul>
              <li><a href="#">Airbnb your home</a></li>
              <li><a href="#">Airbnb your hotel</a></li>
              <li><a href="#">Airbnb your experience</a></li>
              <li><a href="#">Airbnb your service</a></li>
              <li><a href="#">AirCover for Hosts</a></li>
              <li><a href="#">Earnings Protection</a></li>
              <li><a href="#">Hosting resources</a></li>
              <li><a href="#">Community Center</a></li>
              <li><a href="#">Hosting responsibly</a></li>
              <li><a href="#">Airbnb-friendly apartments</a></li>
              <li><a href="#">Join a free hosting class</a></li>
              <li><a href="#">Find a co‑host</a></li>
              <li><a href="#">Refer a host</a></li>
            </ul>
          </div>
          <div className="page-Listing__footer-col">
            <h3>Airbnb</h3>
            <ul>
              <li><a href="#">2026 Summer Release</a></li>
              <li><a href="#">Newsroom</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Investors</a></li>
              <li><a href="#">Gift cards</a></li>
              <li><a href="#">Airbnb.org emergency stays</a></li>
            </ul>
          </div>
        </div>
        <div className="page-Listing__footer-bottom">
          <div className="page-Listing__footer-legal">
            <span>© 2026 Airbnb, Inc.</span>
            <span>·</span>
            <a href="#">Privacy</a>
            <span>·</span>
            <a href="#">Terms</a>
            <span>·</span>
            <a href="#">Your Privacy Choices</a>
          </div>
          <div className="page-Listing__footer-controls">
            <button className="page-Listing__footer-lang" type="button">🌐 English (US)</button>
            <button className="page-Listing__footer-currency" type="button">₩ KRW</button>
            <div className="page-Listing__footer-social">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Instagram">📷</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
