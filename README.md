# 🔬 ResearchFlow – An Intelligent Research Discovery, Analysis and Collaboration Platform

ResearchFlow is an AI-powered research platform designed to help students, researchers, and research teams discover academic papers, analyze research documents, organize literature reviews, identify potential research gaps, and collaborate through shared research workspaces.

By integrating academic paper discovery, PDF processing, AI-assisted analysis, literature review management, and collaboration features, ResearchFlow aims to make academic research more organized and efficient.

---

## 1. Problem Statement

Students and researchers often face difficulties when conducting literature reviews and analyzing multiple research papers. Finding relevant publications, understanding lengthy documents, comparing methodologies and findings, organizing research information, and identifying potential research gaps require significant time and manual effort.

Existing academic platforms provide paper discovery and publication information, but researchers may still need separate tools for analysis, comparison, literature organization, and collaboration.

ResearchFlow aims to address these challenges by providing an integrated platform for academic research discovery, analysis, organization, and collaboration with the assistance of Artificial Intelligence.

## 2. Project Objectives

- Provide a centralized platform for discovering academic research papers.
- Extract and organize important information from research paper PDFs.
- Generate AI-assisted summaries and research analysis.
- Compare research methodologies, findings, and limitations.
- Create and manage structured literature review matrices.
- Suggest potential research gaps based on analyzed papers.
- Support collaboration among research team members.
- Generate organized research reports for academic use.

## 3. Team Information

| Information | Details |
|---|---|
| Project Title | ResearchFlow – An Intelligent Research Discovery, Analysis and Collaboration Platform |
| Course | Software Development III |
| Course Code | CSE 4104 |
| Section | 7G |
| Team ID | CSE4104-7G-T06 |
| Institution | Northern University of Business and Technology Khulna (NUBTK) |

## 4. Team Members

| Name | Student ID | Responsibility |
|---|---|---|
| Fahim Mahmood | 11230321489 | Team Leader & Backend Development |
| Adiba Ahmed Jhilik | 11230321485 | Frontend Development |
| Mehezabin Maria | 11230321314 | AI Integration, Database Management & Research Analysis |

## 5. Target Users

- University Students
- Undergraduate Researchers
- Postgraduate Students
- Thesis Candidates
- Academic Researchers
- Research Assistants
- Research Teams
- Research Supervisors

## 6. Proposed Features

### User and Account Management
- User registration and login.
- User profile management.
- Workspace-based access and permissions.

### Academic Paper Discovery
- Search academic papers using keywords, titles, or author names.
- Retrieve academic publication metadata through OpenAlex and Crossref.
- View paper information, including title, authors, publication year, abstract, and source link.
- Save relevant papers to research workspaces.

### PDF Upload and Processing
- Upload research papers in PDF format.
- Validate uploaded files.
- Extract readable text from PDF documents using PyMuPDF.
- Store uploaded file information for further analysis.

### AI-Assisted Research Analysis
- Generate structured research paper analysis.
- Extract research objectives, methodologies, datasets, findings, and limitations.
- Analyze and compare multiple research papers.
- Identify similarities, differences, and contradictory findings.

### Literature Review Matrix
- Generate structured literature review matrix entries.
- Organize research information into categories such as methodology, datasets, findings, and limitations.
- Edit and update matrix entries.

### Research Gap Suggestions
- Suggest potential research gaps based on analyzed papers.
- Provide supporting paper references where available.
- Allow researchers to review and verify AI-generated suggestions.

### Research Trend Visualization
- Visualize publication trends and research information.
- Present relevant research data through charts and visual representations.

### Collaborative Workspaces
- Create research workspaces.
- Invite workspace members.
- Access shared research materials.
- Add comments to shared research materials.

### Research Report Export
- Export organized research information.
- Generate PDF research reports containing selected papers, analysis, and literature review information.

**Note:** These are the proposed system features. Some features are still under development and will be implemented progressively.

