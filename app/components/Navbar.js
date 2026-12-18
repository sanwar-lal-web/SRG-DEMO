"use client";

import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  CarFront,
  Plane,
  MapPin,
  Clock,
  Map,
  Mountain,
  Palmtree,
  BusFront,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState("");

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileDropdown("");
  };

  const toggleDropdown = (name) => {
    setMobileDropdown((current) => (current === name ? "" : name));
  };

  return (
    <header className="navbar">
      {/* LOGO */}
      <a href="/" className="logo" onClick={closeMenu}>
        <span className="logo-icon">
          <CarFront size={30} />
        </span>
        <span>
          <strong>SRG</strong>
          <small>HOLIDAYS</small>
        </span>
      </a>

      {/* NAVIGATION */}
      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <a href="/" onClick={closeMenu}>
          Home
        </a>

        {/* CABS MEGA MENU */}
        <div className="nav-item">
          <button
            type="button"
            className="nav-link"
            onClick={() => toggleDropdown("cabs")}
            aria-expanded={mobileDropdown === "cabs"}
          >
            Cabs <ChevronDown size={15} />
          </button>

          <div
            className={`mega-menu ${
              mobileDropdown === "cabs" ? "mobile-open" : ""
            }`}
          >
            <div className="mega-header">
              <span>EXPLORE OUR SERVICES</span>
              <h3>Find Your Perfect Ride</h3>
              <p>
                Comfortable and reliable travel across India.
              </p>
            </div>

            <div className="mega-grid">
              <a href="#booking" onClick={closeMenu}>
                <ArrowIcon icon={<CarFront size={21} />} />
                <span>
                  <strong>One Way Cab</strong>
                  <small>Pay for one side journey</small>
                </span>
              </a>

              <a href="#booking" onClick={closeMenu}>
                <ArrowIcon icon={<Clock size={21} />} />
                <span>
                  <strong>Round Trip Cab</strong>
                  <small>Travel and return comfortably</small>
                </span>
              </a>

              <a href="#booking" onClick={closeMenu}>
                <ArrowIcon icon={<MapPin size={21} />} />
                <span>
                  <strong>Local Cab</strong>
                  <small>Explore your city</small>
                </span>
              </a>

              <a href="#booking" onClick={closeMenu}>
                <ArrowIcon icon={<Plane size={21} />} />
                <span>
                  <strong>Airport Transfer</strong>
                  <small>Airport pickup and drop</small>
                </span>
              </a>

              <a href="#cabs" onClick={closeMenu}>
                <ArrowIcon icon={<CarFront size={21} />} />
                <span>
                  <strong>Sedan Cars</strong>
                  <small>Comfortable city travel</small>
                </span>
              </a>

              <a href="#cabs" onClick={closeMenu}>
                <ArrowIcon icon={<BusFront size={21} />} />
                <span>
                  <strong>SUV & Traveller</strong>
                  <small>Family and group journeys</small>
                </span>
              </a>
            </div>

            <div className="mega-footer">
              <span>Need assistance with your booking?</span>
              <a href="tel:+919999999999">
                Contact Our Team →
              </a>
            </div>
          </div>
        </div>

        {/* TOUR PACKAGE MEGA MENU */}
        <div className="nav-item">
          <button
            type="button"
            className="nav-link"
            onClick={() => toggleDropdown("tour")}
            aria-expanded={mobileDropdown === "tour"}
          >
            Tour Package <ChevronDown size={15} />
          </button>

          <div
            className={`mega-menu tour-mega ${
              mobileDropdown === "tour" ? "mobile-open" : ""
            }`}
          >
            <div className="mega-header">
              <span>DISCOVER INCREDIBLE INDIA</span>
              <h3>Popular Destinations</h3>
              <p>
                Discover beautiful places with SRG Holidays.
              </p>
            </div>

            <div className="destination-menu-grid">
              {[
                {
                  name: "Rajasthan Tour",
                  desc: "Royal palaces and forts",
                  icon: <MapPin size={21} />,
                },
                {
                  name: "Himachal Tour",
                  desc: "Mountains and valleys",
                  icon: <Mountain size={21} />,
                },
                {
                  name: "Kashmir Tour",
                  desc: "Paradise on earth",
                  icon: <Mountain size={21} />,
                },
                {
                  name: "Goa Tour",
                  desc: "Beaches and holidays",
                  icon: <Palmtree size={21} />,
                },
                {
                  name: "Kerala Tour",
                  desc: "Backwaters and nature",
                  icon: <Palmtree size={21} />,
                },
                {
                  name: "All India Tour",
                  desc: "Explore India with us",
                  icon: <Map size={21} />,
                },
              ].map((item) => (
                <a
                  href="#tour-packages"
                  onClick={closeMenu}
                  key={item.name}
                >
                  <span className="destination-icon">
                    {item.icon}
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.desc}</small>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <a href="#booking" onClick={closeMenu}>
          Airport Transfer
        </a>

        <a href="#blog" onClick={closeMenu}>
          Blog
        </a>

        <a href="#about" onClick={closeMenu}>
          About
        </a>

        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>

        <div className="mobile-login">
          <a href="#login" onClick={closeMenu}>
            Login / Register
          </a>
        </div>
      </nav>

      {/* RIGHT SIDE BUTTONS */}
      <div className="nav-actions">
        <a href="tel:+919999999999" className="nav-phone">
          <Phone size={17} />
          Call Now
        </a>

        <a href="#booking" className="nav-book">
          Book Now
        </a>
      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        className="menu-toggle"
        onClick={() => {
          setMenuOpen((current) => !current);
          setMobileDropdown("");
        }}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </header>
  );
}

function ArrowIcon({ icon }) {
  return <span className="mega-icon">{icon}</span>;
}