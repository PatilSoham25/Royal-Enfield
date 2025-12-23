import React from 'react';
import './Shop.css'; // Make sure this file contains the CSS above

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

  return (
    <section className="explore">
    <h1>Shop</h1>
      {cards.map((card, index) => (
        <div
          key={index}
          className="explore-card"
          style={{ backgroundImage: `url(${card.img})` }}
        >
          <div className="overlay" />
          <div className="content">
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
            <button>{card.btn}</button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Shop;
