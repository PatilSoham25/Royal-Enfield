import React, { useState } from "react";
import "./Navbar.css";
import { ChevronDown, MapPin, CircleUser, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navVariants = {
  hidden: { y: -80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const dropdownVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.2 },
  },
};

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const menuItems = [
    { title: "Motorcycles", items: ["Classic", "Bullet", "Himalayan", "Interceptor"] },
    { title: "Shop", items: ["Accessories", "Apparel", "Genuine Parts"] },
    { title: "Service", items: ["Book Service", "Service Cost", "Warranty"] },
    { title: "Ride", items: ["Events", "Tours", "Community"] },
    { title: "MotoCulture", items: ["Stories", "Customs"] },
    { title: "Explore", items: ["About Us", "Gallery"] },
  ];

  return (
    <motion.nav
      className="nav-div"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Logo */}
      <div className="nav-logo">
        <img
          src="https://i.pinimg.com/564x/ee/93/f3/ee93f30ac6a1b78b3eb9ca4540889e46.jpg"
          alt="Royal Enfield Logo"
        />
      </div>

      {/* Desktop Navigation */}
      <ul className={`li-parent ${isMobileMenuOpen ? "mobile-open" : ""}`}>
        {menuItems.map((menu, index) => (
          <li
            key={index}
            onMouseEnter={() => setActiveDropdown(menu.title)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <span className="nav-item">
              {menu.title}
              <motion.span
                animate={{ rotate: activeDropdown === menu.title ? 180 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <ChevronDown size={16} />
              </motion.span>
            </span>

            {/* Dropdown */}
            <AnimatePresence>
              {activeDropdown === menu.title && (
                <motion.ul
                  className="dropdown"
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {menu.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>

      {/* Right Icons */}
      <ul className="about">
        <li><MapPin /></li>
        <li><CircleUser /></li>
        <li>IN <ChevronDown size={14} /></li>
      </ul>

      {/* Mobile Menu Icon */}
      <div
        className="mobile-menu-icon"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X /> : <Menu />}
      </div>
    </motion.nav>
  );
};

export default Navbar;
