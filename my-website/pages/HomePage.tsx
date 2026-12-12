// ds-page-plan: docs/plans/pages/Airbnb.md 9719840f78e8b0a3f0293bb1802dcbd3891c12a4a548ec34aa869a08fecff120
import { useState } from "react";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { IconButton } from "@/components/IconButton";
import { Navigation } from "@/components/Navigation";
import { Search } from "@/components/Search";
import { Tabs } from "@/components/Tabs";
import { Text } from "@/components/Text";
import { imageUrl } from "@/assets/images";
import "./HomePage.css";

export default function HomePage() {
  const stayCards = Array(12).fill({
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23–28",
    price: "$289",
    rating: "4.91",
  });

  const reservationCards = Array(4).fill({
    name: "tiny house, tiny farm",
    status: "CANCELED",
    code: "XMPQKAPZ6D",
  });

  const inspirationCities = [
    { city: "Washington", type: "Apartment rentals" },
    { city: "West Palm Beach", type: "Cottage rentals" },
    { city: "Savannah", type: "Villa rentals" },
    { city: "Manhattan", type: "Vacation rentals" },
  { city: "Kansas City", type: "Apartment rentals" },
  { city: "Destin", type: "House rentals" },
  { city: "Amsterdam", type: "Cabin rentals" },
  { city: "St. Petersburg", type: "Vacation rentals" },
  { city: "Las Vegas", type: "House rentals" },
  { city: "Cartagena", type: "Villa rentals" },
  { city: "Milan", type: "Condo rentals" },
  { city: "Pocono Mountains", type: "Monthly Rentals" },
  { city: "Sacramento", type: "Apartment rentals" },
  { city: "Jersey City", type: "House rentals" },
  { city: "Broken Bow", type: "Cottage rentals" },
  { city: "Osaka", type: "House rentals" },
  { city: "Sarasota", type: "House rentals" },
];

  const [searchWhere, setSearchWhere] = useState("");
  const [selectedChip, setSelectedChip] = useState("Hotels");
  const [selectedServiceTab, setSelectedServiceTab] = useState("All");
  const [selectedInspirationTab, setSelectedInspirationTab] = useState("Popular");
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const handleSearch = () => {
    alert(`Demo: Filter stays by "${searchWhere || "Where"}". If no match, show "No stays found."`);
  };

  const toggleFavorite = (index: number) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(index)) {
      newFavorites.delete(index);
    } else {
      newFavorites.add(index);
    }
    setFavorites(newFavorites);
  };

  const chips = ["Hotels", "Motel", "Guesthouse", "Resort"];
  const serviceTabs = ["All", "Homes", "Hotels", "Experiences", "Services"];
  const inspirationTabs = [
    "Popular",
    "Arts & culture",
    "Beach",
    "Mountains",
    "Outdoors",
    "Things to do",
    "Travel tips & inspiration",
    "Airbnb-friendly apartments",
  ];

  return (
    <main className="page-Home">
      {/* Navigation */}
      <section className="page-Home__nav" data-section="nav">
        <div className="page-Home__nav-container">
          <h1 className="page-Home__nav-title">Start Your Trip with Airbnb</h1>
          <div className="page-Home__nav-logo">
            <img src="/images/airbnb-logo.png" alt="Airbnb" className="page-Home__logo-img" />
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="page-Home__hero" data-section="hero">
        <img
          src="/images/hero-background.png"
          alt=""
          className="page-Home__hero-bg"
        />
        {/* Login / User Menu - Top Right */}
        <div className="page-Home__hero-login">
          <a href="#" className="page-Home__become-host">Become a Host</a>
          <button className="page-Home__icon-btn" aria-label="Change language">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <ellipse cx="8" cy="8" rx="3" ry="7" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </button>
          <button className="page-Home__icon-btn page-Home__menu-btn" aria-label="Menu">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <line x1="2" y1="4" x2="14" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <button className="page-Home__profile-btn" aria-label="User profile">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#717171">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
            </svg>
          </button>
        </div>
        <div className="page-Home__hero-content">
          <div className="page-Home__search-bar">
            <div className="page-Home__search-field">
              <label>Where</label>
              <input 
                type="text" 
                placeholder="Search destinations" 
                value={searchWhere}
                onChange={(e) => setSearchWhere(e.target.value)}
              />
            </div>
            <div className="page-Home__search-field">
              <label>Check-in</label>
              <input type="text" placeholder="Add dates" />
            </div>
            <div className="page-Home__search-field">
              <label>Check-out</label>
              <input type="text" placeholder="Add dates" />
            </div>
            <div className="page-Home__search-field">
              <label>Who</label>
              <input type="text" placeholder="Add guests" />
            </div>
            <button className="page-Home__search-btn" onClick={handleSearch}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M11.5 11.5L14 14M13 7.5C13 10.5376 10.5376 13 7.5 13C4.46243 13 2 10.5376 2 7.5C2 4.46243 4.46243 2 7.5 2C10.5376 2 13 4.46243 13 7.5Z" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Your Reservations */}
      <section className="page-Home__reservations" data-section="reservations">
        <div className="page-Home__reservations-container">
          {reservationCards.map((reservation, index) => (
            <div key={index} className="page-Home__reservation-card">
              <h3 className="page-Home__reservation-title">Your reservation</h3>
              <div className="page-Home__reservation-content">
                <div className="page-Home__reservation-image"></div>
                <div className="page-Home__reservation-info">
                  <span className="page-Home__reservation-status">{reservation.status}</span>
                  <span className="page-Home__reservation-name">{reservation.name}</span>
                  <span className="page-Home__reservation-code">Reservation code: {reservation.code}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stay in Seoul */}
      <section className="page-Home__stays" data-section="stays">
        <div className="page-Home__container">
          <h2 className="page-Home__section-title">Stay in Seoul</h2>
          
          {/* Category Chips */}
          <div className="page-Home__chips">
            {chips.map((chip) => (
              <Chip
                key={chip}
                selected={selectedChip === chip}
                onClick={() => setSelectedChip(chip)}
              >
                {chip}
              </Chip>
            ))}
          </div>

          {/* Service Tabs with Icons */}
          <div className="page-Home__service-tabs">
            {serviceTabs.map((tab) => {
              const iconId = `icon-${tab.toLowerCase()}`;
              const iconUrl = imageUrl(iconId);
              const isSelected = selectedServiceTab === tab;
              return (
                <button
                  key={tab}
                  className={`page-Home__service-tab${isSelected ? " page-Home__service-tab--selected" : ""}`}
                  onClick={() => setSelectedServiceTab(tab)}
                >
                  {iconUrl && <img src={iconUrl} alt="" className="page-Home__service-tab-icon" />}
                  <span className="page-Home__service-tab-label">{tab}</span>
                </button>
              );
            })}
          </div>

          {/* Stay Cards Grid */}
          <div className="page-Home__cards-grid">
            {stayCards.map((stay, index) => (
              <div key={index} className="page-Home__stay-card" onClick={() => {}}>
                <div className="page-Home__card-image-wrapper">
                  <div className="page-Home__card-image"></div>
                  <button
                    className="page-Home__favorite-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(index);
                    }}
                    aria-label="Add to favorites"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill={favorites.has(index) ? "#FF385C" : "rgba(0, 0, 0, 0.5)"} stroke="white" strokeWidth="2">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                  <div className="page-Home__card-dots">
                    <span></span><span></span><span></span><span></span><span></span>
                  </div>
                </div>
                <div className="page-Home__card-info">
                  <div className="page-Home__card-row">
                    <span className="page-Home__card-location">{stay.location}</span>
                    <span className="page-Home__card-rating">★ {stay.rating}</span>
                  </div>
                  <span className="page-Home__card-park">{stay.park}</span>
                  <span className="page-Home__card-dates">{stay.dates}</span>
                  <span className="page-Home__card-price"><strong>{stay.price}</strong> night</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inspiration */}
      <section className="page-Home__inspiration" data-section="inspiration">
        <div className="page-Home__inspiration-container">
          <h2 className="page-Home__section-title">Inspiration for future getaways</h2>
          
          <Tabs
            variant="pill"
            size="md"
            items={inspirationTabs.map((tab) => ({
              id: tab.toLowerCase().replace(/\s+/g, "-"),
              label: tab,
              content: "",
            }))}
          />

          <div className="page-Home__inspiration-grid">
            {inspirationCities.map((item, index) => (
              <div key={index} className="page-Home__inspiration-item">
                <a href="#" className="page-Home__inspiration-link">
                  <span className="page-Home__inspiration-city">{item.city}</span>
                  <span className="page-Home__inspiration-type">{item.type}</span>
                </a>
              </div>
            ))}
            <button className="page-Home__show-more">
              <span>Show more</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="page-Home__footer" data-section="footer">
        <div className="page-Home__footer-container">
          <div className="page-Home__footer-columns">
            <div className="page-Home__footer-column">
              <h3 className="page-Home__footer-heading">Support</h3>
              <ul className="page-Home__footer-list">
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
            <div className="page-Home__footer-column">
              <h3 className="page-Home__footer-heading">Hosting</h3>
              <ul className="page-Home__footer-list">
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
                <li><a href="#">Find a co-host</a></li>
                <li><a href="#">Refer a host</a></li>
              </ul>
            </div>
            <div className="page-Home__footer-column">
              <h3 className="page-Home__footer-heading">Airbnb</h3>
              <ul className="page-Home__footer-list">
                <li><a href="#">2026 Summer Release</a></li>
                <li><a href="#">Newsroom</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Investors</a></li>
                <li><a href="#">Gift cards</a></li>
                <li><a href="#">Airbnb.org emergency stays</a></li>
              </ul>
            </div>
          </div>
          <div className="page-Home__footer-bottom">
            <div className="page-Home__footer-legal">
              <Text>© 2026 Airbnb, Inc.</Text>
              <span>·</span>
              <a href="#">Privacy</a>
              <span>·</span>
              <a href="#">Terms</a>
              <span>·</span>
              <a href="#">Your Privacy Choices</a>
            </div>
            <div className="page-Home__footer-meta">
              <a href="#">English (US)</a>
              <a href="#">₩ KRW</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