## 7. Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Python, Django |
| API Framework | Django REST Framework |
| Database | PostgreSQL |
| AI Service | Google Gemini API |
| AI Workflow Orchestration | LangGraph |
| PDF Text Extraction | PyMuPDF |
| Academic Paper Discovery | OpenAlex API, Crossref API |
| Version Control | Git, GitHub |
| Frontend Deployment | Vercel (Planned) |
| Backend Deployment | Render (Planned) |

## 8. System Architecture

ResearchFlow follows a client-server architecture.

- **Frontend:** React.js provides the user interface for authentication, dashboards, workspaces, academic paper search, PDF upload, analysis, and result display.
- **Backend:** Django and Django REST Framework handle authentication, request validation, application logic, database operations, PDF processing, and external service communication.
- **Database:** PostgreSQL stores user information, workspaces, papers, uploaded file metadata, AI analysis, literature matrices, and collaboration data.
- **PDF Processing:** PyMuPDF extracts readable text from supported PDF documents.
- **AI Workflow:** LangGraph coordinates AI analysis tasks and communicates with the Google Gemini API.
- **External Academic APIs:** OpenAlex and Crossref provide academic publication metadata.

### Architecture Overview

```text
React.js Frontend
        |
        | HTTP / REST API
        |
Django REST Framework
        |
        |-------------------- PostgreSQL
        |
        |-------------------- OpenAlex API
        |
        |-------------------- Crossref API
        |
        |-------------------- PyMuPDF
                                  |
                              LangGraph
                                  |
                          Google Gemini API
```

The backend validates requests, manages application logic, processes data, and controls communication between the frontend, database, AI services, and external academic APIs.

## 9. System Workflow

1. The researcher registers or logs in.
2. The researcher creates or selects a workspace.
3. The researcher searches for academic papers through external academic APIs or uploads PDF documents.
4. The backend validates requests and uploaded files.
5. PyMuPDF extracts readable text from supported PDFs.
6. The researcher requests AI-assisted analysis.
7. LangGraph coordinates the analysis workflow using Google Gemini.
8. The backend receives and processes the generated response.
9. The analysis results can be stored in PostgreSQL.
10. The researcher views, organizes, compares, and verifies research information.
11. Researchers can generate literature review matrices, explore potential research gaps, collaborate, and export research reports as the corresponding features are implemented.

## 10. Database Design

ResearchFlow uses PostgreSQL as its primary relational database.

The database design follows the approved Week 04 System Design and Entity Relationship Diagram and defines nine core entities.

| Entity | Purpose |
|---|---|
| User | Stores user account information. |
| Workspace | Stores research workspace details. |
| WorkspaceMember | Maintains workspace membership and roles. |
| Paper | Stores academic paper metadata. |
| PaperFile | Stores uploaded PDF file information. |
| Analysis | Stores AI-generated research analysis. |
| Matrix | Stores literature review matrix information. |
| MatrixEntry | Stores individual literature matrix entries. |
| Comment | Stores comments added to workspace research materials. |

### Main Relationships

- One user can create multiple workspaces.
- One user can belong to multiple workspaces.
- One workspace can contain multiple workspace members.
- One workspace can contain multiple research papers.
- One paper can have associated uploaded PDF files.
- One paper can have multiple analysis records.
- One workspace can contain multiple literature matrices.
- One matrix can contain multiple matrix entries.
- One workspace can contain multiple comments.
- One user can create multiple comments.

**Implementation Note:** The logical User entity in the approved database design is currently handled using Django's built-in `auth.User` model. The other application entities are implemented through Django models.

**Optional Extensions:** `ResearchGap` and `GapReference` are proposed additional database tables. They are not included among the nine core entities.

For more details, see [`database/Database_Design.md`](database/Database_Design.md).

## 11. User Roles

| Role | Responsibilities |
|---|---|
| Visitor | Register an account and access the login process. |
| Researcher | Search papers, upload documents, request AI analysis, organize literature reviews, and explore potential research gaps. |
| Workspace Owner | Create workspaces, manage workspace members, and invite researchers. |
| Workspace Member | Access shared research materials and contribute to shared research activities and comments. |
| Administrator | Manage user accounts and platform-level records. |

Workspace access and permissions will be enforced through the backend.

