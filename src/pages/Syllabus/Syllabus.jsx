import React, { useEffect, useState } from "react";
import "./Syllabus.css";
import syllabusData from "../../data/syllabusData"; // ✅ use external data file

const Syllabus = () => {
  // ✅ A/B testing setup
  const [variant, setVariant] = useState("A");

  useEffect(() => {
    const savedVariant = localStorage.getItem("syllabus_ab_variant");
    if (savedVariant) {
      setVariant(savedVariant);
    } else {
      const randomVariant = Math.random() < 0.5 ? "A" : "B";
      setVariant(randomVariant);
      localStorage.setItem("syllabus_ab_variant", randomVariant);
    }
  }, []);

  return (
    <section className="syllabus-section">
      {/* ✅ Variant-based heading */}
      <h2 className="syllabus-heading">
        {variant === "A" ? "Exam Syllabus" : "Latest Exam Syllabus & PDFs"}
      </h2>

      <div className="syllabus-grid">
        {syllabusData.map((item, index) => (
          <div
            className={`syllabus-card ${
              variant === "B" ? "highlight-variant" : ""
            }`}
            key={index}
          >
            <h3 className="syllabus-title">{item.exam}</h3>
            <p className="syllabus-subjects">📘 {item.subjects}</p>
            <a
              href={item.pdfLink}
              className="view-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              {variant === "A" ? "Download Syllabus" : "View & Download PDF"}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Syllabus;
