// src/components/PostDetail.jsx
import React from "react";
import { useParams, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import "./PostDetail.css";

export default function PostDetail() {
  const { id } = useParams();
  const { state } = useLocation();

  if (!state) {
    return <p>No post data found.</p>; // fallback if accessed directly
  }

  const { author, title, description, date, stats, image } = state;

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      <div className="post-detail-container">
        {/* Article Header */}
        <h1 className="post-title">{title}</h1>

        <div className="post-meta">
          <img
            src="https://via.placeholder.com/48"
            alt={author}
            className="author-img"
          />
          <div>
            <p className="author-name">{author} <button className="follow-btn">Follow</button></p>
            <p className="post-date">{date} · 7 min read</p>
          </div>
        </div>

        {/* Engagement Icons */}
        <div className="post-actions">
          <span>⭐ {stats.likes}</span>
          <span>👁 {stats.views}</span>
          <span>💬 {stats.comments}</span>
          <button className="icon-btn">🔖</button>
          <button className="icon-btn">↗️</button>
        </div>

        {/* Cover Image */}
        {image && <img src={image} alt={title} className="post-image" />}

        {/* Article Body */}
        <div className="post-body">
          <p>{description}</p>

          <h2>The Problem With “Perfect” Code</h2>
          <p>
            (Here you can add long-form paragraphs, subheadings, and images just
            like Medium articles.)
          </p>

          <blockquote>
            “Quotes and highlights can be styled here just like Medium.”
          </blockquote>

          <ul>
            <li>First key takeaway point</li>
            <li>Another interesting point</li>
            <li>One more item in the list</li>
          </ul>
        </div>

        {/* Author Footer */}
        <div className="author-footer">
          <img
            src="https://via.placeholder.com/60"
            alt={author}
            className="author-img"
          />
          <div>
            <p className="author-name">{author}</p>
            <p className="author-bio">
              Writer • Sharing thoughts about coding, productivity & tech.
            </p>
          </div>
        </div>

        {/* Related Posts Section */}
        <div className="related-posts">
          <h3>More from {author}</h3>
          <div className="related-grid">
            <div className="related-card">Post 1</div>
            <div className="related-card">Post 2</div>
            <div className="related-card">Post 3</div>
          </div>
        </div>
      </div>
    </div>
  );
}
