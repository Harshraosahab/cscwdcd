import React from "react";
import "./About.css";
import { getABVariant } from "../../utils/abTest";
// ✅ add this line

const About = () => {
  const variant = getABVariant("aboutPageTest"); // ✅ A/B variant assignment

  return (
    <section className="about-section">
      <div className="about-container">
        <h2 className="about-heading">
          {variant === "A"
            ? "About GovtJobsPortal"
            : "About GovtJobsPortal India"} {/* ✅ small variant difference */}
        </h2>

        <p className="about-subtext">
          {variant === "A"
            ? `GovtJobsPortal is your trusted source for the latest government job
          updates, exam notifications, admit cards, and results across India. Our
          mission is to make it simple for candidates to access verified and timely
          information about all major government exams including SSC, UPSC, Banking,
          Railways, Defence, and State-level recruitments.`
            : `Welcome to GovtJobsPortal — a reliable platform providing verified
          updates on all major government exams such as SSC, UPSC, Banking, Defence,
          Railways, and State-level jobs. We ensure you never miss important
          notifications, admit cards, or results.`}
        </p>

        <div className="about-content">
          <div className="about-card">
            <h3>Our Mission</h3>
            <p>
              To provide accurate, fast, and transparent information on government
              job openings so that every candidate can stay ahead in their
              preparation.
            </p>
          </div>

          <div className="about-card">
            <h3>What We Offer</h3>
            <ul>
              <li>Latest job notifications and updates</li>
              <li>Admit cards and exam schedules</li>
              <li>Results and cut-off details</li>
              <li>Syllabus and preparation materials</li>
            </ul>
          </div>

          <div className="about-card">
            <h3>Why Choose Us</h3>
            <p>
              {variant === "A"
                ? "We focus on clarity and reliability. Every post is checked before publication to ensure you get only authentic updates."
                : "Every update on our site is verified and accurate, ensuring that you always stay informed with genuine government job alerts."}
            </p>
          </div>
        </div>

        <p className="about-footer">
          Thank you for trusting <strong>GovtJobsPortal</strong> as your exam
          partner.
        </p>
      </div>
    </section>
  );
};

export default About;
