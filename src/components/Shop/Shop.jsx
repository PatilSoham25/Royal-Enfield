import React from "react";
import "./Shop.css";
import { motion } from "framer-motion";

const Shop = () => {
  const cards = [
    {
      title: "Apparel",
      desc: "Ride out. Stand out. Apparel inspired by your ride.",
      btn: "SHOP NOW",
      img: "https://rukminim2.flixcart.com/image/480/640/xif0q/helmet/c/o/c/optimus-motocross-helmet-with-sunpeak-isi-dot-and-ece-certified-original-imagw3mcjzfvb4wn.jpeg?q=90"
    },
    {
      title: "Accessories",
      desc: "Calibrate your motorcycle as per your riding needs.",
      btn: "ACCESSORIES NOW",
      img: "https://5.imimg.com/data5/SELLER/Default/2024/2/391539464/BV/NQ/HW/26970475/royal-enfield-spare-parts.jpeg"
    },
    {
      title: "Ride Sure",
      desc: "Ride more. Worry less. Explore customisable plans.",
      btn: "EXPLORE",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGUQm5jXcbMeyyhlTn5SFEDpeodMOn4hfGXg&s"
    }
  ];

  // Card variants
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3, type: "spring", stiffness: 120, damping: 20 }
    })
  };

  // Content inside each card (staggered)
  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="explore">
      <h1>Shop</h1>
      <div className="cards-container">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            className="explore-card"
            style={{ backgroundImage: `url(${card.img})` }}
            custom={index}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            whileHover={{ scale: 1.05 }}
          >
            <div className="overlay" />
            <motion.div
              className="content"
              initial="hidden"
              animate="visible"
              variants={contentVariants}
            >
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <button>{card.btn}</button>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Shop;
