import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setErrorMsg("Please fill in your full name, email, and password.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    try {
      const registeredUser = {
        fullName: fullName.trim(),
        email: email.trim(),
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(
        "researchflow_registered_user",
        JSON.stringify(registeredUser)
      );
    } catch {
      // ignore storage errors
    }

    setSuccessMsg("Account created successfully. Redirecting to login...");
    setTimeout(() => {
      navigate("/login");
    }, 900);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.brandRow}>
          <span style={styles.brandDot} />
          <span style={styles.brandName}>ResearchFlow</span>
        </div>

        <span style={styles.badge}>UC-01 • Account Registration</span>
        <h1 style={styles.title}>Create Researcher Account</h1>
        <p style={styles.subtitle}>
          Join your research workspace to discover papers, upload PDFs, and
          build structured literature matrices.
        </p>

        {errorMsg && <div style={styles.errorBox}>{errorMsg}</div>}
        {successMsg && <div style={styles.successBox}>{successMsg}</div>}

        <form onSubmit={handleRegister} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              placeholder="e.g., Adiba Ahmed Jhilik"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="name@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Confirm Password</label>
            <input
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.primaryBtn}>
            Register Account
          </button>
        </form>

        <div style={styles.footerLinks}>
          <span style={styles.footerText}>Already have an account?</span>
          <Link to="/login" style={styles.link}>
            Sign In
          </Link>
        </div>

        <div style={styles.backHomeWrap}>
          <Link to="/" style={styles.mutedLink}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#F6F5F0",
    color: "#182221",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    fontFamily:
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "440px",
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2DDD5",
    borderRadius: "14px",
    padding: "32px 28px",
    boxShadow: "0 10px 28px rgba(15, 61, 62, 0.06)",
  },
  brandRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "18px",
  },
  brandDot: {
    width: "12px",
    height: "12px",
    borderRadius: "3px",
    backgroundColor: "#B45309",
    display: "inline-block",
  },
  brandName: {
    fontSize: "19px",
    fontWeight: "700",
    color: "#0F3D3E",
    letterSpacing: "-0.02em",
  },
  badge: {
    display: "inline-block",
    fontSize: "11px",
    fontWeight: "700",
    color: "#B45309",
    backgroundColor: "#FEF3C7",
    padding: "4px 10px",
    borderRadius: "999px",
    marginBottom: "10px",
  },
  title: {
    margin: "0 0 8px 0",
    fontSize: "24px",
    fontWeight: "700",
    color: "#182221",
  },
  subtitle: {
    margin: "0 0 20px 0",
    fontSize: "14px",
    lineHeight: 1.55,
    color: "#52605E",
  },
  errorBox: {
    backgroundColor: "#FEF2F2",
    color: "#B91C1C",
    border: "1px solid #FECACA",
    borderRadius: "8px",
    padding: "10px 12px",
    fontSize: "13px",
    marginBottom: "14px",
  },
  successBox: {
    backgroundColor: "#ECFDF5",
    color: "#065F46",
    border: "1px solid #A7F3D0",
    borderRadius: "8px",
    padding: "10px 12px",
    fontSize: "13px",
    marginBottom: "14px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  field: {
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
    backgroundColor: "#FAF9F6",
    fontSize: "14px",
    outline: "none",
  },
  primaryBtn: {
    marginTop: "6px",
    padding: "11px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#0F3D3E",
    color: "#FFFFFF",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  footerLinks: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "6px",
    fontSize: "13px",
  },
  footerText: {
    color: "#52605E",
  },
  link: {
    color: "#B45309",
    fontWeight: "600",
    textDecoration: "none",
  },
  backHomeWrap: {
    marginTop: "12px",
    textAlign: "center",
  },
  mutedLink: {
    color: "#52605E",
    fontSize: "12px",
    textDecoration: "none",
  },
};

export default Register;