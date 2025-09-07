import React from 'react'
import axios from 'axios'

const api = axios.create({
    baseURL:"https://restcountries.com/v3.1"
});

// http get method 
export const getCountryData = () =>{
    return api.get("/all?fields=name,population,region,capital,flag")
};

// http get method for the indivisuals country name  
export const getCountryIndData = (name) =>{
    return api.get(`/name/${name}?fullText=true&all?fields=name,population,region,subregion,capital,tld,cureencies,languages,borders,flag`);
};