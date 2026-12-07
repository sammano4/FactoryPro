import { useState } from "react";

import { NavLink, Link } from "react-router-dom";

import "./Navbar.css";

// Assets
import logo from "../../assets/logos/factorypro-logo.png";
import pageTick from "../../assets/icons/page-indicator-icon.png";
import phoneIcon from "../../assets/icons/phone-icon.png";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Blog", path: "/blog" },
    { name: "Projects", path: "/projects" },
    { name: "Pages", path: "/pricing" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (

    <header className="navbar">

      <div className="navbar-container">

        {/* Logo */}
        <NavLink to="/" className="navbar-logo">

          <img src={logo} alt="FactoryPro" />

        </NavLink>

        {/* Mobile Toggle */}
        <button
          className={`navbar-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />

        </button>

        {/* Navigation */}
        <nav
          className={`navbar-menu ${menuOpen ? "is-open" : ""}`}
          onClick={closeMenu}
        >

          {navItems.map((item) =>

            item.name === "Contact Us" ? (

              <Link
                key={item.name}
                to={item.path}
                className="navbar-link"
              >
                {item.name}
              </Link>

            ) : item.name === "Services" ? (

              <div className="navbar-dropdown" key={item.name}>

                <NavLink
                  to="/services"
                  className={({ isActive }) =>
                    `navbar-link ${
                      isActive ? "active" : ""
                    }`
                  }
                >

                  <span>Services</span>

                  <span className="navbar-chevron" />

                </NavLink>

                <div className="dropdown-menu">

                  <Link to="/services/custom-manufacturing-solution">

                    Custom Manufacturing Solution

                  </Link>

                </div>

              </div>

            ) : item.name === "Pages" ? (

              <div className="navbar-dropdown" key={item.name}>

                <NavLink
                  to="/pricing"
                  className={({ isActive }) =>
                    `navbar-link ${
                      isActive ? "active" : ""
                    }`
                  }
                >

                  <span>Pages</span>

                  <img
                    className="pages-icon"
                    src={pageTick}
                    alt=""
                  />

                </NavLink>

                <div className="dropdown-menu">

                  <Link to="/pricing">
                    Pricing Plan
                  </Link>

                </div>

              </div>

            ) : (

              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `navbar-link ${
                    isActive ? "active" : ""
                  }`
                }
              >

                <span>{item.name}</span>

              </NavLink>

            )

          )}

          {/* Phone */}
          <a
            className="navbar-phone"
            href="tel:+01123456789"
          >

            <img src={phoneIcon} alt="" />

            <span>+01 123456789</span>

          </a>

        </nav>

      </div>

    </header>

  );
}

export default Navbar;