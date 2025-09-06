// src/components/PostCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./PostCard.css";

export default function PostCard({ id, author, title, description, date, stats, image }) {
  return (
    <Link
      to={`/post/${id}`}
      state={{ author, title, description, date, stats, image }}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="post-card">
        <div className="post-left">
          <p className="author">{author}</p>
          <h2 className="title">{title}</h2>
          <p className="description">{description}</p>
          <div className="meta">
            <span>{date}</span>
            <span>⭐ {stats.likes}</span>
            <span>👁 {stats.views}</span>
            <span>💬 {stats.comments}</span>
          </div>
        </div>
        {image && (
          <div className="post-right">
            <img src={image} alt={title} />
          </div>
        )}
      </div>
    </Link>
  );
}
