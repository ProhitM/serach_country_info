import React from 'react'
import { useTransition } from 'react'
import { getCountryData } from '../api/postApi'
import { useEffect } from 'react'
import { useState } from 'react'
import Loader from '../components/UI/Loader'
import CountryCard from '../components/layout/CountryCard'
import SearchFilter from '../components/UI/SearchFilter'

export const Country = () => {
  const [isPending, startTransition] = useTransition()
  const [countries, setCountries] = useState([])

  
   const [search, setSearch] = useState('');
   const [filter, setFilter] = useState("all")

  useEffect(() => {
    startTransition(async ()=>{
      const res = await getCountryData();
      setCountries(res.data)
      console.log(res)
    })
  }, [])
  
  // if(isPending) return <h1>Loading...</h1>
   if(isPending) return <Loader />
   console.log(search, filter)

   const searchCountry = (country) =>{
   if(search){
    return country.name.common.toLowerCase().includes(search.toLowerCase());
   }
    return country;
   }

   const filterRegion = (country) => {
    if( filter==="all") return country;
    return country.region === filter;
   }

  //  here is the main logic for search data 
  const filterCountries = countries.filter((country)=> searchCountry(country) && filterRegion(country))

  return (
    <section className="country_section">

    <SearchFilter 
    search={search} 
    setSearch={setSearch} 
    filter={filter} 
    setFilter={setFilter}
    countries={countries} 
    setCountries={setCountries}
    />

    <ul className='grid grid-four-cols'>
    {
      filterCountries.map((curCountry, index)=>{
        return <CountryCard country={curCountry} key={index}/>
      })
    }
    </ul>
    </section>
  )
}


