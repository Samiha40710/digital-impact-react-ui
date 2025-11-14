import React from 'react'
import './contact.css'

const Contact = () => {
    return (
        <>
            <div className="contact-container">
                <div className="contact-item">
                    <h2>
                        Feel Free To <span>Contact </span> Us By Submitting <br />
                        <span>Form Or Contact Live Support</span>
                    </h2>
                </div>
                <div className="contact-bottom">
                    <div className="contact-left">
                        <div>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d18998.019029336978!2d-2.204291865234375!3d53.4728854!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487bb142109ded7b%3A0x5e03508eab829313!2sGraham%20The%20Plumbers'%20Merchant%20-%20Manchester!5e0!3m2!1sen!2sus!4v1758872016150!5m2!1sen!2sus"
                                width="600"
                                height="450"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Google Map"
                            ></iframe>
                        </div>
                        <div className="border">
                            <div className="contact-phone">
                                <div className="logo">
                                    <i className="fa-solid fa-square-phone"></i>
                                </div>
                                <div className="number">
                                    <h4>+447424997026</h4>
                                    <h4>+447900190002</h4>
                                </div>
                            </div>
                            <div className="contact-message">
                                <i className="fa-solid fa-envelope"></i>
                                <div className="red"><h3>info@thedigitalimpacts.com</h3></div>
                            </div>
                        </div>
                    </div>
                    <div className="contact-right">
                        <form>
                            <label htmlFor="">Name</label> <br />
                            <input type="text" placeholder="Your Name" required /> <br />
                            <label htmlFor="Surname">Surname</label> <br />
                            <input type="text" placeholder="Your surname" required /> <br />
                            <label htmlFor="">Email</label> <br />
                            <input type="email" name="" id="" placeholder="your email address" required /> <br />
                            <label htmlFor="">Contact</label> <br />
                            <input type="number" name="" id="" placeholder="123-45-678" required /> <br />
                            <button type="submit">Submit</button>
                        </form>
                    </div>
                </div>
            </div>
            <div className="contact-end">
                <div className="contact-end-item">
                    <hr />
                    <h1> Let’s  Work Together</h1>
                    <p>Driving your business forward with strong marketing strategies <br />
                        Get a free consultation to make this happen!</p>
                    <button>Connect</button>
                </div>
            </div>
        </>
    )
}

export default Contact