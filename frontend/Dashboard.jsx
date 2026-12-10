import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const INITIAL_WORKSPACES = [
  {
    id: 1,
    name: "Literature Review & Synthesis",
    papers: 2,
    members: 3,
    active: true,
  },
  {
    id: 2,
    name: "AI-Assisted Academic Search",
    papers: 1,
    members: 2,
    active: false,
  },
  {
    id: 3,
    name: "Multi-Modal Citation Verification",
    papers: 2,
    members: 1,
    active: false,
  },
];

const RECENT_PAPERS = [
  {
    id: 1,
    title: "Transformer Architectures for Low-Resource Scientific Synthesis",
    meta: "Rahman et al. • 2026",
    source: "Uploaded",
    status: "Completed",
  },
  {
    id: 2,
    title: "Automated Literature Matrix Generation Using Graph Neural Networks",
    meta: "Chen & Patel • 2025",
    source: "Search",
    status: "Processing",
  },
  {
    id: 3,
    title: "Cross-Domain Research Gap Detection via Semantic Clustering",
    meta: "Alvarez et al. • 2026",
    source: "Uploaded",
    status: "Uploaded",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [workspaces, setWorkspaces] = useState(INITIAL_WORKSPACES);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [notice, setNotice] = useState("");

  const activeWorkspace =
    workspaces.find((ws) => ws.active) || workspaces[0];

  const handleGo = (routeOrLabel, fallbackMsg) => {
    setActiveNav(routeOrLabel);
    if (typeof navigate === "function" && routeOrLabel.startsWith("/")) {
      navigate(routeOrLabel);
    } else {
      setNotice(fallbackMsg || `${routeOrLabel} ভিউ সিলেক্ট করা হয়েছে।`);
    }
  };

  const handleOpenWorkspace = (wsId) => {
    setWorkspaces((prev) =>
      prev.map((ws) => ({
        ...ws,
        active: ws.id === wsId,
      }))
    );
    const chosen = workspaces.find((w) => w.id === wsId);
    if (chosen) {
      setNotice(`Active Workspace পরিবর্তন হয়েছে: ${chosen.name}`);
    }
  };

  const handleCreateWorkspace = () => {
    const nextNum = workspaces.length + 1;
    const newWs = {
      id: Date.now(),
      name: `Research Workspace ${nextNum}`,
      papers: 0,
      members: 1,
      active: true,
    };
    setWorkspaces((prev) => [
      newWs,
      ...prev.map((ws) => ({ ...ws, active: false })),
    ]);
    setNotice(`নতুন ওয়ার্কস্পেস তৈরি হয়েছে: ${newWs.name}`);
  };

  const filteredPapers = RECENT_PAPERS.filter((paper) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      paper.title.toLowerCase().includes(q) ||
      paper.meta.toLowerCase().includes(q) ||
      paper.source.toLowerCase().includes(q)
    );
  });

  const navItems = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Workspaces", path: "/workspaces" },
    { label: "Search Papers", path: "/search" },
    { label: "Upload PDF", path: "/upload" },
    { label: "Literature Matrix", path: "/matrix" },
    { label: "AI Assistant", path: "/ai-assistant" },
    { label: "Profile", path: "/profile" },
  ];

  return (
    <div className="rf-shell">
      {/* Left Sidebar */}
      <aside className="rf-sidebar">
        <div className="rf-brand">
          <span className="rf-brand-badge">R</span>
          <span className="rf-brand-text">ResearchFlow</span>
        </div>

        <nav className="rf-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`rf-nav-btn ${
                activeNav === item.label ? "is-active" : ""
              }`}
              onClick={() =>
                handleGo(item.label, `${item.label} সেকশন খোলা হয়েছে।`)
              }
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="rf-sidebar-footer">
          <button
            type="button"
            className="rf-footer-link"
            onClick={() => handleGo("/", "Home Page-এ যাওয়া হচ্ছে।")}
          >
            ← Home Page
          </button>
          <button
            type="button"
            className="rf-footer-link"
            onClick={() => handleGo("/login", "Logout সম্পন্ন হয়েছে।")}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="rf-main-wrap">
        {/* Top Bar */}
        <header className="rf-topbar">
          <div className="rf-search-box">
            <span className="rf-search-icon">🔍</span>
            <input
              type="text"
              className="rf-search-input"
              placeholder="Search papers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="rf-topbar-right">
            <span className="rf-active-pill">
              Active: {activeWorkspace.name}
            </span>
            <div className="rf-user-chip">
              <span className="rf-avatar">U</span>
              <span className="rf-username">User Name</span>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="rf-content">
          {notice && (
            <div className="rf-notice" role="status">
              <span>{notice}</span>
              <button
                type="button"
                className="rf-notice-close"
                onClick={() => setNotice("")}
              >
                ✕
              </button>
            </div>
          )}

          {/* Header Row */}
          <div className="rf-page-header">
            <div>
              <h1 className="rf-title">Welcome back, User</h1>
              <p className="rf-subtitle">
                Active Workspace: {activeWorkspace.name} • 3 papers tracked
              </p>
            </div>

            <button
              type="button"
              className="rf-btn-primary"
              onClick={handleCreateWorkspace}
            >
              Create Workspace
            </button>
          </div>

          {/* Grid: Left (Workspaces + Papers) & Right (Quick Access + Summary) */}
          <div className="rf-grid">
            <div className="rf-col-left">
              {/* Recent Workspaces Card */}
              <section className="rf-card">
                <div className="rf-card-head">
                  <h2 className="rf-card-title">Recent workspaces</h2>
                  <button
                    type="button"
                    className="rf-link-btn"
                    onClick={() =>
                      handleGo("Workspaces", "সব ওয়ার্কস্পেসের তালিকা দেখা হচ্ছে।")
                    }
                  >
                    Manage all →
                  </button>
                </div>

                <div className="rf-ws-list">
                  {workspaces.slice(0, 3).map((ws) => (
                    <div key={ws.id} className="rf-ws-row">
                      <div>
                        <div className="rf-ws-name-row">
                          <span className="rf-ws-name">{ws.name}</span>
                          {ws.active && (
                            <span className="rf-badge-active">Active</span>
                          )}
                        </div>
                        <div className="rf-ws-meta">
                          {ws.papers} papers • {ws.members} members
                        </div>
                      </div>

                      <button
                        type="button"
                        className="rf-btn-outline"
                        onClick={() => handleOpenWorkspace(ws.id)}
                      >
                        Open
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Recent Papers Card */}
              <section className="rf-card">
                <div className="rf-card-head">
                  <h2 className="rf-card-title">Recent papers</h2>
                  <button
                    type="button"
                    className="rf-link-btn"
                    onClick={() =>
                      handleGo(
                        "Literature Matrix",
                        "Literature Review Matrix খোলা হচ্ছে।"
                      )
                    }
                  >
                    Open Literature Matrix →
                  </button>
                </div>

                <div className="rf-table-wrap">
                  <table className="rf-table">
                    <thead>
                      <tr>
                        <th>TITLE</th>
                        <th>SOURCE</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPapers.map((paper) => (
                        <tr key={paper.id}>
                          <td>
                            <div className="rf-paper-title">{paper.title}</div>
                            <div className="rf-paper-meta">{paper.meta}</div>
                          </td>
                          <td className="rf-paper-source">{paper.source}</td>
                          <td>
                            <span
                              className={`rf-status ${
                                paper.status === "Completed"
                                  ? "is-completed"
                                  : paper.status === "Processing"
                                  ? "is-processing"
                                  : "is-uploaded"
                              }`}
                            >
                              {paper.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {filteredPapers.length === 0 && (
                        <tr>
                          <td colSpan={3} className="rf-empty-row">
                            কোনো পেপার পাওয়া যায়নি।
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            {/* Right Column */}
            <aside className="rf-col-right">
              <section className="rf-card">
                <h2 className="rf-card-title rf-mb-14">Quick access</h2>
                <div className="rf-quick-list">
                  <button
                    type="button"
                    className="rf-quick-btn"
                    onClick={() =>
                      handleGo("Search Papers", "Search Papers ভিউ খোলা হচ্ছে।")
                    }
                  >
                    Search Papers
                  </button>
                  <button
                    type="button"
                    className="rf-quick-btn"
                    onClick={() =>
                      handleGo("Upload PDF", "Upload PDF ভিউ খোলা হচ্ছে।")
                    }
                  >
                    Upload PDF
                  </button>
                  <button
                    type="button"
                    className="rf-quick-btn"
                    onClick={() =>
                      handleGo(
                        "Literature Matrix",
                        "Literature Matrix ভিউ খোলা হচ্ছে।"
                      )
                    }
                  >
                    Literature Matrix
                  </button>
                  <button
                    type="button"
                    className="rf-quick-btn"
                    onClick={() =>
                      handleGo("AI Assistant", "AI Assistant ভিউ খোলা হচ্ছে।")
                    }
                  >
                    AI Assistant
                  </button>
                </div>
              </section>

              <section className="rf-summary-card">
                <p className="rf-summary-text">
                  <strong>Workspace Summary:</strong> 3 total papers (1
                  synthesized, 4 research gaps identified).
                </p>
              </section>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}