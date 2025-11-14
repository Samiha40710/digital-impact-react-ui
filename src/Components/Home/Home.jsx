import React from 'react'
import './Home.css'
import homeimg from '../../assets/images/Home-image.jpg'
import Services from '../Services/Services'
import AboutUs from '../About Us/AboutUs'
import Portfolio from '../Portfolio/Portfolio'
import Contact from '../Contact/Contact'

const Home = () => {
  return (
    <>
      <div className='home-section'>
        <div className='home-img'>
          <img src={homeimg} alt="homeimg" />
        </div>
        <div className='home-text'>
          <h1>We are full Services <br /> <span>Digital Marketing Agency</span></h1>
          <h2>Welcome to the Digital Impacts</h2>
          <div className='line'></div>
          <span>We partner with our clients with a team of professionals, we are able to provide <br /> the best on our side. We strive to be leaders in digital marketing services worldwide <br /> by revolutionizing the industry and setting new standards of professionalism and success.</span> <br />
          <button>Message Us Now</button>
        </div>
      </div>
      <Services />
      <AboutUs />
      <Portfolio />
      <Contact />
    </>
  )
}

export default Home