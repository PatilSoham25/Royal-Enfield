import React from 'react'
import Navbar from './components/Navbar/Navbar'
import HeroSlider from './components/HeroSlider/HeroSlider'
import Headlights from './components/Headlights/Headlights'
import LocateUs from './components/LocateUs/LocateUs'
import Shop from './components/Shop/Shop'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <HeroSlider />
      <Headlights />
      <LocateUs />
      <Shop />
      <Footer />
    </div>
  )
}

export default App
