import { NavLink, useParams } from "react-router-dom";
import { useTransition } from "react";
import { useState } from "react";
import { useEffect } from "react";
import Loader from "../UI/Loader";
import { getCountryIndData } from "../../api/postApi";

export const CountryDetail = () =>{
    const params = useParams();
    console.log(params)

    const [isPending, startTransition] = useTransition()
      const [country, setCountry] = useState()
    
      useEffect(() => {
        startTransition(async ()=>{
          const res = await getCountryIndData(params.id);
          console.log(res)
          if (res.status === 200){
              setCountry(res.data[0])
          }
        })
      }, [])

  
       if(isPending) return <Loader />
    return(
        <section className="card country-details-card container">
        <div className="container-card bg-white-box">
        {country && (
        <div className="country grid grid-two-cols">
        <img 
        src={country.flag.svg}
         alt={country.flag} />
        <div className="country-content">
            <p className="card_title">
                {country.name.official}
            </p>

            <div className="infoContainer">
                <p>
                <span className='card_description'>Native Names: </span>
               {Object.keys(country.name.nativeName).map((key)=> country.name.nativeName[key].common).join(", ")}
            </p>
             <p>
                <span className='card_description'>population: </span>
               {country.population}
            </p>

             <p>
                <span className='card_description'>region: </span>
               {country.region}
            </p>

             <p>
                <span className='card_description'>Sub region: </span>
               {country.subregion}
            </p>
               <p>
                <span className='card_description'>Capital: </span>
               {country.capital}
            </p>
            </div>
        </div>

        </div>
)}

<div className="country-card-backbtn">
    <NavLink to="/country" className="backBtn">
        Go Back
    </NavLink>
</div>
        </div>
        
        </section>

    )
}