import React from "react";
import "./Project.css";
import { mywork_data } from "../../assets/mywork_data";

const Project = () => {
  return (
    <div id="project" className="Project">
      <div className="project-title">
        <h1>My Latest work</h1>
      </div>
      <div className="mywork">
          {mywork_data.map((work, index) => {
            return <img key={index} src={work.w_img} alt="" />;
          })}
        </div>
        <div className="mywork-showmore">
          <p>Show More</p>
          {/* <img src={} alt="" /> */}
          <i class="fa-solid fa-arrow-right"></i>
        </div>
      </div>
  );
};

export default Project;
