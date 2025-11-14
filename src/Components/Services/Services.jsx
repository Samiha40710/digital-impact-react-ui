import React from 'react'
import './Services.css'
import digitalmarketing from '../../assets/images/digital-marketing-icon.png'
import webdevelopment from '../../assets/images/web-development-icon.png'
import graphicdesign from '../../assets/images/graphic-design-icon.png'
import contentwriter from '../../assets/images/content-writer-icon.png'
import seo from '../../assets/images/seo-icon.png'
import estate from '../../assets/images/Estate.jpg'
import education from '../../assets/images/Education.jpg'
import commerce from '../../assets/images/Commerce.jpg'
import hospitality from '../../assets/images/Hospitality.jpg'
import healthcare from '../../assets/images/Health-Care.jpg'
import fintech from '../../assets/images/Fintech.jpg'

const Services = () => {
  return (
    <>
      <div className='services-section'>
        <h2>
          We <span>Provide</span> The Best <br /> Services With <span>Our <br /> Developers</span>
        </h2>
        <div className='services-cards'>
          <div className='card'>
            <h3>Digital Marketing</h3>
            <img src={digitalmarketing} alt="digitalmarketing" />
            <p>The <span>Digital Impacts</span> have compiled a list of the best digital marketing companies in the world.</p>
          </div>
          <div className='card'>
            <h3>Web Development</h3>
            <img src={webdevelopment} alt="webdevelopment" />
            <p>Web design services comprise the process of user interface <span>(UI)</span> and user experience <span>(UX)</span> design of any web-based solution.</p>
          </div>
          <div className='card'>
            <h3>Graphic Designing</h3>
            <img src={graphicdesign} alt="graphicdesign" />
            <p>Create visual concepts to communicate ideas that inspire and captivate consumers, creative thinking, an aptitude towards art and design</p>
          </div>
        </div>
        <div className='services-cards'>
          <div className='card'>
            <h3>Content Writter</h3>
            <img src={contentwriter} alt="contentwriter" />
            <p>That <span>content</span> can include blog posts, video or podcast scripts, ebooks or whitepapers, press releases, product category descriptions, landing page or social media</p>
          </div>
          <div className='card'>
            <h3>SEO</h3>
            <img src={seo} alt="seo" />
            <p>Help search engines find, crawl, and index your content efficiently. The website can become easily findable, more relevant and popular towards user search querie.</p>
          </div>
        </div>
        <div className='service-text'>
            <h1>Industries We <br /> <span>Work With</span></h1>
            <p>We work as a technology partner for various industries <br /> Our expertise can be applied to the specific demands <br /> and nuances in your industry</p>
        </div>
        <div className='service-industries'>
            <div className='service-industry-img'>
                <img src={estate} alt="estate" />
                <h4>real estate</h4>
            </div>
            <div className='service-industry-img'>
                <img src={education} alt="education" />
                <h4>education</h4>
            </div>
            <div className='service-industry-img'>
                <img src={commerce} alt="commerce" />
                <h4>commerce</h4>
            </div>
        </div>
        <div className='service-industries'>
            <div className='service-industry-img'>
                <img src={hospitality} alt="hospitality" />
                <h4>hospitality</h4>
            </div>
            <div className='service-industry-img'>
                <img src={healthcare} alt="healthcare" />
                <h4>healthcare</h4>
            </div>
            <div className='service-industry-img'>
                <img src={fintech} alt="fintech" />
                <h4>fintech</h4>
            </div>
        </div>
      </div>
    </>
  )
}

export default Services