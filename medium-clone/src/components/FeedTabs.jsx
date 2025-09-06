// src/components/FeedTabs.jsx
import React from "react";
import "./FeedTabs.css";

export default function FeedTabs({ activeTab, setActiveTab }) {
  const tabs = [
    "For you",
    "Following",
    "Featured",
    "Data Science",
    "Technology",
    "Web Development",
  ];

  return (
    <div className="feed-tabs">
      <span className="plus">+</span>
      {tabs.map((tab, idx) => (
        <button
          key={idx}
          className={`tab ${activeTab === tab ? "active" : ""}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
      <span className="more">›</span>
    </div>
  );
}
