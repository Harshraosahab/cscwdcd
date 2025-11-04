// utils/analytics.js
export function logEvent(eventName, data = {}) {
  console.log("Event:", eventName, data);
  // In production, send this to Google Analytics, Mixpanel, or your backend
}
