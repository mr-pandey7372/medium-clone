// src/components/Account.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ for navigation
import "./AccountPage.css";

export default function Account() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    contact: "",
    profileImage: "",
  });

  const navigate = useNavigate(); // ✅ hook for navigation

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user"));
    if (!stored?.token) {
      setLoading(false);
      return;
    }

    fetch("http://localhost:5000/api/auth/me", {
      headers: { Authorization: `Bearer ${stored.token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
          setForm(data.user);
          localStorage.setItem(
            "user",
            JSON.stringify({ token: stored.token, user: data.user })
          );
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const stored = JSON.parse(localStorage.getItem("user"));
    if (!stored?.token) return;

    const res = await fetch("http://localhost:5000/api/auth/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${stored.token}`,
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (data?.user) {
      setUser(data.user);
      setForm(data.user);
      localStorage.setItem(
        "user",
        JSON.stringify({ token: stored.token, user: data.user })
      );
      alert("✅ Profile updated!");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login"); // ✅ redirect to login
  };

  const handleBack = () => {
    navigate("/"); // ✅ go back to homepage
  };

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Please log in.</p>;

  return (
    <div className="account-container">
      <div className="profile-logo">
        <img
          src={form.profileImage || "https://via.placeholder.com/120"}
          alt="Profile"
        />
      </div>

      <h2>My Account</h2>

      <form className="account-form" onSubmit={handleUpdate}>
        <input
          name="name"
          value={form.name || ""}
          onChange={handleChange}
          placeholder="Full Name"
        />
        <input
          name="username"
          value={form.username || ""}
          onChange={handleChange}
          placeholder="Username"
        />
        <input
          name="email"
          value={form.email || ""}
          onChange={handleChange}
          placeholder="Email"
        />
        <input
          name="contact"
          value={form.contact || ""}
          onChange={handleChange}
          placeholder="Contact"
        />
        <input
          name="profileImage"
          value={form.profileImage || ""}
          onChange={handleChange}
          placeholder="Profile Image URL"
        />

        <div className="buttons">
          <button type="button" className="back-btn" onClick={handleBack}>
            ⬅ Back
          </button>
          <button type="submit" className="update-btn">
            Update
          </button>
          <button type="button" className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </form>
    </div>
  );
}
