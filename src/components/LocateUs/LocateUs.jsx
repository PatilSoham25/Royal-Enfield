import React from 'react'
import "./LocateUs.css"
import { LocateFixed } from 'lucide-react'


const LocateUs = () => {
  return (
    <div className='locate-us'>
      <div className="overlay"></div>

      <div className="locate-content">
        {/* Left content */}
        <div className="left">
          <h2>Locate Us</h2>
          <p>
            Ride without a hitch. Find authorised Royal Enfield stores, service centres, and Genuine Motorcycle Accessories distributors near you
          </p>
        </div>

        {/* Right content */}
        <div className="right">
          <label>Enter your location</label>
          <div className="search-box">
            <input type="text" placeholder="Enter location" />
            <span className="icon"><LocateFixed /></span>
          </div>

          <p className="search-for">Search for:</p>

          <div className="buttons">
            <button>Store</button>
            <button>Service centre</button>
            <button>Genuine parts distributor</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LocateUs