## 12. AI Integration

ResearchFlow uses Artificial Intelligence to assist with research paper analysis, information extraction, literature matrix generation, and potential research gap discovery.

### AI Technologies

| Component | Technology | Purpose |
|---|---|---|
| AI Service | Google Gemini API | Natural language research analysis |
| Workflow Orchestration | LangGraph | Coordinate AI analysis tasks |
| PDF Processing | PyMuPDF | Extract readable text from research papers |
| Backend | Django REST Framework | Manage AI requests and responses |
| Data Storage | PostgreSQL | Store research information and analysis records |

### AI Processing Modules

- **Paper Analysis:** Extract research objectives, methodology, datasets, findings, limitations, and references.
- **Literature Matrix Generation:** Organize paper analysis into structured literature review fields.
- **Research Gap Analysis:** Identify common limitations and suggest potential research directions based on provided paper analyses.

### AI Workflow

```text
Researcher Input
       |
React.js Frontend
       |
Django REST Backend
       |
PyMuPDF Text Extraction
       |
LangGraph Workflow
       |
Google Gemini API
       |
Generated Analysis
       |
PostgreSQL
       |
Frontend Result Display
```

**PDF Processing Note:** OCR is not included in the initial PDF-processing workflow. The system extracts readable text from supported PDF documents.

## 13. AI Safety and Limitations

- AI-generated content will be clearly labelled.
- AI-generated research information must be verified against the original papers.
- Supporting source references will be retained where available.
- Missing information should be reported as unavailable rather than invented.
- Potential research gaps are suggestions and do not guarantee that a research gap exists.
- AI-generated results will not replace researchers' academic judgment or human verification.
- Gemini API credentials must remain on the backend and must not be exposed in frontend code or public repositories.

## 14. API Design

ResearchFlow uses RESTful APIs developed with Django REST Framework.

Normal API requests and responses use JSON, while PDF uploads use `multipart/form-data`.

### Currently Implemented API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register/` | User registration |
| POST | `/api/token/` | User login and token generation |
| POST | `/api/token/refresh/` | Refresh access token |
| POST | `/api/auth/logout/` | User logout |
| GET | `/api/users/me/` | Retrieve authenticated user profile |
| GET, POST | `/api/auth/papers/` | Retrieve and create research papers |
| POST | `/api/auth/papers/upload/` | Upload and process a research paper PDF |
| POST | `/api/auth/papers/analyze/` | Generate AI-assisted paper analysis |

### Planned API Groups

| API Group | Purpose |
|---|---|
| Workspace Management | Create workspaces, manage members, and access shared materials |
| Academic Paper Discovery | Search academic papers through OpenAlex and Crossref |
| Literature Matrix | Generate and edit literature review matrices |
| Collaboration | Add and retrieve workspace comments |
| Research Trends | Retrieve trend visualization data |
| Reports | Generate and export PDF research reports |
| Administration | Manage user accounts |

Protected APIs require authentication and appropriate backend permission checks.

**Note:** The currently implemented endpoints are part of the initial backend implementation. Additional API groups will be developed as the project progresses.

## 15. Project Scope

### Included in the Project

- User registration, login, and profile management.
- Research workspace creation and management.
- Academic paper discovery through OpenAlex and Crossref.
- PDF uploading and text extraction.
- AI-assisted research paper analysis.
- Literature review matrix generation and editing.
- Research paper comparison.
- Potential research gap suggestions with supporting references where available.
- Research trend visualization.
- Workspace collaboration and comments.
- PDF research report generation and export.

### Limitations

- AI-generated information may require verification.
- PDF text extraction quality may depend on document format.
- External academic API and AI service availability may affect functionality.
- The platform will support research assistance and organization; it will not guarantee AI-generated research correctness or replace academic supervision and human evaluation.
- OCR is not included in the initial PDF-processing scope.

## 16. Repository Structure

The repository is organized into the following main directories:

