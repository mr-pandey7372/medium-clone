// src/components/Navbar.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bulma/css/bulma.min.css";
import "./Navbar.css";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  // ✅ Check if logged in
  const user = JSON.parse(localStorage.getItem("user"));

  const handleSearch = (e) => {
    if (e.key === "Enter" && query.trim() !== "") {
      navigate(`/?search=${encodeURIComponent(query)}`);
    }
  };

  const handleWriteClick = () => {
    navigate("/write");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload(); // optional: force re-render
  };

  return (
    <nav className="navbar is-white has-shadow" role="navigation">
      <div className="navbar-brand">
        <a className="navbar-item" href="/">
          <h1 style={{ fontWeight: "bold", fontSize: "1.4rem" }}>Medium</h1>
        </a>
      </div>

      <div className="navbar-menu">
        {/* Search bar */}
        <div className="navbar-start" style={{ flex: 1 }}>
          <div className="navbar-item" style={{ flex: 1 }}>
            <input
              className="input is-rounded"
              type="text"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearch}
              style={{ width: "100%" }}
            />
          </div>
        </div>

        {/* Right buttons */}
        <div className="navbar-end">
          <div className="navbar-item">
            <button
              className="button is-black is-small"
              onClick={handleWriteClick}
            >
              Write
            </button>
          </div>
          <div className="navbar-item">
            <span style={{ fontSize: "1.2rem", cursor: "pointer" }}>🔔</span>
          </div>

          {/* Avatar with dropdown */}
          <div
            className={`navbar-item has-dropdown ${dropdownOpen ? "is-active" : ""}`}
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{ cursor: "pointer" }}
          >
            <figure className="image is-32x32 navbar-link">
              <img
                className="is-rounded"
                src="https://via.placeholder.com/32"
                alt="Profile"
              />
            </figure>

            <div className="navbar-dropdown is-right">
              {user ? (
                <>
                  <a
                    className="navbar-item"
                    onClick={() => navigate("/account")}
                  >
                    My Account
                  </a>
                  <a className="navbar-item" onClick={handleLogout}>
                    Logout
                  </a>
                </>
              ) : (
                <a
                  className="navbar-item"
                  onClick={() => navigate("/loginregister")}
                >
                  Login / Register
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
