
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-business">
          <div className="footer-brand">
            Rockwood Accounting & Tax Services
          </div>

          <div className="footer-contact">
            <a
              href="https://www.google.com/maps/search/?api=1&query=178%20Alma%20St%20Unit%203%2C%20Guelph%2FEramosa%2C%20ON%20N0B%202K0"
              target="_blank"
              rel="noopener noreferrer"
            >
              178 Alma St, Unit 3, Rockwood, ON, N0B2K0
            </a>

            <a href="tel:+15198564952">
              +1 (519) 856-4952
            </a>
          </div>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/careers">Careers</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          {new Date().getFullYear()} Rockwood Accounting & Tax Services
        </span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  );
}