```text
cse4104-7g-t06-researchflow/
│
├── ai_engine/
│   ├── gemini_client.py
│   ├── matrix_generator.py
│   ├── pdf_extractor.py
│   ├── research_gap_analyzer.py
│   ├── research_workflow.py
│   └── requirements.txt
│
├── backend/
│   ├── ResearchFlow/
│   ├── users/
│   ├── postman/
│   ├── manage.py
│   └── requirements.txt
│
├── database/
│   └── Database_Design.md
│
├── design/
│   └── ResearchFlow_UI_UX_Design.pdf
│
├── documentation/
│   ├── Project Proposal
│   ├── Software Requirements Specification
│   ├── System Design
│   ├── Entity Relationship Diagram
│   ├── System Architecture Diagram
│   ├── Use Case Diagram
│   └── Research_Gap_Analysis.md
│
├── frontend/
│
├── .gitignore
└── README.md
```

**Note:** The repository structure is maintained throughout development. Local virtual environment files and Python cache files are excluded from version control.

## 17. Development Workflow

1. Requirement Analysis and Project Planning
2. System Design and Database Design
3. UI/UX Design
4. Backend Development and Database Implementation
5. Frontend Development
6. AI Integration
7. Frontend and Backend Integration
8. Testing and Debugging
9. Deployment and Final Documentation

## 18. Project Status

**Current Status:** Backend Development, Database Implementation, and Initial AI Integration Completed. Further Development and Integration are Ongoing.

The project currently includes:

- PostgreSQL database setup and Django database integration.
- Django REST Framework backend setup.
- User registration, login, logout, and profile APIs.
- Research paper creation and PDF upload APIs.
- PDF text extraction using PyMuPDF.
- AI-assisted research paper analysis using Google Gemini and LangGraph.
- Literature matrix generation and research gap analysis modules.
- Database design and research gap analysis documentation.

Frontend integration, additional feature development, comprehensive testing, and deployment remain part of the ongoing development process.

ResearchFlow is being developed incrementally as part of the Software Development III course.

## 19. Installation and Setup

### Prerequisites

- Python
- Node.js and npm (for frontend development)
- PostgreSQL
- Git
- Visual Studio Code

### Backend Setup

1. Clone the repository:

```bash
git clone https://github.com/N-zabin/cse4104-7g-t06-researchflow.git
```

2. Navigate to the project directory:

```bash
cd cse4104-7g-t06-researchflow
```

3. Create and activate a Python virtual environment:

```bash
python -m venv .venv
```

For Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

4. Install the AI engine dependencies:

```bash
pip install -r ai_engine/requirements.txt
```

5. Install the backend dependencies:

```bash
pip install -r backend/requirements.txt
```

6. Configure PostgreSQL and the required environment variables according to the backend settings.

The backend requires configuration for:

- `DJANGO_SECRET_KEY`
- `DB_PASSWORD`
- `GEMINI_API_KEY`

**Security Note:** Do not commit environment files or API credentials to GitHub.

7. Navigate to the backend directory:

```bash
cd backend
```

8. Run Django system checks and database migrations:

```bash
python manage.py check
python manage.py migrate
```

9. Start the development server:

```bash
python manage.py runserver
```

The backend development server will be available at:

```text
http://127.0.0.1:8000/
```

**Note:** Frontend installation and execution instructions will be added when the frontend implementation and its dependencies are finalized.

## 20. Project Repository

**GitHub Repository:**

https://github.com/N-zabin/cse4104-7g-t06-researchflow

## 21. References

### Technical Documentation

- Django: https://docs.djangoproject.com/
- Django REST Framework: https://www.django-rest-framework.org/
- PostgreSQL: https://www.postgresql.org/docs/
- Google Gemini API: https://ai.google.dev/gemini-api/docs
- LangGraph: https://docs.langchain.com/oss/python/langgraph/overview
- PyMuPDF: https://pymupdf.readthedocs.io/
- OpenAlex API: https://docs.openalex.org/
- Crossref REST API: https://www.crossref.org/documentation/retrieve-metadata/rest-api/

---

**ResearchFlow**  
Software Development III (CSE4104) | Section 7G  
CSE4104-7G-T06  
Northern University of Business and Technology Khulna (NUBTK)