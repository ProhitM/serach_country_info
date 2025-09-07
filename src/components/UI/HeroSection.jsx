import React from 'react'
import { FaArrowRight } from "react-icons/fa";

const HeroSection = () => {
  return (
    <div>
      <main className='hero_section main'>
    <div className="container grid grid-two-cols">
    <div className="hero_content">
    <h1 className='heading-xl'>Explore the world , One Country at a time</h1>
    <p className='paragraph'>Discover the history. culture, and beauty of every nation. Sort, search, and filter through countries to find the details you need</p>
    <button className='btn btn-darken btn-inline bg-white=box'>
        start Exploring <FaArrowRight />
    </button>

    </div>
    <div className="hero_image">
    <img src="./images/world.png" alt="" width={500}/>

    </div>

    </div>
  </main>
    </div>
  )
}

export default HeroSection
