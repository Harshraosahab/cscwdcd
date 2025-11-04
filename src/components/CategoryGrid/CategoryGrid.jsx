import React from "react";
import { Link } from "react-router-dom";
import "./CategoryGrid.css";

const categories = [
  { name: "SSC Jobs", color: "#3B82F6", icon: "💼", link: "/ssc-jobs" },
  { name: "UPSC Exams", color: "#8B5CF6", icon: "🏛️", link: "/upsc-exams" },
  { name: "Banking Jobs", color: "#10B981", icon: "🏦", link: "/banking-jobs" },
  { name: "Railway Jobs", color: "#F59E0B", icon: "🚆", link: "/railway-jobs" },
  { name: "Defence Jobs", color: "#EF4444", icon: "🪖", link: "/defence-jobs" },
  { name: "Teaching Jobs", color: "#06B6D4", icon: "📚", link: "/teaching-jobs" },
];

const CategoryGrid = () => {
  return (
    <section className="category-section">
      <div className="category-header">
        <h2>Explore Job Categories</h2>
        <p>Find your perfect opportunity by category</p>
      </div>

      <div className="category-grid">
        {categories.map((category, index) => (
          <Link
            key={index}
            to={`/category/${category.name.toLowerCase().replace(/\s+/g, "-")}`}
            className="category-card"
            style={{ borderTop: `4px solid ${category.color}` }}
          >
            <div className="category-icon" style={{ color: category.color }}>
              {category.icon}
            </div>
            <h3 className="category-title">{category.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
