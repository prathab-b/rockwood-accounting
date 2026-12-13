import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/Logo.png";
import AnnouncementBanner from "./AnnouncementBanner";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
  { to: "/careers", label: "Careers" }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Allow other pages, including Home, to open the booking modal.
  useEffect(() => {
    const openBooking = () => setIsBookingOpen(true);

    window.addEventListener("open-booking-modal", openBooking);

    return () => {
      window.removeEventListener("open-booking-modal", openBooking);
    };
  }, []);

  // Close with Escape and prevent background scrolling while open.
  useEffect(() => {
    if (!isBookingOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsBookingOpen(false);
      }
    };

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isBookingOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        <AnnouncementBanner />
        <nav className="navbar container" aria-label="Main navigation">
          <Link className="brand" to="/" onClick={closeMenu}>
            <img className="brand-logo" src={logo} alt="Rockwood logo" />
            <span className="brand-name">
              <span>Rockwood Accounting</span>
              <span className="brand-line-two">&amp; Tax Services</span>
            </span>
          </Link>

          <button
            className={`nav-toggle ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation-links"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>

          <div
            className={`nav-links ${menuOpen ? "is-open" : ""}`}
            id="main-navigation-links"
          >
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={closeMenu}
                className={({ isActive }) => isActive ? "active" : ""}
              >
                {label}
              </NavLink>
            ))}

            <a
              className="nav-phone"
              href="tel:+15198564952"
              onClick={closeMenu}
            >
              <span>+1 (519) 856-4952</span>
            </a>

            <a
              className="nav-cta"
              href="#book-meeting"
              onClick={(event) => {
                event.preventDefault();
                closeMenu();
                setIsBookingOpen(true);
              }}
            >
              Book A Meeting
            </a>
          </div>
        </nav>
      </header>

      {isBookingOpen && (
        <div
          className="booking-modal-backdrop"
          onClick={() => setIsBookingOpen(false)}
        >
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="booking-modal-header">
              <div>
                <h2 id="booking-modal-title">Book a Meeting</h2>
                <p>Rockwood Accounting &amp; Tax Services</p>
              </div>

              <button
                type="button"
                className="booking-modal-close"
                onClick={() => setIsBookingOpen(false)}
                aria-label="Close booking window"
              >
                &times;
              </button>
            </div>

            <iframe
              src="https://bookings.cloud.microsoft/book/RockwoodAccountingTaxServices1@bhattiaccounting.com/?ismsaljsauthenabled"
              title="Rockwood Accounting online booking"
              width="100%"
              scrolling="yes"
              style={{ border: 0 }}
            />

            <div className="booking-modal-footer">
              Having trouble viewing the calendar?{" "}
              <a
                href="https://bookings.cloud.microsoft/book/RockwoodAccountingTaxServices1@bhattiaccounting.com/?ismsaljsauthenabled"
                target="_blank"
                rel="noopener noreferrer"
              >
                Schedule online
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}