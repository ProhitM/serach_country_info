import React from 'react'
import footerContact from "../../api/footerApi.json"
import { MdPlace } from "react-icons/md";
import { MdLocationPin } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { TbMailPlus } from "react-icons/tb";
import { NavLink } from 'react-router-dom';


const Footers = () => {

    const footerIcon = {
        MdLocationPin:<MdLocationPin/>,
        IoCallSharp:<IoCallSharp/>,
        TbMailPlus:<TbMailPlus/>
    }
  return (
   <footer className='footer_section'>
   <div className="container grid grid-three-cols">

   {
    footerContact.map((curdata, index)=>{
        const {icon, title, details} = curdata;
        return (
           <div key={index} className="footer_contact">
            <div className="icon"> {footerIcon[icon]}</div>
                <div className="footer_contact_text">
                    <p className='footer_title'>{title}</p>
                    <p className='footer_detail'>{details}</p>
                </div>
           </div> 
        )
    })
   }
   </div>

   <div className="copyright_area">
    <div className="container">
        <div className="grid grid-two-cols">
        <div className="copyright_text">
            <p>
               Copyright &copy; 2025, All rights are reserved
               <br/>
               <NavLink>
                rohit/mishra
               </NavLink>
            </p>
        </div>

        <div className="Footer_menu">
            <ul>
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/about">About</NavLink></li>
                <li><NavLink to="/country">Country</NavLink></li>
                <li><NavLink to="/contact">Contact</NavLink></li>
            </ul>
        </div>
        </div>
    </div>
   </div>

   </footer>

  )
}

export default Footers
