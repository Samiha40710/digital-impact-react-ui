import React from 'react'
import './Navbar.css'
import logo from '../../assets/images/logo.png'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
        <div className='navbar'>
            <img src={logo} alt="logo" />
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/about-us">About Us</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
            </ul>
            <Link to="/Contact"><button>Contact Us</button></Link>
        </div>
    </>
  )
}

export default Navbar