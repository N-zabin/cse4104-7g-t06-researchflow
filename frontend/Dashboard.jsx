import React, { useState } from "react";
import { Link } from "react-router-dom";

const defaultWorkspaces = [
  {
    id: "ws-1",
    name: "Literature Review & Synthesis",
    description: "Core papers, methodology comparisons, and research gap analysis.",
  },
  {
    id: "ws-2",
    name: "AI-Assisted Academic Search",
    description: "Evaluating retrieval pipelines, datasets, and synthesis quality.",
  },
];

function Dashboard() {
  const [workspaces, setWorkspaces] = useState(() => {
    try {
      const saved = localStorage.getItem("researchflow_workspaces");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return defaultWorkspaces;
  });

  const [activeWorkspaceId, setActiveWorkspaceId] = useState(() => {
    try {
      return localStorage.getItem("researchflow_active_workspace") || "ws-1";
    } catch {
      return "ws-1";
    }
  });

  const [newWsName, setNewWsName] = useState("");
  const [newWsDesc, setNewWsDesc] = useState("");
  const [wsNotice, setWsNotice] = useState("");
  const [paperQuery, setPaperQuery] = useState("");
const [searchResults, setSearchResults] = useState([]);
const [searchNotice, setSearchNotice] = useState("");
const [pdfFile, setPdfFile] = useState(null);
  const [pdfNotice, setPdfNotice] = useState("");

  const [activeTab, setActiveTab] = useState("matrix");
  const [searchTerm, setSearchTerm] = useState("");
  const [newPaperTitle, setNewPaperTitle] = useState("");
  const [newMethodology, setNewMethodology] = useState("");
  const [newFinding, setNewFinding] = useState("");
const mockCatalog = [
    {
      id: "cat-1",
      title: "Retrieval-Augmented Generation for Structured Scientific Literature Reviews",
      authors: "Karim, Ahmed & Hossain",
      year: "2026",
      methodology: "Dense Passage Retrieval + LLM Citation Grounding",
      dataset: "arXiv CS & PubMed",
      finding: "Improves factual citation alignment across multi-paper synthesis tasks.",
      status: "Synthesized",
    },
    {
      id: "cat-2",
      title: "Graph-Based Gap Identification in Biomedical Research Corpora",
      authors: "Nair & Lindqvist",
      year: "2025",
      methodology: "Citation Graph + Topic Clustering",
      dataset: "OpenAlex Bio",
      finding: "Highlights under-explored intervention cohorts and longitudinal metrics.",
      status: "Reviewed",
    },
    {
      id: "cat-3",
      title: "Low-Latency Document Parsing for Multi-Column Research PDFs",
      authors: "Diaz, Wu & Rahman",
      year: "2026",
      methodology: "Layout-Aware Parser + Table Extractor",
      dataset: "PubLayNet & SciPDF",
      finding: "Preserves equation blocks and experimental tables with high fidelity.",
      status: "In Progress",
    },
  ];

  const [papers, setPapers] = useState([
    {
      id: 1,
      title: "Transformer Architectures for Low-Resource Scientific Synthesis",
      authors: "Rahman et al.",
      year: "2026",
      methodology: "Fine-tuned Encoder-Decoder + RAG",
      dataset: "SciLit-120K",
      finding: "Reduced hallucination rate by 34% in multi-document abstract summarization.",
      status: "Synthesized",
    },
    {
      id: 2,
      title: "Automated Literature Matrix Generation Using Graph Neural Networks",
      authors: "Chen & Patel",
      year: "2025",
      methodology: "Heterogeneous Citation Graph + LLM",
      dataset: "Semantic Scholar Open",
      finding: "Achieved 89.2% F1-score in extracting comparative evaluation metrics.",
      status: "Reviewed",
    },
    {
      id: 3,
      title: "Cross-Domain Research Gap Detection via Semantic Clustering",
      authors: "Alvarez et al.",
      year: "2026",
      methodology: "Dense Embedding + HDBSCAN",
      dataset: "arXiv CS & BioMed",
      finding: "Identified 42 emerging interdisciplinary clusters across recent preprints.",
      status: "In Progress",
    },
  ]);

  const activeWorkspace =
    workspaces.find((w) => w.id === activeWorkspaceId) || workspaces[0];

  const handleSelectWorkspace = (id) => {
    setActiveWorkspaceId(id);
    setWsNotice("");
    try {
      localStorage.setItem("researchflow_active_workspace", id);
    } catch {
      // ignore storage errors
    }
  };

  const handleCreateWorkspace = (e) => {
    e.preventDefault();
    setWsNotice("");

    if (!newWsName.trim()) {
      setWsNotice("Please enter a workspace name.");
      return;
    }

    const created = {
      id: `ws-${Date.now()}`,
      name: newWsName.trim(),
      description: newWsDesc.trim() || "Research workspace in ResearchFlow.",
    };

    const updated = [...workspaces, created];
    setWorkspaces(updated);
    setActiveWorkspaceId(created.id);
    setNewWsName("");
    setNewWsDesc("");
    setWsNotice(`Workspace "${created.name}" created and selected.`);

    try {
      localStorage.setItem("researchflow_workspaces", JSON.stringify(updated));
      localStorage.setItem("researchflow_active_workspace", created.id);
    } catch {
      // ignore storage errors
    }
  };

  const handleAddPaper = (e) => {
    e.preventDefault();
    if (!newPaperTitle.trim() || !newMethodology.trim()) return;

    const entry = {
      id: Date.now(),
      title: newPaperTitle,
      authors: "Added by You",
      year: "2026",
      methodology: newMethodology,
      dataset: "Custom Corpus",
      finding: newFinding || "Pending full AI synthesis.",
      status: "Synthesized",
    };

    setPapers([entry, ...papers]);
    setNewPaperTitle("");
    setNewMethodology("");
    setNewFinding("");
  };
const handlePaperSearch = (e) => {
    e.preventDefault();
    const q = paperQuery.trim().toLowerCase();

    if (!q) {
      setSearchResults(mockCatalog);
      setSearchNotice(`Showing ${mockCatalog.length} sample academic papers.`);
      return;
    }

    const matched = mockCatalog.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.authors.toLowerCase().includes(q) ||
        item.methodology.toLowerCase().includes(q) ||
        item.dataset.toLowerCase().includes(q)
    );

    setSearchResults(matched);
    setSearchNotice(
      matched.length > 0
        ? `Found ${matched.length} matching paper(s) for "${paperQuery.trim()}".`
        : `No papers matched "${paperQuery.trim()}". Try keywords like RAG, Graph, or PDF.`
    );
  };

  const handleImportPaper = (paper) => {
    const alreadyExists = papers.some((p) => p.title === paper.title);
    if (alreadyExists) {
      setSearchNotice(`"${paper.title}" is already in your Literature Matrix.`);
      return;
    }

    const newEntry = {
      ...paper,
      id: Date.now(),
    };

    setPapers([newEntry, ...papers]);
    setSearchNotice(`Added "${paper.title}" to Literature Matrix.`);
  };
const handlePdfChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPdfFile(null);
      return;
    }

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setPdfFile(null);
      setPdfNotice("Please select a valid .pdf file.");
      return;
    }

    setPdfFile(file);
    setPdfNotice(`Selected "${file.name}" (${(file.size / 1024).toFixed(1)} KB).`);
  };

  const handlePdfUpload = (e) => {
    e.preventDefault();

    if (!pdfFile) {
      setPdfNotice("Choose a .pdf research paper first.");
      return;
    }

    const cleanTitle = pdfFile.name.replace(/\.pdf$/i, "");
    const sizeKb = (pdfFile.size / 1024).toFixed(1);

    const newPdfEntry = {
      id: Date.now(),
      title: cleanTitle,
      authors: "Uploaded PDF Document",
      year: "2026",
      methodology: `PDF File (${sizeKb} KB) • Pending Extraction`,
      dataset: "Local PDF Upload",
      finding: "Uploaded via UC-05; ready for parsing and synthesis.",
      status: "In Progress",
    };

    setPapers([newPdfEntry, ...papers]);
    setPdfNotice(`Added "${cleanTitle}" from PDF to Literature Matrix.`);
    setPdfFile(null);
    e.target.reset();
  };
  const filteredPapers = papers.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.methodology.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.authors.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.layout}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.brand}>
          <span style={styles.brandDot}></span>
          <span style={styles.brandName}>ResearchFlow</span>
        </div>

        <nav style={styles.sideNav}>
          <button
            onClick={() => setActiveTab("matrix")}
            style={activeTab === "matrix" ? styles.sideBtnActive : styles.sideBtn}
          >
            Literature Matrix
          </button>
          <button
            onClick={() => setActiveTab("synthesis")}
            style={activeTab === "synthesis" ? styles.sideBtnActive : styles.sideBtn}
          >
            AI Synthesis Studio
          </button>
          <button
            onClick={() => setActiveTab("add")}
            style={activeTab === "add" ? styles.sideBtnActive : styles.sideBtn}
          >
            + Add Paper to Workspace
          </button>
        </nav>

        <div style={styles.sideFooter}>
          <Link to="/" style={styles.sideLink}>← Home Page</Link>
          <Link to="/login" style={styles.sideLink}>Sign Out</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Top Bar */}
        <header style={styles.topbar}>
          <div>
            <span style={styles.workspaceBadge}>Active Workspace</span>
            <h1 style={styles.pageTitle}>{activeWorkspace?.name}</h1>
          </div>
          <input
            type="text"
            placeholder="Filter papers by title, author, or method..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.filterInput}
          />
        </header>

        {/* UC-03: Workspace Switcher & Create Workspace */}
        <section style={styles.workspaceCard}>
          <div style={styles.workspaceTopRow}>
            <div>
              <span style={styles.ucTag}>UC-03 • Workspace Management</span>
              <p style={styles.workspaceDesc}>{activeWorkspace?.description}</p>
            </div>

            <div style={styles.switcherBox}>
              <label htmlFor="workspaceSelect" style={styles.switcherLabel}>
                Switch Workspace:
              </label>
              <select
                id="workspaceSelect"
                value={activeWorkspace?.id || ""}
                onChange={(e) => handleSelectWorkspace(e.target.value)}
                style={styles.selectInput}
              >
                {workspaces.map((ws) => (
                  <option key={ws.id} value={ws.id}>
                    {ws.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <form onSubmit={handleCreateWorkspace} style={styles.wsForm}>
            <input
              type="text"
              placeholder="New workspace name (e.g., Computer Vision & Medical AI)"
              value={newWsName}
              onChange={(e) => setNewWsName(e.target.value)}
              style={styles.wsInput}
            />
            <input
              type="text"
              placeholder="Short description (optional)"
              value={newWsDesc}
              onChange={(e) => setNewWsDesc(e.target.value)}
              style={styles.wsDescInput}
            />
            <button type="submit" style={styles.primaryBtn}>
              + Create Workspace
            </button>
          </form>

          {wsNotice && <div style={styles.wsNotice}>{wsNotice}</div>}
        </section>
{/* UC-04: Academic Paper Search */}
        <section style={styles.searchCard}>
          <div style={styles.workspaceTopRow}>
            <div>
              <span style={styles.ucTag}>UC-04 • Academic Paper Search</span>
              <h2 style={styles.panelTitle}>Search & Import Research Papers</h2>
            </div>
          </div>
          {/* UC-05 • PDF Upload & Parsing */}
        <section style={styles.uploadCard}>
          <div style={styles.cardTopRow}>
            <h2 style={styles.cardTitle}>Upload Research Paper (PDF)</h2>
            <span style={styles.ucTag}>UC-05 • PDF Upload</span>
          </div>

          <form onSubmit={handlePdfUpload} style={styles.uploadForm}>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handlePdfChange}
              style={styles.fileInput}
            />
            <button type="submit" style={styles.secondaryBtn}>
              Upload &amp; Add to Matrix
            </button>
          </form>

          {pdfNotice && <p style={styles.wsNotice}>{pdfNotice}</p>}
        </section>

          <form onSubmit={handlePaperSearch} style={styles.wsForm}>
            <input
              type="text"
              placeholder="Search by keyword, topic, author, or method (e.g., RAG, Graph, PDF)..."
              value={paperQuery}
              onChange={(e) => setPaperQuery(e.target.value)}
              style={styles.wsDescInput}
            />
            <button type="submit" style={styles.primaryBtn}>
              Search Papers
            </button>
          </form>

          {searchNotice && <div style={styles.wsNotice}>{searchNotice}</div>}

          {searchResults.length > 0 && (
            <div style={styles.resultsList}>
              {searchResults.map((item) => (
                <div key={item.id} style={styles.resultItem}>
                  <div style={styles.resultInfo}>
                    <div style={styles.paperTitle}>{item.title}</div>
                    <div style={styles.paperMeta}>
                      {item.authors} • {item.year} • Dataset: {item.dataset}
                    </div>
                    <div style={styles.resultMethod}>Method: {item.methodology}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleImportPaper(item)}
                    style={styles.amberBtn}
                  >
                    + Add to Matrix
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Stats Row */}
        <section style={styles.statsRow}>
          <div style={styles.statCard}>
            <span style={styles.statLabel}>Total Papers</span>
            <strong style={styles.statValue}>{papers.length}</strong>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statLabel}>AI Synthesized</span>
            <strong style={styles.statValue}>
              {papers.filter((p) => p.status === "Synthesized").length}
            </strong>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statLabel}>Identified Gaps</span>
            <strong style={styles.statValueAccent}>4 Key Gaps</strong>
          </div>
        </section>

        {/* Tab 1: Literature Matrix */}
        {activeTab === "matrix" && (
          <section style={styles.panel}>
            <div style={styles.panelHeader}>
              <h2 style={styles.panelTitle}>Structured Literature Matrix</h2>
              <button onClick={() => setActiveTab("add")} style={styles.amberBtn}>
                + Add Entry
              </button>
            </div>

            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Paper & Authors</th>
                    <th style={styles.th}>Methodology</th>
                    <th style={styles.th}>Dataset</th>
                    <th style={styles.th}>Key Finding</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPapers.map((paper) => (
                    <tr key={paper.id} style={styles.tr}>
                      <td style={styles.td}>
                        <div style={styles.paperTitle}>{paper.title}</div>
                        <div style={styles.paperMeta}>
                          {paper.authors} • {paper.year}
                        </div>
                      </td>
                      <td style={styles.td}>{paper.methodology}</td>
                      <td style={styles.td}>{paper.dataset}</td>
                      <td style={styles.td}>{paper.finding}</td>
                      <td style={styles.td}>
                        <span style={styles.statusPill}>{paper.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Tab 2: AI Synthesis */}
        {activeTab === "synthesis" && (
          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>Cross-Paper AI Synthesis Brief</h2>
            <p style={styles.synthesisText}>
              Across your <strong>{papers.length} selected studies</strong>, hybrid retrieval-augmented architectures and graph-based citation modeling consistently outperform standalone prompt-based extraction on structured academic benchmarks.
            </p>
            <div style={styles.highlightBox}>
              <strong style={styles.highlightTitle}>Recommended Research Gap:</strong>
              <p style={styles.highlightDesc}>
                Limited evaluation exists for real-time contradiction detection when synthesizing conflicting experimental metrics across multi-year longitudinal studies.
              </p>
            </div>
          </section>
        )}

        {/* Tab 3: Add Paper Form */}
        {activeTab === "add" && (
          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>Add Research Paper to Matrix</h2>
            <form onSubmit={handleAddPaper} style={styles.form}>
              <div style={styles.field}>
                <label style={styles.label}>Paper Title</label>
                <input
                  type="text"
                  placeholder="e.g., Efficient Multimodal Citation Verification"
                  value={newPaperTitle}
                  onChange={(e) => setNewPaperTitle(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Methodology / Model</label>
                <input
                  type="text"
                  placeholder="e.g., Contrastive Learning + Graph Attention"
                  value={newMethodology}
                  onChange={(e) => setNewMethodology(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Key Finding</label>
                <input
                  type="text"
                  placeholder="Main experimental result or contribution"
                  value={newFinding}
                  onChange={(e) => setNewFinding(e.target.value)}
                  style={styles.input}
                />
              </div>
              <button type="submit" style={styles.primaryBtn}>
                Save to Literature Matrix
              </button>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#F6F5F0",
    color: "#182221",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  sidebar: {
    width: "250px",
    backgroundColor: "#0F3D3E",
    color: "#FFFFFF",
    padding: "24px 18px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    paddingBottom: "20px",
    borderBottom: "1px solid rgba(255,255,255,0.12)",
  },
  brandDot: {
    width: "12px",
    height: "12px",
    borderRadius: "3px",
    backgroundColor: "#F59E0B",
  },
  brandName: {
    fontSize: "19px",
    fontWeight: "700",
    letterSpacing: "-0.02em",
  },
  uploadCard: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2DDD5",
    borderRadius: "12px",
    padding: "18px 20px",
    marginBottom: "22px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  uploadForm: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
  },
  fileInput: {
    flex: "1 1 280px",
    fontSize: "13px",
    color: "#182221",
    padding: "8px 10px",
    borderRadius: "8px",
    border: "1px solid #D6D1C7",
    backgroundColor: "#FAF9F6",
  },
  sideNav: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginTop: "24px",
    flex: 1,
  },
  sideBtn: {
    textAlign: "left",
    backgroundColor: "transparent",
    color: "#CBD5E1",
    border: "none",
    padding: "11px 14px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
  },
  sideBtnActive: {
    textAlign: "left",
    backgroundColor: "rgba(255, 255, 255, 0.14)",
    color: "#FFFFFF",
    border: "none",
    padding: "11px 14px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  sideFooter: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    paddingTop: "16px",
    borderTop: "1px solid rgba(255,255,255,0.12)",
  },
  sideLink: {
    color: "#FDE68A",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: "500",
  },
  main: {
    flex: 1,
    padding: "28px 36px",
    overflowX: "auto",
  },
  topbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
    marginBottom: "20px",
  },
  workspaceBadge: {
    display: "inline-block",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "#B45309",
    backgroundColor: "#FEF3C7",
    padding: "3px 10px",
    borderRadius: "999px",
    marginBottom: "6px",
  },
  pageTitle: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
    color: "#182221",
  },
  filterInput: {
    width: "290px",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #D6D1C7",
    backgroundColor: "#FFFFFF",
    fontSize: "14px",
    outline: "none",
  },
  workspaceCard: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2DDD5",
    borderRadius: "12px",
    padding: "18px 20px",
    marginBottom: "22px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  workspaceTopRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
  },
  ucTag: {
    display: "inline-block",
    fontSize: "11px",
    fontWeight: "700",
    color: "#B45309",
    backgroundColor: "#FEF3C7",
    padding: "3px 10px",
    borderRadius: "999px",
    marginBottom: "6px",
  },
  workspaceDesc: {
    margin: 0,
    fontSize: "13.5px",
    color: "#52605E",
  },
  switcherBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  switcherLabel: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#182221",
  },
  selectInput: {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid #D6D1C7",
    backgroundColor: "#F6F5F0",
    color: "#182221",
    fontSize: "13px",
    fontWeight: "600",
  },
  wsForm: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    paddingTop: "12px",
    borderTop: "1px solid #EFECE6",
  },
  wsInput: {
    flex: "1 1 220px",
    padding: "9px 12px",
    borderRadius: "8px",
    border: "1px solid #D6D1C7",
    backgroundColor: "#FAF9F6",
    fontSize: "13px",
  },
  wsDescInput: {
    flex: "2 1 260px",
    padding: "9px 12px",
    borderRadius: "8px",
    border: "1px solid #D6D1C7",
    backgroundColor: "#FAF9F6",
    fontSize: "13px",
  },
  wsNotice: {
    fontSize: "12.5px",
    fontWeight: "600",
    color: "#0F3D3E",
  },
  searchCard: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2DDD5",
    borderRadius: "12px",
    padding: "18px 20px",
    marginBottom: "22px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  resultsList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "6px",
  },
  resultItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #EFECE6",
    backgroundColor: "#FAF9F6",
  },
  resultInfo: {
    flex: "1 1 320px",
  },
  resultMethod: {
    fontSize: "12.5px",
    color: "#182221",
    marginTop: "4px",
  },

  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    marginBottom: "24px",
  },
  statCard: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2DDD5",
    borderRadius: "10px",
    padding: "18px 20px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  statLabel: {
    fontSize: "13px",
    color: "#52605E",
    fontWeight: "500",
  },
  statValue: {
    fontSize: "22px",
    color: "#0F3D3E",
    fontWeight: "700",
  },
  statValueAccent: {
    fontSize: "22px",
    color: "#B45309",
    fontWeight: "700",
  },
  panel: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2DDD5",
    borderRadius: "12px",
    padding: "24px",
  },
  panelHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "18px",
  },
  panelTitle: {
    margin: "0 0 12px 0",
    fontSize: "18px",
    fontWeight: "700",
    color: "#182221",
  },
  amberBtn: {
    backgroundColor: "#B45309",
    color: "#FFFFFF",
    border: "none",
    padding: "9px 14px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
  },
  tableWrap: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
  },
  th: {
    padding: "12px",
    borderBottom: "2px solid #E2DDD5",
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    color: "#52605E",
  },
  tr: {
    borderBottom: "1px solid #EFECE6",
  },
  td: {
    padding: "14px 12px",
    fontSize: "14px",
    verticalAlign: "top",
    lineHeight: 1.45,
  },
  paperTitle: {
    fontWeight: "600",
    color: "#0F3D3E",
    marginBottom: "3px",
  },
  paperMeta: {
    fontSize: "12px",
    color: "#52605E",
  },
  statusPill: {
    display: "inline-block",
    backgroundColor: "#E6F0F0",
    color: "#0F3D3E",
    fontSize: "12px",
    fontWeight: "600",
    padding: "3px 10px",
    borderRadius: "999px",
  },
  synthesisText: {
    fontSize: "15px",
    color: "#182221",
    lineHeight: 1.65,
    marginBottom: "18px",
  },
  highlightBox: {
    backgroundColor: "#FEF3C7",
    border: "1px solid #FDE68A",
    borderRadius: "10px",
    padding: "16px 18px",
  },
  highlightTitle: {
    display: "block",
    color: "#92400E",
    fontSize: "14px",
    marginBottom: "6px",
  },
  highlightDesc: {
    margin: 0,
    fontSize: "14px",
    color: "#78350F",
    lineHeight: 1.55,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    maxWidth: "520px",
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
    width: "fit-content",
  },
};

export default Dashboard;