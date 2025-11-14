import React from 'react'
import './footer.css'
import { Link } from 'react-router-dom'
import USA from '../../assets/images/USA Flag.jpg'
import UK from '../../assets/images/UK Flag.jpg'
import Canada from '../../assets/images/Canada Flag.jpg'

const Footer = () => {
    return (
        <>
            <div className="footer">
                <div className="footer-content">
                    <div className="footer-aside">
                        <h3>COMPANY</h3>
                        <ul>
                            <li><Link to="/home">About Us</Link></li>
                            <li><Link to="/home">Why Choose Us</Link></li>
                            <li><Link to="/home">Team</Link></li>
                            <li><Link to="/home">Pricing & Plan</Link></li>
                            <li><Link to="/home">Contacts</Link></li>
                            <li><Link to="/home">Investor</Link></li>
                        </ul>
                    </div>
                    <div className="footer-aside">
                        <h3>SERVICES</h3>
                        <ul>
                            <li><Link to="/home">Web Design & Development</Link></li>
                            <li><Link to="/home">Why Choose Us</Link></li>
                            <li><Link to="/home">Specialized SEO Services</Link></li>
                            <li><Link to="/home">Specialized Social Services</Link></li>
                            <li><Link to="/home">Specialized Graphics Services</Link></li>
                            <li><Link to="/home">Investor</Link></li>
                        </ul>
                    </div>
                    <div className="footer-aside">
                        <h3>RESOURCES</h3>
                        <ul>
                            <li><Link to="/home">Portfolio</Link></li>
                            <li><Link to="/home">Terms of Services</Link></li>
                            <li><Link to="/home">Help & FAQ</Link></li>
                            <li><Link to="/home">Contact Us</Link></li>
                            <li><Link to="/home">Site map</Link></li>
                            <li><Link to="/home"><h4>Follow Us</h4></Link></li>
                            <div className="logo">
                                <Link to="https://www.facebook.com/thedigitalimpacts">
                                    <i className="fa-brands fa-facebook-f"></i>
                                </Link>
                                <Link to="https://www.instagram.com/the_digital_impacts_/?hl=en">
                                    <i className="fa-brands fa-instagram"></i>
                                </Link>
                                <Link to="https://www.linkedin.com/company/the-digital-impacts/">
                                    <i className="fa-brands fa-linkedin-in"></i>
                                </Link>
                                <Link to="https://x.com/The_Digital_Imp">
                                    <i className="fa-brands fa-twitter"></i>
                                </Link>
                            </div>
                        </ul>
                    </div>
                </div>
                <div className="footer-middle">
                    <div className="footer-middle-item">
                        <div className="image">
                            <img src={USA} alt="USA" />
                        </div>
                        <div className="footer-text">
                            <h3>USA:</h3>
                            <div className="text">
                                <p>1st Avenue, SW, Hickory,NC, USA</p>
                                <p>Email: info@thedigitalimpacts.com</p>
                            </div>
                        </div>
                    </div>
                    <div className="footer-middle-item">
                        <div className="image">
                            <img src={UK} alt="UK" />
                        </div>
                        <div className="footer-text">
                            <h3>UK:</h3>
                            <div className="text">
                                <p>Oldham Greater Manchester, United Kingdom</p>
                                <p>Email: info@thedigitalimpacts.com</p>
                            </div>
                        </div>
                    </div>
                    <div className="footer-middle-item">
                        <div className="image">
                            <img src={Canada} alt="Canada" />
                        </div>
                        <div className="footer-text">
                            <h3>CANADA:</h3>
                            <div className="text">
                                <p>92 Avenue, Surrey, BC, Canada</p>
                                <p>Email: info@thedigitalimpacts.com</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="lines"><hr /></div>
                <div className="footer-bottom">
                    <p> copyright © 2023 The Digital Impacts. All rights reserved.</p>
                </div>
            </div>
        </>
    )
}

export default Footer