import React from "react";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <div className="privacy-page">
      <header className="privacy-header">
        <h1>Privacy Policy</h1>
        <p className="privacy-intro">
          We value your privacy and are committed to protecting your personal information.
          This Privacy Policy explains how we collect, use, and safeguard your data when you
          use our website.
        </p>
      </header>

      <main className="privacy-content">
        <section className="privacy-section">
          <h2>1. Information We Collect</h2>
          <p>
            We may collect personal information such as your name, email address, and contact
            details when you register, subscribe to alerts, or contact us for support.
            Non-personal information like browser type, device data, and IP address may also
            be collected automatically for analytics purposes.
          </p>
        </section>

        <section className="privacy-section">
          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>To provide timely updates about government job notifications and results</li>
            <li>To improve website functionality and user experience</li>
            <li>To respond to your inquiries and support requests</li>
            <li>To send you relevant alerts and updates (only with your consent)</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>3. Data Protection</h2>
          <p>
            We use secure technologies and encryption protocols to protect your information.
            Your personal data is never sold or shared with third parties without your consent,
            except when required by law.
          </p>
        </section>

        <section className="privacy-section">
          <h2>4. Cookies</h2>
          <p>
            Our site uses cookies to enhance your browsing experience. You can choose to disable
            cookies through your browser settings, but some features of the site may not function
            properly without them.
          </p>
        </section>

        <section className="privacy-section">
          <h2>5. Third-Party Links</h2>
          <p>
            Our website may contain links to external sites. We are not responsible for the content
            or privacy practices of such websites. Please review their policies separately.
          </p>
        </section>

        <section className="privacy-section">
          <h2>6. Your Rights</h2>
          <ul>
            <li>Access or update your personal information</li>
            <li>Request deletion of your data</li>
            <li>Opt out of email alerts or newsletters anytime</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>7. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. Any major changes will be communicated
            through our website or email notifications.
          </p>
        </section>

        <section className="privacy-section">
          <h2>8. Contact Us</h2>
          <p>
            For any privacy-related questions, please reach out to us at{" "}
            <strong>privacy@govtjobsportal.com</strong>.
          </p>
        </section>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
