// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import PostDetail from "./components/PostDetail";
import WritePage from "./components/WritePage";
import LoginRegister from "./components/LoginRegister";
import AccountPage from "./components/AccountPage";

function App() {
  // Keep posts in App so both HomePage & WritePage can access
  const [posts, setPosts] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage posts={posts} />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/write" element={<WritePage setPosts={setPosts} />} />
        {/* Unified login/register page */}
        <Route path="/loginregister" element={<LoginRegister />} />
        <Route path="/account" element={<AccountPage />} />
      </Routes>
    </Router>
  );
}

export default App;
