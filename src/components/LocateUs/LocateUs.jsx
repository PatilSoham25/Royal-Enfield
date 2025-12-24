import React from "react";
import "./LocateUs.css";
import { LocateFixed } from "lucide-react";
import { motion } from "framer-motion";

const LocateUs = () => {
  return (
    <div className="locate-us">
      <div className="overlay"></div>

      <motion.div
        className="locate-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Left content */}
        <motion.div
          className="left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2>Locate Us</h2>
          <p>
            Ride without a hitch. Find authorised Royal Enfield stores, service
            centres, and Genuine Motorcycle Accessories distributors near you
          </p>
        </motion.div>

        {/* Right content */}
        <motion.div
          className="right"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <label>Enter your location</label>
          <div className="search-box">
            <input type="text" placeholder="Enter location" />
            <span className="icon">
              <LocateFixed />
            </span>
          </div>

          <p className="search-for">Search for:</p>

          <div className="buttons">
            <button>Store</button>
            <button>Service centre</button>
            <button>Genuine parts distributor</button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LocateUs;
