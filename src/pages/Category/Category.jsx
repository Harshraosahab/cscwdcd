import React from "react";
import { useParams } from "react-router-dom";
import "./Category.css";
import categoriesData from "../../data/categoriesData";
import { getABVariant } from "../../utils/abTest"; // ✅ A/B testing helper

const Category = () => {
  const { categoryName } = useParams();
  const variant = getABVariant("categoryPageTest"); // ✅ Assign user to A or B

  // ✅ Normalize slug and format for display
  const formattedName = categoryName
    ? categoryName
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    : "Invalid Category";

  // ✅ Handle alternative slugs
  const slugMap = {
    "upsc-exams": "upsc-jobs",
    "railway-exams": "railway-jobs",
    "banking-exams": "banking-jobs",
    "ssc-exams": "ssc-jobs",
  };

  const normalizedCategory = slugMap[categoryName] || categoryName;
  const jobs = categoriesData[normalizedCategory] || [];

  // ✅ Handle invalid or empty category
  if (!categoryName || jobs.length === 0) {
    return (
      <div className="category-page">
        <div className="category-header">
          <h1>Invalid Category</h1>
          <p>
            Please go back to the home page and choose a valid job category.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className={`category-page ${variant === "B" ? "category-b" : ""}`}>
      <div className="category-header">
        <h1>
          {variant === "A"
            ? formattedName
            : `${formattedName} — Latest Government Openings`}
        </h1>
        <p>
          {variant === "A"
            ? `Explore the latest ${formattedName.toLowerCase()} openings and apply online today.`
            : `Find updated ${formattedName.toLowerCase()} jobs and start your government career today.`}
        </p>
      </div>

      <div className="jobs-list">
        {jobs.map((job, index) => (
          <div
            className={`job-card ${variant === "B" ? "job-card-highlight" : ""}`}
            key={index}
          >
            <div className="job-info">
              <h3 className="job-title">{job.title}</h3>
              <p className="job-company">{job.company}</p>
              <p className="job-meta">📍 {job.location}</p>
              <p className="job-salary">💰 {job.salary}</p>
              <p className="last-date">🗓️ Last Date: {job.lastDate}</p>
            </div>
            <div className="job-actions">
              <button className="apply-btn">
                {variant === "A" ? "Apply Now" : "Start Application"} {/* ✅ Variation */}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
