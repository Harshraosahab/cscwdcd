import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  const handleScrollToJobs = () => {
    const jobSection = document.getElementById("job-section");
    if (jobSection) {
      jobSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLearnMore = () => {
    window.location.href = "/about"; // or another route
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>
          Get the Latest Government Job <br /> Updates Instantly
        </h1>
        <p>
          Stay ahead with verified alerts for SSC, UPSC, Railways, Banking, and more.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary" onClick={handleScrollToJobs}>
            View Latest Jobs
          </button>
          <button className="btn-outline" onClick={handleLearnMore}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
