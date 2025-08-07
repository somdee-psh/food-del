import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo
            voluptatibus blanditiis consectetur eligendi ab non, et deleniti
            dolorum est unde.
          </p>
          <div className="footer-social-icons">
            <div className="footer-social-icons">
              <img src={assets.facebook_icon} alt="" />
              <img src={assets.twitter_icon} alt="" />
              <img src={assets.linkedin_icon} alt="" />
            </div>
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+85620 9144 2874</li>
            <li>somdeephonesomheuang@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-coppyright">
        Coppy right 2025 - All Right Reserved.
      </p>
    </div>
  );
};

export default Footer;
