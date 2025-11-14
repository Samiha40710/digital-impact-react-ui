import React from 'react'
import './Portfolio.css'
import { Link } from 'react-router-dom'
import portfolioicon from '../../assets/images/portfolio-icon.png'
import revive from '../../assets/images/Revive.jpg'
import Voeux from '../../assets/images/Voeux.jpg'
import kingz from '../../assets/images/The Kingz.jpg'
import unifresh from '../../assets/images/Unifresh.jpg'

const Portfolio = () => {
    return (
        <>
            <div className='portfolio-section'>
                <h1>Projects We've Deliverd</h1>
                <div className='portfolio-text'>
                    <p>Over the past 10 years, we have designed and built a wide range of high-quality products from scratch. Our team has finished various web and mobile apps related to various spheres including e-learning, healthcare, e-commerce, advertising, augmented reality, action sports, finance and sharing economy.</p>
                </div>
            </div>
            <div className='portfolio-container'>
                <div className='portfolio'>
                    <div className='portfolio-img-text'>
                        <p>INDUSTRY</p>
                        <h1>revive</h1>
                        <p>Revive Beauty Salon & Institute</p>
                        <div className='portfolio-img-icon'>
                            <img src={portfolioicon} alt="portfolioicon" />
                            <p>web development</p>
                        </div>
                        <div className='portfolio-img-icon'>
                            <img src={portfolioicon} alt="portfolioicon" />
                            <p>quality assurance</p>
                        </div>
                        <div className='portfolio-icon'>
                            <i className="fa-brands fa-react"></i>
                            <i className="fa-brands fa-aws"></i>
                        </div>
                    </div>
                    <div className='portfolio-img'>
                        <Link to="https://www.revivesalon.pk/*">
                            <img src={revive} alt="revive" />
                        </Link>
                    </div>
                </div>
                <div className='portfolio'>
                    <div className='portfolio-img'>
                        <Link to="https://voeuxcosmetics.com/">
                            <img src={Voeux} alt="Voeux" />
                        </Link>
                    </div>
                    <div className='portfolio-img-text'>
                        <p>INDUSTRY</p>
                        <h1>Voeux</h1>
                        <p>Natural Skin Care</p>
                        <div className='portfolio-img-icon'>
                            <img src={portfolioicon} alt="portfolioicon" />
                            <p>web development</p>
                        </div>
                        <div className='portfolio-img-icon'>
                            <img src={portfolioicon} alt="portfolioicon" />
                            <p>quality assurance</p>
                        </div>
                        <div className='portfolio-icon'>
                            <i className="fa-brands fa-wordpress"></i>
                            <i className="fa-brands fa-aws"></i>
                        </div>
                    </div>
                </div>
                <div className='portfolio'>
                    <div className='portfolio-img-text'>
                        <p>INDUSTRY</p>
                        <h1>kingz</h1>
                        <p>Ecommerce Website</p>
                        <div className='portfolio-img-icon'>
                            <img src={portfolioicon} alt="portfolioicon" />
                            <p>web development</p>
                        </div>
                        <div className='portfolio-img-icon'>
                            <img src={portfolioicon} alt="portfolioicon" />
                            <p>quality assurance</p>
                        </div>
                        <div className='portfolio-icon'>
                            <i className="fa-brands fa-wordpress"></i>
                            <i className="fa-brands fa-aws"></i>
                        </div>
                    </div>
                    <div className='portfolio-img'>
                        <Link to="https://kingz.com/">
                            <img src={kingz} alt="kingz" />
                        </Link>
                    </div>
                </div>
                <div className='portfolio'>
                    <div className='portfolio-img'>
                        <Link to="https://unifresh.com.au/">
                            <img src={unifresh} alt="unifresh" />
                        </Link>
                    </div>
                    <div className='portfolio-img-text'>
                        <p>INDUSTRY</p>
                        <h1>unifresh</h1>
                        <p>Fruit and Vegetable Retail Store</p>
                        <div className='portfolio-img-icon'>
                            <img src={portfolioicon} alt="portfolioicon" />
                            <p>web development</p>
                        </div>
                        <div className='portfolio-img-icon'>
                            <img src={portfolioicon} alt="portfolioicon" />
                            <p>quality assurance</p>
                        </div>
                        <div className='portfolio-icon'>
                            <i className="fa-brands fa-react"></i>
                            <i className="fa-brands fa-aws"></i>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Portfolio