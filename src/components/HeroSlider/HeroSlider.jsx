import React, { useState } from 'react'
import "./HeroSlider.css"
import { ChevronLeft, ChevronRight } from 'lucide-react'

const HeroSlider = () => {
  const [current, setCurrent] = useState(0)

  const slides = [
    {
      img: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/55635/right-side-view3.jpeg?wm=2&q=100",
      title: "METEOR 350",
      subtitle: "SUNDOWNER SPECIAL EDITION"
    },
    {
      img: "https://media.zigcdn.com/media/model/2025/Jun/right-side-view-1021882259_930x620.jpg",
      title: "BULLET 650",
      subtitle: "ICONIC CRUISER"
    },
    {
      img: "https://www.team-bhp.com/forum/attachments/motorbikes/2551269d1703863897-royal-enfield-himalayan-450-review-20231229_180818_1_1600.jpg",
      title: "HIMALAYAN 450",
      subtitle: "ADVENTURE TOURER"
    },
    {
      img: "https://cdn.bikedekho.com/processedimages/royal-enfield/scram-450/source/scram-4506696e270f09be.jpg",
      title: "GUERRILLA 450",
      subtitle: "MODERN ROADSTER"
    },
    {
      img: "https://c.ndtvimg.com/2025-03/giirni9o_royal-enfield-classic-650-twin_625x300_20_March_25.jpg?im=FitAndFill,algorithm=dnn,width=1200,height=800",
      title: "CLASSIC 650",
      subtitle: "TIMELESS DESIGN"
    }
  ]

  const nextSlide = () => {
    setCurrent((prev) => (prev+1) % slides.length)
  }

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev-1))
  }

  return (
    <div className='hero-slider'>
      <div className='slides'>
        {slides.map((slide, index) => (
          <img 
          src={slide.img}
          key={index}
          className={`slide ${index === current ? "active" : ""}`} 
          alt="" />
        ))}
      </div>
      <div className='hero-content'>
        <h1>{slides[current].title}</h1>
        <p>{slides[current].subtitle}</p>
        <button>EXPLORE</button>
      </div>
  
      <div className="nav prev" onClick={prevSlide}><ChevronLeft /></div>
      <div className="nav next" onClick={nextSlide}><ChevronRight /></div>

      <div className='hero-indicator'>
        {slides.map((_, index) => (
          <span
            key={index}
            className={`bar ${index === current ? "active" : ""}`}
          />
        ))}
      </div>
      <div className='scroll-hint'>
        <span className='mouse'></span>
        <p>Scroll to explore</p>
      </div>
    </div>
  )
}

export default HeroSlider
