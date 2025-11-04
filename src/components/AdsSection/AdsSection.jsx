import React from "react";
import "./AdsSection.css";
import banner from "../../assets/images/ads-banner.jpg";

const AdsSection = () => {
  return (
    <section className="ads-section">
      <div className="ads-container">
        <img src={banner} alt="Advertisement" className="ads-banner" />
        <div className="ads-content">
          <h2>Promote Your Job Openings with Us</h2>
          <p>
            Reach thousands of active job seekers daily. Post your government or private job 
            notifications directly to our audience and get noticed faster.
          </p>
          <button className="ads-btn">Advertise Now</button>
        </div>
      </div>
    </section>
  );
};

export default AdsSection;
