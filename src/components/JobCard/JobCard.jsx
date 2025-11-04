import React from "react";
import { Link } from "react-router-dom";
import "./JobCard.css";
import jobsData from "../../data/jobsData"; 
const JobCard = () => {
  return (
    <section id="job-section" className="job-section">
      <h2 className="job-heading">Latest Job Openings</h2>

      <div className="job-grid">
        {jobsData.map((job) => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <h3 className="job-title">{job.title}</h3>
              <span className="job-badge">{job.type}</span>
            </div>

            <p className="job-org">{job.company}</p>
            <p className="job-location">📍 {job.location}</p>

            <div className="job-actions">
              <button
                className="btn-primary"
                onClick={() =>
                  alert(`Applied successfully for ${job.title} at ${job.company}!`)
                }
              >
                Apply Now
              </button>
              <Link to={`/job/${job.id}`} className="btn-secondary">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default JobCard;
