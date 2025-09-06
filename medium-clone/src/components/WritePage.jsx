// src/components/WritePage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./WritePage.css";

export default function WritePage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Technology");
  const navigate = useNavigate();

  const handlePublish = () => {
    if (!title.trim() || !content.trim()) {
      alert("Please fill in both title and content!");
      return;
    }

    const newPost = {
      author: "You",
      title,
      description: content.slice(0, 100) + "...",
      date: new Date().toLocaleDateString(),
      stats: { likes: 0, views: 0, comments: 0 },
      image: "https://via.placeholder.com/150",
      category,
    };

    const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    const updatedPosts = [newPost, ...savedPosts];
    localStorage.setItem("posts", JSON.stringify(updatedPosts));

    alert("Article published successfully!");
    navigate("/"); // back to home
  };

  return (
    <div>
      {/* 🔹 Simple top bar */}
      <div className="writepage-topbar">
        <button onClick={() => navigate("/")} className="back-btn">
          ⬅ Back
        </button>
        <h2 className="topbar-title">Write Article</h2>
      </div>

      <div className="section">
        <div className="container">
          <h1 className="title">Write a new article</h1>

          {/* Title */}
          <div className="field">
            <label className="label">Title</label>
            <div className="control">
              <input
                className="input"
                type="text"
                placeholder="Enter article title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          </div>

          {/* Content */}
          <div className="field">
            <label className="label">Content</label>
            <div className="control">
              <textarea
                className="textarea"
                rows="12"
                placeholder="Start writing your story..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          </div>

          {/* Category Dropdown */}
          <div className="field">
            <label className="label">Category</label>
            <div className="control">
              <div className="select">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>For you</option>
                  <option>Featured</option>
                  <option>Data Science</option>
                  <option>Technology</option>
                  <option>Web Development</option>
                </select>
              </div>
            </div>
          </div>

          {/* Publish Button */}
          <div className="control">
            <button className="button is-black" onClick={handlePublish}>
              Publish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
