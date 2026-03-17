## Context

The repository is still in an early stage. The backend currently exposes only a simple root route from `backend/src/index.ts`, Prisma defines only a `User` model, and the frontend still renders the default Create React App placeholder from `frontend/src/App.tsx`. The three provided tasks describe a dependency chain for manual candidate intake, but the repo has no active OpenSpec change that unifies the expected behavior.

## Goals / Non-Goals

**Goals:**
- Define one MVP flow for manual candidate intake that can be implemented incrementally across database, backend, and frontend.
- Keep the data model simple enough for the first use case while still supporting an optional CV reference.
- Establish a predictable API contract for candidate creation, validation, conflicts, and technical failures.
- Fit the frontend implementation into the current React + TypeScript + CRA stack without assuming a router or advanced form library.
- Preserve the project TDD workflow by sequencing work from the data layer outward.

**Non-Goals:**
- Candidate search, listing, editing, or dashboard productivity features
- Vacancy association, applications, or recruiting pipeline modeling
- CV parsing or document intelligence
- A generalized document management model with versioning or multiple files per candidate
- A full client-side routing solution beyond what this MVP needs

## Decisions

### 1. Model candidates with a single Prisma entity for the MVP

Use a `Candidate` model with:
- required fields: `firstName`, `lastName`, `email`
- optional fields: `phone`, `address`, `education`, `experience`
- optional CV metadata fields stored on the same record, such as original file name, MIME type, and storage reference

This keeps the schema aligned with the current use case and avoids speculative modeling. Email uniqueness will be enforced in Prisma to make duplicate handling explicit and reliable.

### 2. Treat CV upload as optional but real

The capability will support an optional CV attachment. The backend will validate allowed formats as PDF or DOCX and persist enough metadata to reference the stored file later. The design intentionally avoids CV parsing and advanced document modeling.

For implementation, the backend can use a focused multipart strategy suitable for Express. If a dedicated upload middleware dependency is required, it is justified because the current stack has no built-in multipart parsing.

### 3. Use a single create endpoint for the MVP

The backend will expose `POST /candidates` as the main resource-oriented endpoint. The request format should support candidate fields and the optional CV upload in one submission so the frontend can implement a single save action.

The API behavior will distinguish:
- validation errors
- duplicate email conflicts
- unsupported CV formats
- internal server failures

This gives the frontend enough structure to provide useful feedback without relying on fragile string matching.

### 4. Keep backend structure explicit and layered

Implementation should follow the repository guidance:
- routes wire HTTP concerns
- controllers translate request and response
- services handle business rules and Prisma persistence
- validators and upload middleware stay separate from business logic

This is more structure than the current backend has, but it matches the expected growth path and keeps the new feature testable.

### 5. Keep frontend navigation minimal and local

Because the frontend does not currently use React Router, the MVP will use local application state in `App.tsx` to switch between a placeholder dashboard view and the add-candidate view. This satisfies the requirement for a visible entry point without introducing routing infrastructure prematurely.

### 6. Validate on both client and server

Frontend validation will improve usability by checking required fields and email format before submission. Backend validation remains authoritative and will enforce the same required data plus duplicate and file rules.

### 7. Follow TDD in dependency order

The implementation plan will require:
1. database validation coverage and schema/migration work
2. backend tests and API implementation
3. frontend tests and UI implementation

This matches both the repository workflow and the dependency chain expressed by the three source tasks.

## Risks / Trade-offs

- Storing CV metadata on `Candidate` is the simplest MVP choice, but it may need refactoring if the product later supports multiple candidate documents.
- Minimal local-state navigation keeps the frontend lightweight, but it is intentionally temporary and may be replaced once routing becomes necessary.
- File upload introduces more moving parts than plain JSON submission; keeping the file optional reduces risk while still covering the intended recruiter flow.
- The current backend and frontend baselines are very thin, so some work that looks like feature work is actually foundational wiring needed to support the capability.
