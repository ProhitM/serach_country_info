import React from 'react'
import { NavLink } from 'react-router-dom';

const CountryCard = ({country}) => {
    const { flag, name, population, region, capital } = country;
  return (
    <li className='country-card card'>
    <div className="container-card bg-white-box">
        <img src={flag.svg} alt={flag.alt}  />
    <div className="countryInfo">
        <p className="card_title">
            {name.common.length > 10 ? name.common.slice(0,10) + "..." : name.common}
        </p>
         <p>
                <span className='card_description'>Capital: </span>
               {capital}
            </p>
             <p>
                <span className='card_description'>region: </span>
               {region}
            </p>
             <p>
                <span className='card_description'>population: </span>
               {population}
            </p>
           
           <NavLink to={`/country/${name.common}`}>
            <button>Read More</button>
           </NavLink>
    </div>
    </div>
    </li> 
 )
};

export default CountryCard
