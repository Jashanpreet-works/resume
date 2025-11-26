import React, { useState } from "react";
import "./Footer.css";
import logo from "../../assets/logo.png";

const Footer = () => {
   const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <img src={logo} alt="" />
         <p>
            Thank you for visiting my portfolio! I’m passionate about creating
            modern, user-friendly web applications using the MERN stack.Kindly give your review by hitting one of the given buttons
          </p>
        </div>
        <div className="footer-top-right">
   <div className="footer-reaction-buttons">
            <button className="like-btn" onClick={() => setLikes(likes + 1)}>
              👍 Good ({likes})
            </button>
            <button
              className="dislike-btn"
              onClick={() => setDislikes(dislikes + 1)}
            >
              👎 Improve ({dislikes})
            </button>
          </div>
        </div>
            </div>
        <hr />
        <div className="footer-bottom">
          <p className="footer-bottom-left">
            © 2025 Jashanpreet kaur. All rights reserved.
          </p>
          <div className="footer-bottom-right">
            <p>Terms of Services</p>
            <p>Privacy Policy</p>
            <p>Connect with me</p>
          </div>
        </div>
      </div>

  );
};

export default Footer;
