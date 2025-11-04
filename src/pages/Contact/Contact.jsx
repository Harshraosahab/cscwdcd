import React from "react";
import "./Contact.css";
import { getABVariant } from "../../utils/abTest"; // ✅ Add A/B testing helper

const Contact = () => {
  const variant = getABVariant("contactPageTest"); // ✅ Assign user to A or B

  return (
    <section
      className={`contact-section ${variant === "B" ? "contact-b-variant" : ""}`}
    >
      <div className="contact-container">
        <h2 className="contact-heading">
          {variant === "A" ? "Contact Us" : "We’d Love to Hear from You"}
        </h2>

        <p className="contact-subtext">
          {variant === "A"
            ? "Have questions, suggestions, or feedback? We’d love to hear from you. Fill out the form below or reach us directly using the contact details."
            : "Got questions or suggestions? Send us a quick message below or connect directly — our team is here to help."}
        </p>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>{variant === "A" ? "Get in Touch" : "Reach Out"}</h3>
            <p>
              <strong>Email:</strong>{" "}
              {variant === "A"
                ? "support@govtjobsportal.in"
                : "help@govtjobsportal.in"}
            </p>
            <p>
              <strong>Phone:</strong>{" "}
              {variant === "A" ? "+91 98765 43210" : "+91 99999 88888"}
            </p>
            <p>
              <strong>Address:</strong>{" "}
              {variant === "A"
                ? "2nd Floor, Tech Park, New Delhi, India"
                : "Ground Floor, Innovation Hub, Gurugram, India"}
            </p>
            <p>
              Our team is available from{" "}
              <strong>Mon - Sat, 9 AM to 6 PM</strong>.
            </p>
          </div>

          <form
            className={`contact-form ${
              variant === "B" ? "form-highlight" : ""
            }`}
          >
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                placeholder={
                  variant === "A"
                    ? "Enter your name"
                    : "Type your full name here"
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder={
                  variant === "A"
                    ? "Enter your email"
                    : "Your email address (required)"
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows="5"
                placeholder={
                  variant === "A"
                    ? "Type your message here..."
                    : "Write your message or feedback..."
                }
              ></textarea>
            </div>

            <button type="submit" className="contact-btn">
              {variant === "A" ? "Send Message" : "Submit Form"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
