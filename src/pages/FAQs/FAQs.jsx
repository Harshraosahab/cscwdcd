import React, { useState } from "react";
import "./FAQs.css";
import { getABVariant } from "../../utils/abTest"; // ✅ Import helper for A/B testing

const faqsData = [
  {
    question: "How often are job listings updated?",
    answer:
      "We update job listings daily to ensure you have access to the latest openings across all government sectors.",
  },
  {
    question: "Do I need to create an account to apply for jobs?",
    answer:
      "No, you can browse and view job details freely. However, creating an account allows you to save jobs and get alerts.",
  },
  {
    question: "Are all jobs verified?",
    answer:
      "Yes. We verify every listing before publishing to ensure accuracy and authenticity.",
  },
  {
    question: "Can I get alerts for new job notifications?",
    answer:
      "Yes. You can subscribe to email notifications or enable push alerts for instant updates.",
  },
  {
    question: "How can I contact support?",
    answer:
      "You can visit our Help & Support page or email us directly via the Contact page.",
  },
];

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const variant = getABVariant("faqLayoutTest"); // ✅ Randomly assigns A or B variant

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className={`faq-page ${variant === "B" ? "faq-variant-b" : ""}`}>
      <h1>
        {variant === "A"
          ? "Frequently Asked Questions"
          : "Your Questions, Answered"}
      </h1>

      {faqsData.map((faq, index) => (
        <div
          key={index}
          className={`faq-item ${activeIndex === index ? "active" : ""}`}
          onClick={() => toggleFAQ(index)}
        >
          <div
            className={`faq-question ${
              variant === "B" ? "faq-question-alt" : ""
            }`}
          >
            {faq.question}
          </div>

          {activeIndex === index && (
            <div
              className={`faq-answer ${
                variant === "B" ? "faq-answer-alt" : ""
              }`}
            >
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQs;
