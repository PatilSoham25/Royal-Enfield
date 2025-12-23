import React, { useState } from "react";
import "./Navbar.css";
import { ChevronDown, MapPin, CircleUser, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="nav-div">
      {/* Logo */}
      <div className="nav-logo">
        <img src="https://i.pinimg.com/564x/ee/93/f3/ee93f30ac6a1b78b3eb9ca4540889e46.jpg" alt="Logo" />
      </div>

      {/* Desktop Links */}
      <ul className={`li-parent ${isMobileMenuOpen ? "mobile-open" : ""}`}>
        <li>Motorcycles <ChevronDown /></li>
        <li>Shop <ChevronDown /></li>
        <li>Service <ChevronDown /></li>
        <li>Ride <ChevronDown /></li>
        <li>MotoCulture <ChevronDown /></li>
        <li>Explore <ChevronDown /></li>
      </ul>

      {/* Right icons */}
      <ul className="about">
        <li><MapPin /></li>
        <li><CircleUser /></li>
        <li>IN <ChevronDown /></li>
      </ul>

      {/* Mobile Hamburger Icon */}
      <div className="mobile-menu-icon" onClick={toggleMenu}>
        {isMobileMenuOpen ? <X /> : <Menu />}
      </div>
    </nav>
  );
};

export default Navbar;
