import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css"; // optional if you want to add styles separately

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/jobs")
      .then((res) => {
        setJobs(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching jobs:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="job-list">
        <h2>Latest Jobs</h2>
        <p>Loading jobs...</p>
      </div>
    );
  }

  return (
    <div className="job-list" style={{ padding: "2rem" }}>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Latest Jobs</h2>

      {jobs.length === 0 ? (
        <p style={{ textAlign: "center" }}>No jobs found.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {jobs.map((job, index) => (
            <li
              key={index}
              style={{
                margin: "10px 0",
                padding: "15px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                background: "#f9f9f9",
                transition: "0.3s",
              }}
            >
              <a
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  color: "#0056b3",
                  textDecoration: "none",
                }}
              >
                {job.title}
              </a>
              {job.date && (
                <p style={{ margin: "5px 0 0", color: "#555" }}>
                  Posted: {job.date}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Home;
