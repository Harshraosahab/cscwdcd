// src/utils/abTest.js

// Simple A/B testing utility
export function getABVariant(testName, variants = ["A", "B"]) {
  try {
    const stored = localStorage.getItem(testName);
    if (stored) return stored;

    const assigned = Math.random() < 0.5 ? variants[0] : variants[1];
    localStorage.setItem(testName, assigned);
    return assigned;
  } catch (error) {
    console.error("A/B Test Error:", error);
    return variants[0];
  }
}
