import React from "react";
import admitCardsData from "../../data/admitCardsData";
import "./AdmitCard.css";
import { getABVariant } from "../../utils/abTest"; // ✅ added import

const AdmitCardsPage = () => {
  const variant = getABVariant("admitCardPageTest"); // ✅ A/B test setup

  return (
    <section className="admit-section">
      <h2 className="admit-heading">
        {variant === "A" ? "Latest Admit Cards" : "New Admit Card Updates"} {/* ✅ Variant headline */}
      </h2>

      <div className={`admit-grid ${variant === "B" ? "grid-variant-b" : ""}`}>
        {admitCardsData.map((card) => (
          <div key={card.id} className="admit-card">
            <h3 className="admit-title">{card.title}</h3>
            <p className="admit-date">
              📅 <strong>Exam Date:</strong> {card.examDate}
            </p>
            <p className="admit-dept">🏢 {card.department}</p>

            {/* ✅ Variant B adds a small note or color difference */}
            {variant === "B" && (
              <p className="admit-note">🕒 Don’t forget to verify exam details before download</p>
            )}

            <a href={card.downloadLink} className="btn-download">
              {variant === "A" ? "Download Admit Card" : "Get Your Admit Card"} {/* ✅ text variation */}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AdmitCardsPage;
