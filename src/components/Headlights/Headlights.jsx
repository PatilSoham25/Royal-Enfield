import React, { useState } from "react";
import "./Headlights.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const Headlights = () => {
  const [current, setCurrent] = useState(0);

  const cards = [
    {
      img: "https://i.ytimg.com/vi/TXJ1-_d18UQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAZjLJ1qt4jZ9xYJXuDyB2M4PBYQQ",
      title: "The Great Himalayan Exploration",
      desc: "A journey to protect the living heritage of Himalayan communities."
    },
    {
      img: "https://img.indianautosblog.com/2021/02/11/2021-royal-enfield-himalayan-featured-image-9afc.jpg",
      title: "Himalayan Odyssey",
      desc: "Journeying across the Himalayas."
    },
    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLgesRQBjVW49AxWRa-a9wixWSDm2SWBH2Xg&s",
      title: "Motoverse",
      desc: "Exploring untouched roads."
    },
    {
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/TribeTV_Logo_Final_new.png/1200px-TribeTV_Logo_Final_new.png",
      title: "Introducing TribeTV",
      desc: "Unfiltered stories. Independent creators. Pure Motorcycling. Your tribe's new home."
    },
    {
      img: "https://images.hindustantimes.com/auto/img/2024/08/14/1600x900/Royal_Enfield_Factory_Custom_4_1723637875333_1723637879279.jpg",
      title: "Factory Custom",
      desc: "Customize your motorcycle your way."
    }
  ];

  const next = () => setCurrent((prev) => (prev + 1) % cards.length);
  const prev = () => setCurrent((prev) => (prev === 0 ? cards.length - 1 : prev - 1));

  return (
    <div className="headlights">
      <h2>In the headlights</h2>
      <div className="carousel">
        <button className="nav-btn left" onClick={prev}>
          <ChevronLeft />
        </button>

        <div className="cards">
          {cards.map((card, index) => {
            const total = cards.length;
            const offsetIndex = ((index - current + total) % total); // relative position

            // Determine dynamic offset and rotation
            let xOffset = 0;
            let scale = 0.85;
            let opacity = 0.4;
            let rotateY = 0;
            let zIndex = 1;

            switch (offsetIndex) {
              case 0: // active card
                scale = 1;
                opacity = 1;
                xOffset = 0;
                zIndex = 3;
                rotateY = 0;
                break;
              case 1: // next
                xOffset = 0.6 * window.innerWidth * 0.3; // 30% of screen width
                rotateY = -20;
                break;
              case 2: // next+1
                xOffset = 0.6 * window.innerWidth * 0.6;
                scale = 0.7;
                opacity = 0.2;
                rotateY = -25;
                break;
              case total - 1: // prev
                xOffset = -0.6 * window.innerWidth * 0.3;
                rotateY = 20;
                break;
              case total - 2: // prev-1
                xOffset = -0.6 * window.innerWidth * 0.6;
                scale = 0.7;
                opacity = 0.2;
                rotateY = 25;
                break;
              default:
                xOffset = 0;
                scale = 0.6;
                opacity = 0;
                rotateY = 0;
            }

            return (
              <motion.div
                key={index}
                className={`card`}
                style={{ zIndex }}
                initial={{ x: xOffset, scale, opacity, rotateY }}
                animate={{ x: xOffset, scale, opacity, rotateY }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <img src={card.img} alt={card.title} />
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <button className="know-more">KNOW MORE</button>
              </motion.div>
            );
          })}
        </div>

        <button className="nav-btn right" onClick={next}>
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Headlights;
