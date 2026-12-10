import React, { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const features = [
    {
      tag: "Discovery",
      title: "Smart Paper Discovery",
      desc: "Search across academic repositories and filter papers by methodology, citations, and relevance.",
    },
    {
      tag: "AI Synthesis",
      title: "AI-Assisted Analysis",
      desc: "Extract key findings, research gaps, and structured summaries from complex PDFs in seconds.",
    },
    {
      tag: "Literature Matrix",
      title: "Automated Literature Matrix",
      desc: "Compare datasets, models, and evaluation metrics side-by-side in an exportable table.",
    },
    {
      tag: "Collaboration",
      title: "Research Workspaces",
      desc: "Organize reading lists, share annotated notes, and collaborate seamlessly with co-authors.",
    },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching papers for:", searchQuery);
  };

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.logoWrap}>
          <span style={styles.logoDot}></span>
          <span style={styles.logoText}>ResearchFlow</span>
        </div>
        <div style={styles.navLinks}>
          <Link to="/" style={styles.navItem}>Home</Link>
          <a href="#features" style={styles.navItem}>Features</a>
          <Link to="/login" style={styles.loginBtn}>Sign In</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header style={styles.hero}>
        <span style={styles.heroBadge}>Academic Research & Literature Studio</span>
        <h1 style={styles.heroTitle}>
          Accelerate Your Literature Review with Precision
        </h1>
        <p style={styles.heroSubtitle}>
          Discover peer-reviewed papers, synthesize findings with AI, and build structured literature matrices in one calm, focused workspace.
        </p>

        <form onSubmit={handleSearch} style={styles.searchBox}>
          <input
            type="text"
            placeholder="Search by topic, paper title, author, or DOI..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchBtn}>
            Explore Papers
          </button>
        </form>
      </header>

      {/* Features Grid */}
      <section id="features" style={styles.featuresSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Built for Deep Academic Workflow</h2>
          <p style={styles.sectionDesc}>
            Everything you need from initial discovery to final literature synthesis.
          </p>
        </div>

        <div style={styles.grid}>
          {features.map((item, index) => (
            <div key={index} style={styles.card}>
              <span style={styles.cardTag}>{item.tag}</span>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#F6F5F0",
    color: "#182221",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 8%",
    backgroundColor: "#FFFFFF",
    borderBottom: "1px solid #E2DDD5",
  },
  logoWrap: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  logoDot: {
    width: "12px",
    height: "12px",
    borderRadius: "3px",
    backgroundColor: "#0F3D3E",
  },
  logoText: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#0F3D3E",
    letterSpacing: "-0.02em",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  },
  navItem: {
    textDecoration: "none",
    color: "#52605E",
    fontSize: "14px",
    fontWeight: "600",
  },
  loginBtn: {
    textDecoration: "none",
    backgroundColor: "#0F3D3E",
    color: "#FFFFFF",
    padding: "9px 18px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
  },
  hero: {
    textAlign: "center",
    padding: "72px 20px 56px",
    maxWidth: "820px",
    margin: "0 auto",
  },
  heroBadge: {
    display: "inline-block",
    backgroundColor: "#FEF3C7",
    color: "#B45309",
    border: "1px solid #FDE68A",
    padding: "5px 14px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "600",
    marginBottom: "18px",
  },
  heroTitle: {
    fontSize: "40px",
    fontWeight: "800",
    color: "#0F3D3E",
    lineHeight: 1.2,
    letterSpacing: "-0.03em",
    margin: "0 0 16px 0",
  },
  heroSubtitle: {
    fontSize: "16px",
    color: "#52605E",
    lineHeight: 1.6,
    maxWidth: "640px",
    margin: "0 auto 32px",
  },
  searchBox: {
    display: "flex",
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: "#FFFFFF",
    padding: "6px",
    borderRadius: "10px",
    border: "1px solid #D6D1C7",
    boxShadow: "0 8px 20px rgba(15, 61, 62, 0.06)",
    gap: "8px",
  },
  searchInput: {
    flex: 1,
    border: "none",
    outline: "none",
    padding: "10px 14px",
    fontSize: "14px",
    color: "#182221",
    backgroundColor: "transparent",
  },
  searchBtn: {
    backgroundColor: "#B45309",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "7px",
    padding: "10px 20px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  featuresSection: {
    padding: "40px 8% 80px",
    maxWidth: "1160px",
    margin: "0 auto",
  },
  sectionHeader: {
    textAlign: "center",
    marginBottom: "36px",
  },
  sectionTitle: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#182221",
    margin: "0 0 8px 0",
  },
  sectionDesc: {
    fontSize: "15px",
    color: "#52605E",
    margin: 0,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2DDD5",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 4px 12px rgba(15, 61, 62, 0.04)",
  },
  cardTag: {
    display: "inline-block",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "#0F3D3E",
    backgroundColor: "#E6F0F0",
    padding: "3px 8px",
    borderRadius: "5px",
    marginBottom: "12px",
  },
  cardTitle: {
    fontSize: "17px",
    fontWeight: "700",
    color: "#182221",
    margin: "0 0 8px 0",
  },
  cardDesc: {
    fontSize: "14px",
    color: "#52605E",
    lineHeight: 1.55,
    margin: 0,
  },
};

export default Home;