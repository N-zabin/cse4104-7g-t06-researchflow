
# ResearchFlow Database Design

## 1. Overview

This document describes the database structure of the ResearchFlow system based on the approved Week 04 System Design and Entity Relationship Diagram.

**Database Management System:** PostgreSQL

The database supports user management, research workspaces, academic papers, uploaded files, AI analysis, literature matrices, and collaboration.

The SRS defines nine core entities.

## 2. Core Database Entities

The following nine entities are defined as core entities in the Week 04 System Design.

### 2.1 User

- **Primary Key:** user_id
- **Attributes:**
  - full_name
  - email
  - password_hash
  - created_at
  - account_status

### 2.2 Workspace

- **Primary Key:** workspace_id
- **Foreign Key:** owner_id (references User)
- **Attributes:**
  - name
  - description
  - created_at

### 2.3 WorkspaceMember

- **Primary Key:** membership_id
- **Foreign Keys:**
  - workspace_id (references Workspace)
  - user_id (references User)
- **Attributes:**
  - role
  - joined_at

### 2.4 Paper

- **Primary Key:** paper_id
- **Foreign Keys:**
  - added_by (references User)
  - workspace_id (references Workspace)
- **Attributes:**
  - title
  - authors
  - publication_year
  - abstract
  - DOI
  - source_name
  - source_url

### 2.5 PaperFile

- **Primary Key:** file_id
- **Foreign Keys:**
  - paper_id (references Paper)
  - uploaded_by (references User)
- **Attributes:**
  - storage_path
  - original_filename
  - mime_type
  - file_size
  - processing_status

### 2.6 Analysis

- **Primary Key:** analysis_id
- **Foreign Keys:**
  - paper_id (references Paper)
  - requested_by (references User)
- **Attributes:**
  - analysis_type
  - generated_content
  - model_name
  - status
  - created_at

### 2.7 Matrix

- **Primary Key:** matrix_id
- **Foreign Keys:**
  - workspace_id (references Workspace)
  - created_by (references User)
- **Attributes:**
  - title
  - created_at

### 2.8 MatrixEntry

- **Primary Key:** entry_id
- **Foreign Keys:**
  - matrix_id (references Matrix)
  - paper_id (references Paper)
- **Attributes:**
  - method_summary
  - dataset_summary
  - findings
  - limitations
  - source_reference

### 2.9 Comment

- **Primary Key:** comment_id
- **Foreign Keys:**
  - workspace_id (references Workspace)
  - paper_id (references Paper, optional)
  - user_id (references User)
- **Attributes:**
  - body
  - created_at

## 3. Entity Relationships

The following relationships are defined in Section 3.4 of the Week 04 System Design.

| Parent Entity | Child Entity | Cardinality |
|---|---|---|
| User | Workspace | One-to-Many |
| User | WorkspaceMember | One-to-Many |
| Workspace | WorkspaceMember | One-to-Many |
| Workspace | Paper | One-to-Many |
| Paper | PaperFile | One-to-Many |
| Paper | Analysis | One-to-Many |
| Workspace | Matrix | One-to-Many |
| Matrix | MatrixEntry | One-to-Many |
| Paper | MatrixEntry | One-to-Many |
| Workspace | Comment | One-to-Many |
| User | Comment | One-to-Many |

**Note:** WorkspaceMember acts as the junction entity between User and Workspace.

## 4. Optional Additional Database Tables

The Week 04 System Design identifies ResearchGap and GapReference as two proposed additional tables.

These tables may be implemented to persist suggested research gaps and their supporting paper evidence.

They are extensions to the nine core SRS entities and are not mandatory core entities.

### 4.1 ResearchGap

- **Purpose:** To persist suggested research gaps.
- **Implementation Status:** Optional additional table.
- **Attributes and exact database relationships:** To be finalized if implemented.

### 4.2 GapReference

- **Purpose:** To persist supporting paper evidence for research gaps.
- **Implementation Status:** Optional additional table.
- **Attributes and exact database relationships:** To be finalized if implemented.

## 5. Database Constraints

The following constraints are specified in the Week 04 System Design:

1. User email addresses must be unique.
2. Foreign key relationships must remain valid.
3. Workspace membership records must be unique.
4. Private file references must only be accessible to authorized users.

**Implementation clarification:**

- Workspace membership uniqueness should be enforced using a unique combination of workspace_id and user_id.
- Additional field-level validation rules will be finalized during implementation.

## 6. Database Technology

- **Database Management System:** PostgreSQL
- **Backend Framework:** Django
- **API Framework:** Django REST Framework

## 7. Recommended PostgreSQL Data Types

