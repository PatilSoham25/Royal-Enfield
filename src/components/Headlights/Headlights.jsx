import React, { useState } from 'react'
import "./Headlights.css"
import { ChevronLeft, ChevronRight } from "lucide-react";

const Headlights = () => {

    const [current, setCurrent] = useState(0)

    const cards = [
        {
            img: "https://i.ytimg.com/vi/TXJ1-_d18UQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAZjLJ1qt4jZ9xYJXuDyB2M4PBYQQ",
            title: "The Great Himalayan Exploration",
            desc: "A journey to protect the living heritage of Himalayan communities."
        },
        {
            img: "https://www.royalenfield.com/content/dam/royal-enfield/india/rides/marquee-rides/himalayan-odessey-2025/key-places/desktop/sarchu.jpg",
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
            desc: "Customize your motor cycle by your way."
        }
    ]

    const next = () => {
        setCurrent((prev) => (prev + 1) % cards.length)
    }

    const prev = () => {
        setCurrent((prev) => prev === 0 ? cards.length - 1 : prev-1)
    }
  return (
    <div className='headlights'>

        <h2>In the headlights</h2>

        <div className="carousel">
            <button className="nav-btn left" onClick={prev}>
            <ChevronLeft />
            </button>

            <div className="cards">
            {cards.map((card, index) => {
                let position = "next";
                if (index === current) position = "active";
                if (
                index === (current - 1 + cards.length) % cards.length
                )
                position = "prev";

                return (
                <div
                    key={index}
                    className={`card ${position}`}
                >
                    <img src={card.img} alt="" />
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                    <button className="know-more">KNOW MORE</button>
                </div>
                );
            })}
            </div>

            <button className="nav-btn right" onClick={next}>
            <ChevronRight />
            </button>
        </div>
        </div>
  )
}

export default Headlights
