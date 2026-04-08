import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    company: "",
    phone: "",
    role: "chef" as "chef" | "purchasing_manager",
  });
  const [error, setError] = useState("");

  const set = (key: string, val: string) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    const result = signup({
      name: form.name,
      email: form.email,
      password: form.password,
      company: form.company,
      phone: form.phone,
      role: form.role,
    });
    if (result.ok) {
      navigate("/");
    } else {
      setError(result.error ?? "Signup failed.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-wide">
        <div className="auth-logo">
          <span className="logo-julius">Julius</span>
          <span className="logo-silvert">SILVERT</span>
          <span className="logo-est">Est. 1907</span>
        </div>

        <h2>Create an Account</h2>
        <p className="auth-sub">
          Already have an account?{" "}
          <Link to="/login" className="auth-link">Sign In</Link>
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-row">
            <div className="auth-field">
              <label htmlFor="su-name">Full Name</label>
              <input id="su-name" required value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Jean-Pierre Duval" />
            </div>
            <div className="auth-field">
              <label htmlFor="su-company">Restaurant / Company</label>
              <input id="su-company" required value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="Bistro Lumière" />
            </div>
          </div>

          <div className="auth-row">
            <div className="auth-field">
              <label htmlFor="su-email">Email</label>
              <input id="su-email" type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="chef@myrestaurant.com" />
            </div>
            <div className="auth-field">
              <label htmlFor="su-phone">Phone</label>
              <input id="su-phone" type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="(215) 555-0100" />
            </div>
          </div>

          <div className="auth-row">
            <div className="auth-field">
              <label htmlFor="su-pw">Password</label>
              <input id="su-pw" type="password" required value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="Min 6 characters" />
            </div>
            <div className="auth-field">
              <label htmlFor="su-cpw">Confirm Password</label>
              <input id="su-cpw" type="password" required value={form.confirmPassword} onChange={(e) => set("confirmPassword", e.target.value)} placeholder="Re-enter password" />
            </div>
          </div>

          <label htmlFor="su-role">Your Role</label>
          <select id="su-role" value={form.role} onChange={(e) => set("role", e.target.value)}>
            <option value="chef">Executive Chef / Sous Chef</option>
            <option value="purchasing_manager">Purchasing Manager</option>
          </select>

          <button type="submit" className="auth-submit">CREATE ACCOUNT</button>
        </form>
      </div>
    </div>
  );
}
