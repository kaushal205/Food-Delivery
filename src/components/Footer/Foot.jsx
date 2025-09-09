import React from 'react'
import './Foot.css'
import { assets } from '../../assets/assets'

const Foot = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
              <img src={assets.logo} alt="" />
              <p>Bringing your favorite meals to your doorstep with speed, freshness, and care. Explore top restaurants, discover new flavors, and enjoy a seamless food delivery experience anytime, anywhere. Your hunger ends here—delicious food is just a click away!</p>
              <div className="footer-social-icon">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
              </div>

            </div>
            
            <div className="footer-content-center">
              <h2>COMPANY</h2>
              <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
              </ul>
             
              
                
            </div>
            <div className="footer-content-right">
              <h2>GET IN TOUCH</h2>
              <ul>
                <li>+91-9251076829</li>
                <li>contactsupporttomato@gmail.com</li>
              </ul>

            </div>
        </div>
        <hr />
        <p className="footer-copyright">Copyright 2025 © Tomato.com - All Right Reserved</p>

      
    </div>
  )
}

export default Foot
