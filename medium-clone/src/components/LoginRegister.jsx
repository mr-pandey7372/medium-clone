// src/components/LoginRegister.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginRegister.css";

export default function LoginRegister() {
  const [isSignUp, setIsSignUp] = useState(false);

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Register state
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [contact, setContact] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regMessage, setRegMessage] = useState("");

  const navigate = useNavigate();

  const saveAuth = (token, user) => {
    // Always store a consistent shape
    localStorage.setItem("user", JSON.stringify({ token, user }));
  };

  const extractToken = (data) =>
    data?.token || data?.accessToken || data?.jwt || null;

  const extractUser = (data, fallback = {}) =>
    data?.user || data?.data?.user || fallback;

  // ============ LOGIN ============
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        setLoginError(data?.message || "Login failed");
        return;
      }

      const token = extractToken(data);
      const user = extractUser(data, { email: loginEmail });

      saveAuth(token, user);
      navigate("/");
    } catch (err) {
      setLoginError("Something went wrong. Try again!");
    }
  };

  // ============ REGISTER ============
  const handleRegister = async (e) => {
    e.preventDefault();
    setRegMessage("");

    try {
      // 1) Register
      const regRes = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          name,
          email: regEmail,
          contact,
          profileImage,
          password: regPassword,
        }),
      });

      const regData = await regRes.json();
      if (!regRes.ok) {
        setRegMessage("❌ " + (regData?.message || "Registration failed"));
        return;
      }

      // 2) Try to extract token directly (if your API returns it)
      let token = extractToken(regData);
      let user = extractUser(regData, {
        username,
        name,
        email: regEmail,
        contact,
        profileImage,
      });

      // 3) If no token came back from register, auto-login to get one
      if (!token) {
        const loginRes = await fetch("http://localhost:5000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: regEmail, password: regPassword }),
        });
        const loginData = await loginRes.json();
        if (!loginRes.ok) {
          setRegMessage("Registered, but login failed: " + (loginData?.message || ""));
          return;
        }
        token = extractToken(loginData);
        user = extractUser(loginData, user);
      }

      saveAuth(token, user);
      setRegMessage("✅ Registration successful!");
      navigate("/account");
    } catch (err) {
      setRegMessage("❌ Something went wrong");
    }
  };

  return (
    <div className={`auth-container ${isSignUp ? "sign-up-mode" : ""}`}>
      <div className="forms-container">
        <div className="signin-signup">
          {/* LOGIN */}
          <form onSubmit={handleLogin} className="sign-in-form">
            <h2 className="title">Sign in</h2>
            {loginError && <p style={{ color: "red" }}>{loginError}</p>}
            <div className="input-field">
              <i className="fas fa-user"></i>
              <input
                type="email"
                placeholder="Email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-field">
              <i className="fas fa-lock"></i>
              <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </div>
            <input type="submit" value="Login" className="btn solid" />
          </form>

          {/* SIGN UP */}
          <form onSubmit={handleRegister} className="sign-up-form">
            <h2 className="title">Sign up</h2>
            {regMessage && <p>{regMessage}</p>}

            <div className="input-field">
              <i className="fas fa-id-card"></i>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="input-field">
              <i className="fas fa-user"></i>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="input-field">
              <i className="fas fa-envelope"></i>
              <input
                type="email"
                placeholder="Email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-field">
              <i className="fas fa-phone"></i>
              <input
                type="text"
                placeholder="Contact Number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
            </div>

            <div className="input-field">
              <i className="fas fa-image"></i>
              <input
                type="text"
                placeholder="Profile Image URL"
                value={profileImage}
                onChange={(e) => setProfileImage(e.target.value)}
              />
            </div>

            <div className="input-field">
              <i className="fas fa-lock"></i>
              <input
                type="password"
                placeholder="Password"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                required
              />
            </div>

            <input type="submit" className="btn" value="Sign up" />
          </form>
        </div>
      </div>

      {/* PANELS */}
      <div className="panels-container">
        <div className="panel left-panel">
          <div className="content">
            <h3>New here?</h3>
            <p>Join us today and start your journey!</p>
            <button
              type="button"
              className="btn transparent"
              onClick={() => setIsSignUp(true)}
            >
              Sign up
            </button>
          </div>
        </div>
        <div className="panel right-panel">
          <div className="content">
            <h3>One of us?</h3>
            <p>Already have an account? Sign in here.</p>
            <button
              type="button"
              className="btn transparent"
              onClick={() => setIsSignUp(false)}
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
