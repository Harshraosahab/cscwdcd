import React from "react";
import { useParams, Link } from "react-router-dom";
import "./JobDetails.css";
import { getABVariant } from "../../utils/abTest"; // ✅ A/B testing utility

const JobDetails = () => {
  const { id } = useParams();
  const variant = getABVariant("jobDetailsTest"); // ✅ Assign A or B variant

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore, India",
      type: "Full-time",
      salary: "₹10–15 LPA",
      postedOn: "October 25, 2025",
      experience: "2+ years",
      description:
        "We are looking for a talented Frontend Developer who can build engaging, responsive, and accessible web interfaces. You’ll work closely with our product and design teams to deliver best-in-class user experiences.",
      responsibilities: [
        "Develop and maintain responsive web applications using React.",
        "Collaborate with backend developers and designers to enhance UI/UX.",
        "Optimize applications for maximum speed and scalability.",
        "Write clean, maintainable, and reusable code.",
      ],
      qualifications: [
        "Bachelor’s degree in Computer Science or equivalent.",
        "2+ years of experience in frontend development.",
        "Proficiency in React, JavaScript, HTML, and CSS.",
        "Strong problem-solving and communication skills.",
      ],
    },
    {
      id: 2,
      title: "Backend Engineer",
      company: "Amazon",
      location: "Hyderabad, India",
      type: "Full-time",
      salary: "₹12–18 LPA",
      postedOn: "October 20, 2025",
      experience: "3+ years",
      description:
        "We are seeking a skilled Backend Engineer to design, develop, and maintain server-side applications. You'll build APIs and ensure high performance and scalability.",
      responsibilities: [
        "Develop RESTful APIs using Node.js or Java.",
        "Ensure scalability and reliability of backend services.",
        "Collaborate with frontend developers to integrate APIs.",
        "Monitor performance and debug production issues.",
      ],
      qualifications: [
        "Bachelor’s degree in Computer Science or related field.",
        "Experience with databases like MySQL, MongoDB, or PostgreSQL.",
        "Good understanding of system architecture and cloud technologies.",
        "Strong debugging and problem-solving skills.",
      ],
    },
    {
      id: 3,
      title: "Data Analyst",
      company: "Microsoft",
      location: "Pune, India",
      type: "Internship",
      salary: "₹30,000/month",
      postedOn: "October 18, 2025",
      experience: "Fresher / 0-1 year",
      description:
        "Join our data team to analyze, visualize, and interpret complex datasets to support key business decisions.",
      responsibilities: [
        "Collect and analyze large datasets using Excel and SQL.",
        "Create data visualizations using Power BI or Tableau.",
        "Support business units with analytical insights.",
      ],
      qualifications: [
        "Bachelor’s degree in Statistics, Economics, or related field.",
        "Proficiency in Excel, SQL, and basic Python.",
        "Excellent analytical and presentation skills.",
      ],
    },
  ];

  // ✅ Find job by ID
  const job = jobs.find((j) => j.id === parseInt(id));

  // ✅ Handle invalid job IDs
  if (!job) {
    return (
      <div className="job-details not-found">
        <h2>Job Not Found</h2>
        <p>The job you’re looking for doesn’t exist or has been removed.</p>
        <Link to="/" className="back-btn">
          ← Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <section
      className={`job-details ${
        variant === "B" ? "job-details-variant-b" : ""
      }`}
    >
      <div className="job-details-container fade-in">
        <div className="job-header">
          <h1>{job.title}</h1>
          <span className="job-badge">{job.type}</span>
        </div>

        <div className="job-meta">
          <p>
            <strong>Company:</strong> {job.company}
          </p>
          <p>
            <strong>Location:</strong> {job.location}
          </p>
          <p>
            <strong>Salary:</strong> {job.salary}
          </p>
          <p>
            <strong>Experience:</strong> {job.experience}
          </p>
          <p>
            <strong>Posted On:</strong> {job.postedOn}
          </p>
        </div>

        <div className="job-section-block">
          <h2>Job Description</h2>
          <p>{job.description}</p>
        </div>

        <div className="job-section-block">
          <h2>Responsibilities</h2>
          <ul>
            {job.responsibilities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="job-section-block">
          <h2>Qualifications</h2>
          <ul>
            {job.qualifications.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* ✅ A/B variant difference */}
        <div className="job-apply">
          {variant === "A" ? (
            <>
              <button className="btn-apply">Apply Now</button>
              <button className="btn-save">Save Job</button>
            </>
          ) : (
            <>
              <button className="btn-apply highlight">Apply Instantly 🚀</button>
              <p className="trust-note">
                100% secure & verified application process.
              </p>
              <button className="btn-save outline">Save for Later</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default JobDetails;
