import React, { useEffect, useState } from "react";
import "./Results.css";
import resultsData from "../../data/resultsData"; // ✅ external data import

const Results = () => {
  // ✅ Simple A/B test setup
  const [variant, setVariant] = useState("A");

  useEffect(() => {
    const savedVariant = localStorage.getItem("results_ab_variant");
    if (savedVariant) {
      setVariant(savedVariant);
    } else {
      const randomVariant = Math.random() < 0.5 ? "A" : "B";
      setVariant(randomVariant);
      localStorage.setItem("results_ab_variant", randomVariant);
    }
  }, []);

  return (
    <section className="results-section">
      {/* ✅ Variant-based heading */}
      <h2 className="results-heading">
        {variant === "A" ? "Latest Exam Results" : "Newly Announced Results"}
      </h2>

      <div className="results-grid">
        {resultsData && resultsData.length > 0 ? (
          resultsData.map((item, index) => (
            <div
              className={`result-card ${
                variant === "B" ? "highlight-variant" : ""
              }`}
              key={index}
            >
              <h3 className="result-title">{item.title}</h3>
              <p className="result-info">
                🗓️ <strong>Released:</strong> {item.released}
              </p>
              <p className="result-info">
                📄 <strong>Status:</strong> {item.status}
              </p>
              <a
                href={item.link}
                className="view-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                {variant === "A" ? "View Result" : "Check Now"}
              </a>
            </div>
          ))
        ) : (
          <p className="no-results">No results available at the moment.</p>
        )}
      </div>
    </section>
  );
};

export default Results;
