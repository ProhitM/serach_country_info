import React from 'react'
import countryFacts from '../api/countryData.json'

export const About = () => {
  return (
    <section className='about_section container'>
     <h2 className="container_title">
        Here is the interesting facts 
        <br/>
        we're proud of
     </h2>
      
      <div className="about_card">
      {countryFacts.map((country) =>{
        const {id, countryName, capital, population, interestingFact } = country
        return (
            <div key={id} className="card">
            <div className="container-card bg-white-box">
            <p className="card_title">
                {countryName}
            </p>
            <p>
                <span className='card_description'>Capital: </span>
               {capital}
            </p>
              <p>
                <span className='card_description'>population: </span>
                {population}
            </p>
              <p>
                <span className='card_description'>InterestingFact:  </span>
                {interestingFact}
            </p>
            </div>
        </div>
        )
      })}

      </div>
    </section>
  )
}


