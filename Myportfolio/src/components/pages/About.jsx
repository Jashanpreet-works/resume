import React from "react";
import "./About.css";
import image from "../../assets/image.jpg";
import images from "../../assets/images.png";

const About = () => {
  return (
    <div id="about" className="about">
      <div className="about-title">
        <h1>About me</h1>
        <img src={images} alt="" />
      </div>
      <div className="about-section">
        <div className="about-left">
          <img src={image} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              Hi! I’m <strong>Jashanpreet Kaur</strong>, a passionate and
              dedicated <strong>MERN Stack Developer</strong>
              based in <strong>Mohali, Punjab</strong>. I recently started my
              journey in web development and love creating interactive,
              responsive, and visually appealing web applications using
              <strong>MongoDB, Express.js, React.js, and Node.js</strong>.
            </p>
            <p>
              As a <strong>fresher</strong>, I’m eager to apply my skills to
              real-world projects, learn from experienced developers, and
              contribute to meaningful applications that make a difference. I
              enjoy problem-solving, exploring new technologies, and
              continuously improving my coding skills.
            </p>
            <p>
              My goal is to grow as a full-stack developer by working on diverse
              projects, collaborating in innovative teams, and delivering
              high-quality digital experiences.
            </p>
          </div>
          <div className="about-skills">
            <div className="about-skill">
              {" "}
              <p>HTML & CSS</p> <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              {" "}
              <p>REACT JS</p> <hr style={{ width: "70%" }} />
            </div>
            <div className="about-skill">
              {" "}
              <p>JAVASCRIPT</p> <hr style={{ width: "60%" }} />
            </div>
            <div className="about-skill">
              <p>NODE JS</p>
              <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              <p>MONGO DB</p>
              <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              <p>SQL</p>
              <hr style={{ width: "50%" }} />
            </div>
          </div>
        </div>
      </div>
   <div className="about-achievements">
  <div className="about-achievement">
    <h1>5+</h1>
    <p>Projects Completed</p>
  </div>
  <hr />
  <div className="about-achievement">
    <h1>6+</h1>
    <p>Months of Learning Experience</p>
  </div>
  <hr />
  <div className="about-achievement">
    <h1>3+</h1>
    <p>Technical Certifications</p>
  </div>
</div>

    </div>
  );
};

export default About;
