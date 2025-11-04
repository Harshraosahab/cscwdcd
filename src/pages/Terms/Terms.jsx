import React, { useEffect, useState } from "react";
import "./Terms.css";

const Terms = () => {
  // ✅ A/B Testing setup
  const [variant, setVariant] = useState("A");

  useEffect(() => {
    const savedVariant = localStorage.getItem("terms_ab_variant");
    if (savedVariant) {
      setVariant(savedVariant);
    } else {
      const randomVariant = Math.random() < 0.5 ? "A" : "B";
      setVariant(randomVariant);
      localStorage.setItem("terms_ab_variant", randomVariant);
    }
  }, []);

  return (
    <div className="terms-page">
      {/* ✅ Slight variant text for testing */}
      <h1>
        {variant === "A"
          ? "Terms & Conditions"
          : "Terms of Use & Legal Agreement"}
      </h1>

      <p className="terms-intro">
        {variant === "A"
          ? "Welcome to Govt Jobs Portal. By using our website, you agree to comply with and be bound by the following Terms and Conditions. Please read them carefully before using our services."
          : "Welcome to Govt Jobs Portal. Before using our services, please review the following Terms of Use to understand your rights and responsibilities."}
      </p>

      <section className="terms-section">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using this website, you acknowledge that you have read,
          understood, and agree to be bound by these Terms and Conditions, as
          well as our Privacy Policy. If you do not agree, please do not use our
          website.
        </p>
      </section>

      <section className="terms-section">
        <h2>2. Use of Website</h2>
        <ul>
          <li>You agree to use this site only for lawful purposes.</li>
          <li>You may not use our services for fraudulent or misleading activities.</li>
          <li>You may not attempt to gain unauthorized access to the website or its data.</li>
        </ul>
      </section>

      <section className="terms-section">
        <h2>3. Job Information</h2>
        <p>
          We strive to provide accurate and timely updates on government jobs,
          results, and recruitment news. However, we are not responsible for any
          errors or discrepancies in job notifications published on external
          sources. Always verify details from official government websites.
        </p>
      </section>

      <section className="terms-section">
        <h2>4. User Responsibilities</h2>
        <p>
          You are responsible for maintaining the confidentiality of your login
          details and for all activities that occur under your account. Please
          notify us immediately of any unauthorized use or security breach.
        </p>
      </section>

      <section className="terms-section">
        <h2>5. Intellectual Property</h2>
        <p>
          All content on this site, including text, graphics, logos, and design,
          is the property of Govt Jobs Portal and is protected under applicable
          copyright and trademark laws. Unauthorized copying, reproduction, or
          distribution of our content is strictly prohibited.
        </p>
      </section>

      <section className="terms-section">
        <h2>6. Third-Party Links</h2>
        <p>
          Our website may contain links to external websites for additional
          resources. We are not responsible for the content, privacy practices,
          or reliability of such sites.
        </p>
      </section>

      <section className="terms-section">
        <h2>7. Limitation of Liability</h2>
        <p>
          We are not liable for any direct, indirect, or incidental damages
          arising from the use or inability to use our website. You agree to use
          the website at your own risk.
        </p>
      </section>

      <section className="terms-section">
        <h2>8. Changes to Terms</h2>
        <p>
          We reserve the right to modify or update these Terms and Conditions at
          any time. Continued use of the website after any such changes
          constitutes your acceptance of the new terms.
        </p>
      </section>

      <section className="terms-section">
        <h2>9. Contact Us</h2>
        <p>
          If you have any questions or concerns regarding these Terms &
          Conditions, please contact us at{" "}
          <strong>support@govtjobsportal.com</strong>.
        </p>
      </section>
    </div>
  );
};

export default Terms;
