import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Researcher");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter both your email and password.");
      return;
    }

    setError("");
    console.log("Login attempt:", { email, role });
    navigate("/dashboard");
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.card}>
        <div style={styles.header}>
          <span style={styles.badge}>ResearchFlow Studio</span>
          <h1 style={styles.title}>Welcome Back</h1>
          <p style={styles.subtitle}>
            Sign in to access paper discovery, AI analysis, and literature workspaces
          </p>
        </div>

        {error && <div style={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Account Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={styles.input}
            >
              <option value="Researcher">Researcher</option>
              <option value="Supervisor">Supervisor / Advisor</option>
              <option value="Admin">Workspace Admin</option>
            </select>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Academic or Work Email</label>
            <input
              type="email"
              placeholder="name@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.submitBtn}>
            Sign In
          </button>
        </form>

        <div style={styles.footer}>
          <Link to="/" style={styles.link}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageWrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F6F5F0",
    padding: "24px",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    backgroundColor: "#FFFFFF",
    borderRadius: "14px",
    padding: "32px",
    boxShadow: "0 14px 30px rgba(15, 61, 62, 0.08)",
    border: "1px solid #E2DDD5",
  },
  header: {
    marginBottom: "24px",
    textAlign: "center",
  },
  badge: {
    display: "inline-block",
    backgroundColor: "#FEF3C7",
    color: "#B45309",
    fontWeight: "600",
    fontSize: "12px",
    padding: "4px 12px",
    borderRadius: "999px",
    border: "1px solid #FDE68A",
    marginBottom: "10px",
  },
  title: {
    margin: "0 0 8px 0",
    fontSize: "25px",
    fontWeight: "700",
    color: "#182221",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    margin: 0,
    fontSize: "14px",
    color: "#52605E",
    lineHeight: 1.55,
  },
  errorBox: {
    backgroundColor: "#FEF2F2",
    color: "#B91C1C",
    border: "1px solid #FECACA",
    borderRadius: "8px",
    padding: "10px 12px",
    fontSize: "13px",
    marginBottom: "16px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#182221",
  },
  input: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #D6D1C7",
    fontSize: "14px",
    color: "#182221",
    outline: "none",
    backgroundColor: "#FAF9F6",
  },
  submitBtn: {
    marginTop: "6px",
    padding: "11px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#0F3D3E",
    color: "#FFFFFF",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
  footer: {
    marginTop: "20px",
    textAlign: "center",
  },
  link: {
    color: "#B45309",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "600",
  },
};

export default Login;