The following data types are implementation recommendations. They are not explicitly specified in the original System Design.

### User

| Field | Recommended Type |
|---|---|
| user_id | BIGINT |
| full_name | VARCHAR(150) |
| email | VARCHAR(254) |
| password_hash | VARCHAR(255) |
| created_at | TIMESTAMP |
| account_status | VARCHAR(30) |

### Workspace

| Field | Recommended Type |
|---|---|
| workspace_id | BIGINT |
| owner_id | BIGINT |
| name | VARCHAR(150) |
| description | TEXT |
| created_at | TIMESTAMP |

### WorkspaceMember

| Field | Recommended Type |
|---|---|
| membership_id | BIGINT |
| workspace_id | BIGINT |
| user_id | BIGINT |
| role | VARCHAR(30) |
| joined_at | TIMESTAMP |

### Paper

| Field | Recommended Type |
|---|---|
| paper_id | BIGINT |
| added_by | BIGINT |
| workspace_id | BIGINT |
| title | TEXT |
| authors | TEXT |
| publication_year | INTEGER |
| abstract | TEXT |
| DOI | VARCHAR(255) |
| source_name | VARCHAR(150) |
| source_url | TEXT |

### PaperFile

| Field | Recommended Type |
|---|---|
| file_id | BIGINT |
| paper_id | BIGINT |
| uploaded_by | BIGINT |
| storage_path | TEXT |
| original_filename | VARCHAR(255) |
| mime_type | VARCHAR(100) |
| file_size | BIGINT |
| processing_status | VARCHAR(30) |

### Analysis

| Field | Recommended Type |
|---|---|
| analysis_id | BIGINT |
| paper_id | BIGINT |
| requested_by | BIGINT |
| analysis_type | VARCHAR(100) |
| generated_content | TEXT |
| model_name | VARCHAR(100) |
| status | VARCHAR(30) |
| created_at | TIMESTAMP |

### Matrix

| Field | Recommended Type |
|---|---|
| matrix_id | BIGINT |
| workspace_id | BIGINT |
| created_by | BIGINT |
| title | VARCHAR(200) |
| created_at | TIMESTAMP |

### MatrixEntry

| Field | Recommended Type |
|---|---|
| entry_id | BIGINT |
| matrix_id | BIGINT |
| paper_id | BIGINT |
| method_summary | TEXT |
| dataset_summary | TEXT |
| findings | TEXT |
| limitations | TEXT |
| source_reference | TEXT |

### Comment

| Field | Recommended Type |
|---|---|
| comment_id | BIGINT |
| workspace_id | BIGINT |
| paper_id | BIGINT (Nullable) |
| user_id | BIGINT |
| body | TEXT |
| created_at | TIMESTAMP |

**Note:** These are proposed PostgreSQL types, not confirmed types from the original ER Diagram. Actual Django model field types and database constraints will be finalized during implementation.

## 8. Primary Key and Foreign Key Rules

### 8.1 Primary Key Rules

- Every core entity must have a unique primary key.
- Primary keys must not contain NULL values.
- Primary keys uniquely identify each database record.

### 8.2 Foreign Key Rules

| Entity | Foreign Key | References |
|---|---|---|
| Workspace | owner_id | User.user_id |
| WorkspaceMember | workspace_id | Workspace.workspace_id |
| WorkspaceMember | user_id | User.user_id |
| Paper | added_by | User.user_id |
| Paper | workspace_id | Workspace.workspace_id |
| PaperFile | paper_id | Paper.paper_id |
| PaperFile | uploaded_by | User.user_id |
| Analysis | paper_id | Paper.paper_id |
| Analysis | requested_by | User.user_id |
| Matrix | workspace_id | Workspace.workspace_id |
| Matrix | created_by | User.user_id |
| MatrixEntry | matrix_id | Matrix.matrix_id |
| MatrixEntry | paper_id | Paper.paper_id |
| Comment | workspace_id | Workspace.workspace_id |
| Comment | paper_id | Paper.paper_id |
| Comment | user_id | User.user_id |

### 8.3 Referential Integrity

- Foreign keys must reference existing records.
- Deleting a parent record must not leave invalid child references.
- Deletion behavior (CASCADE, PROTECT, or SET_NULL) must be decided during Django model implementation.
- Comment.paper_id may be NULL because it is optional in the System Design.

## 9. Implementation Notes

- The database structure follows the Week 04 System Design and ER Diagram.
- The nine core entities are based on the SRS.
- ResearchGap and GapReference are optional additional tables.
- Primary keys and foreign keys must follow the defined entity relationships.
- Optional tables will be implemented only after their structure and relationships are confirmed.
- Database implementation must remain consistent with the approved project design.
