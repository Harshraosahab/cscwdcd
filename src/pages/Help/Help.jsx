import React from "react";
import "./Help.css";
import { getABVariant } from "../../utils/abTest"; // ✅ import A/B test helper

const Help = () => {
  const variant = getABVariant("helpPageTest"); // ✅ Assigns A or B variant

  return (
    <div className={`help-page ${variant === "B" ? "help-variant-b" : ""}`}>
      <h1>
        {variant === "A" ? "Help & Support" : "Need Assistance? We're Here for You"}
      </h1>

      <p className="help-intro">
        {variant === "A"
          ? "We're here to help you with any questions or issues related to government job updates, admit cards, results, or our website."
          : "Got a question or facing an issue? Our team is ready to assist with job updates, admit cards, and results."}
      </p>

      {/* ===== Support Options ===== */}
      <div className="help-sections">
        <div className="help-card">
          <h3>📩 Contact Support</h3>
          <p>
            Need assistance? Reach out to us anytime at{" "}
            <strong>support@govtjobsportal.com</strong>.
          </p>
          <p>Our support team typically responds within 24 hours.</p>
        </div>

        <div className="help-card">
          <h3>📞 Call Us</h3>
          <p>+91 98765 43210 (Mon - Sat, 10:00 AM - 6:00 PM)</p>
        </div>

        <div className="help-card">
          <h3>📚 Quick Help Topics</h3>
          <ul>
            <li>How to check the latest job notifications</li>
            <li>How to download admit cards</li>
            <li>How to check result updates</li>
            <li>How to report incorrect information</li>
          </ul>
        </div>
      </div>

      {/* ===== Contact Form ===== */}
      <div className="help-form-section">
        <h2>{variant === "A" ? "Send Us a Message" : "Get in Touch with Our Team"}</h2>
        <p>
          {variant === "A"
            ? "Fill out the form below and we’ll get back to you as soon as possible."
            : "Complete the form and our support team will reach out shortly."}
        </p>

        <form className="help-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit" className={variant === "B" ? "btn-alt" : ""}>
            {variant === "A" ? "Submit" : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Help;
