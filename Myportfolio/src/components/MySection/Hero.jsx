import React from 'react'
import './Hero.css'
import image from '../../assets/image.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
// import my from '../../assets/my.jpg'

const Hero = () => {
  return (
    <div id='home' className='Hero'>
        <img src={image} alt="" />
        <h2><span>I'm Jashanpreet Kaur,</span> MERN stack Developer based in Mohali(Punjab) </h2>
      <p> As a fresher, I’m eager to apply my knowledge of MongoDB, Express.js, React, and Node.js to build
  efficient, user-friendly web applications. I enjoy learning new technologies, solving real-world
  problems, and continuously improving my skills to grow as a full-stack developer.</p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className="anchor-link" offset={50} href="#contact">Connect with me</AnchorLink></div>
        <div className="hero-resume">My Resume</div>
      </div>
    </div>
  )
}

export default Hero
