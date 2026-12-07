import { Link } from "react-router-dom";
import "./Footer.css";

import factoryLogo from "../../assets/logos/factorypro-logo.png";
import pinterestIcon from "../../assets/icons/pinterest-icon.png";
import facebookIcon from "../../assets/icons/facebook-icon.png";
import instagramIcon from "../../assets/icons/instagram-icon.png";
import contactArrow from "../../assets/icons/contact-call-to-action-arrow.png";
import factoryBg from "../../assets/backgrounds/factory-footer-bg.png";

function Footer() {
  return (
    <footer
      className="factory-footer"
      style={{ "--footer-bg-image": `url(${factoryBg})` }}
    >
      <div className="footer-container">

        {/* Top CTA */}
        <div className="footer-cta">
          <div className="footer-cta-text">
            <h2>Ready to work with us?</h2>
            <p>
              Join us to experience cutting-edge industrial solutions
              that drive innovation, lasting success.
            </p>
          </div>

          <Link to="/contact" className="footer-arrow-link">
            <img src={contactArrow} alt="Contact us" />
          </Link>
        </div>

        <div className="footer-divider"></div>

        {/* Footer Content */}
        <div className="footer-main">

          <div className="footer-brand">
            <img
              className="footer-logo"
              src={factoryLogo}
              alt="FactoryPro"
            />

            <p>
              We are committed to providing
              <br />
              personalized industrial solutions.
            </p>

            <div className="footer-socials">
              <a href="#" aria-label="Pinterest">
                <img src={pinterestIcon} alt="" />
              </a>

              <a href="#" aria-label="Facebook">
                <img src={facebookIcon} alt="" />
              </a>

              <a href="#" aria-label="Instagram">
                <img src={instagramIcon} alt="" />
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/manufacturing">Services</Link>
          </div>

          <div className="footer-column">
            <h3>Security</h3>
            <a href="#terms">Term &amp; Condition</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="#help">Help</a>
            <Link to="/contact">Contact Us</Link>
          </div>

          <div className="footer-column footer-contact">
            <h3>Contact</h3>
            <a href="tel:+91123654789">+91 123654789</a>
            <a href="mailto:info@domainname.com">
              info@domainname.com
            </a>
            <p>520, West Valley, Amin and minim</p>
          </div>

        </div>

        <div className="footer-divider footer-bottom-divider"></div>

        <p className="footer-copyright">
          Copyright © 2024 All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;

