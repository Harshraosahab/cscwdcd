import React from "react";
import "./WhyChooseUs.css";

const WhyChooseUs = () => {
  const reasons = [
    {
      title: "Verified Job Alerts",
      desc: "All updates are cross-checked with official notifications before posting.",
      icon: "✅",
    },
    {
      title: "Daily Updates",
      desc: "We add new jobs, admit cards, and results every single day.",
      icon: "📅",
    },
    {
      title: "Easy Navigation",
      desc: "Find the latest government jobs, results, and syllabus in one click.",
      icon: "⚡",
    },
  ];

  return (
    <section className="why-section">
      <h2 className="why-title">Why Choose Us?</h2>
      <div className="why-grid">
        {reasons.map((reason, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">{reason.icon}</div>
            <h3>{reason.title}</h3>
            <p>{reason.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
