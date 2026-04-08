import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const result = login(email, password);
    if (result.ok) {
      navigate("/");
    } else {
      setError(result.error ?? "Login failed.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="logo-julius">Julius</span>
          <span className="logo-silvert">SILVERT</span>
          <span className="logo-est">Est. 1907</span>
        </div>

        <h2>Sign In</h2>
        <p className="auth-sub">
          Don't have an account?{" "}
          <Link to="/signup" className="auth-link">Become a Customer</Link>
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="chef@myrestaurant.com"
            autoFocus
          />

          <label htmlFor="login-pw">Password</label>
          <div className="pw-wrap">
            <input
              id="login-pw"
              type={showPw ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
            <button
              type="button"
              className="pw-toggle"
              onClick={() => setShowPw((v) => !v)}
              tabIndex={-1}
            >
              {showPw ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="auth-submit">SIGN IN</button>
        </form>

        <p className="auth-footer-text">
          <Link to="/forgot-password" className="auth-link">Forgot Password?</Link>
        </p>
      </div>
    </div>
  );
}
