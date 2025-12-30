import React from 'react'
import "./Footer.css"

const Footer = () => {
  return (
    <div className='footerbig'>
      <div className="footertop">
        <h3>Current Region / Language</h3>
        <br />
        <span className='any'>
          <i class="fa-light fa-globe fa-2x" style={{ background: "gray", borderRadius: "50%" }}></i>
          <p className='footerp'> International / English</p>
          <a className='a' href="#">Change</a>
        </span>
        <br /><br /><br /><br />
        <div className="footerdiv">
          <span>
            <h3>Locations & Contacts</h3>
            <br />
            <p className='footerp'>Do you have any questions?</p>
            <br />
            <button className='get'>Get in touch</button>
          </span>
          <span>
            <h3>Social Media</h3>
            <br />
            <p className='footerp'>Get in touch with us via social media.</p>
            <br />
            <span className='is'>
              <button className='fa-brandss'><i class="fa-brands fa-facebook-f fa-2x"></i></button>
              <button className='fa-brandss'><i class="fa-brands fa-instagram fa-2x"></i></button>
              <button className='fa-brandss'><i class="fa-brands fa-pinterest-p fa-2x"></i></button>
              <button className='fa-brandss'><i class="fa-brands fa-youtube fa-2x"></i></button>
              <button className='fa-brandss'><i class="fa-brands fa-x-twitter fa-2x"></i></button>
              <button className='fa-brandss'><i class="fa-brands fa-linkedin-in fa-2x"></i></button>
            </span>
          </span>
        </div>
        <br /><br />
        <span className='ftexts'>
          <span>
            <h2>Company</h2>
            <br />
            <p className='footerp'>Investor Relations</p>
            <p className='footerp'>Compliance</p>
          </span>
          <span>
            <p className='footerp'>Career</p>
            <p className='footerp'>Newsroom & Press</p>
          </span>
          <span>
            <p className='footerp'>Global Partnership Council</p>
            <p className='footerp'>Information Security </p>
          </span>
        </span>
        <br /><br /><br /><br /><br />
        <div className="fhr"></div>
        <br /><br />
        <p className='anyany'>© 2025 Dr. Ing. h.c. F. Porsche AG.
          Legal Notice.

          Privacy Policy.

          Cookie Policy.

          Consumption/Emissions.

          Open Source Software Notice.

          Whistleblower System.

          Accessibility.</p>
        <br />
        <p className='anyanyy'>* If the values are given as ranges, these do not relate to a single, individual vehicle and do not constitute part of the offer. They are intended solely as a means of comparing different vehicle models and refer to the product portfolio that is available on the German market. Extra features and accessories (attachments, tyre formats etc.) can change relevant vehicle parameters such as weight, rolling resistance and aerodynamics and, in addition to weather and traffic conditions, as well as individual handling, can affect the fuel consumption, energy consumption, CO₂ emissions, range and.</p>
        <br />
        <p className='anyany'>** Important information about the all-electric Porsche models can be found here.</p>
        <br /><br />
        <p className='fp'>porsche</p>
      </div>
    </div>
  )
}

export default Footer