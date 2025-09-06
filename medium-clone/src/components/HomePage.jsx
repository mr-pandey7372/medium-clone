// src/components/HomePage.jsx
import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import FeedTabs from "./FeedTabs";
import Sidebar from "./Sidebar";
import PostCard from "./PostCard";
import "./HomePage.css";

const HomePage = () => {
  const [activeTab, setActiveTab] = useState("For you");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const savedPosts = localStorage.getItem("posts");
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }
  }, []);

  // filter logic
  const filteredPosts =
    activeTab === "For you"
      ? posts
      : posts.filter((post) => post.category === activeTab);

  return (
    <div className="homepage">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="main-content">
        <div className="feed-column">
          <FeedTabs activeTab={activeTab} setActiveTab={setActiveTab} />

          <div className="posts">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post, index) => (
                <PostCard
                  key={index}
                  id={index}
                  author={post.author}
                  title={post.title}
                  description={post.description}
                  date={post.date}
                  stats={post.stats}
                  image={post.image}
                />
              ))
            ) : (
              <p>No posts available for {activeTab}</p>
            )}
          </div>
        </div>
        <Sidebar />
      </div>
    </div>
  );
};

export default HomePage;
