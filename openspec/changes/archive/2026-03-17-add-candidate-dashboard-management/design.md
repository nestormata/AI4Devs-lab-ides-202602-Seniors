## Context

The repository now supports manual candidate creation, but the dashboard remains a minimal entry point with no real candidate visibility. Candidate data already exists in the database and can be created through the backend API, yet recruiters cannot list candidates, inspect an existing record, or correct stale information from the UI.

This change affects backend and frontend together. The backend already has a layered candidate module and should extend it consistently. The frontend already uses local state in `App.tsx` instead of a router, so the new dashboard flow should stay compatible with that approach unless a stronger need appears.

## Goals / Non-Goals

**Goals:**
- Expose candidate listing, detail, and edit capabilities through the existing backend candidate module.
- Turn the dashboard into a functional recruiter view that shows real candidate data.
- Keep create and edit validation aligned so required fields and duplicate-email rules behave consistently.
- Reuse existing frontend candidate form logic where practical to avoid diverging create vs. edit behavior.
- Preserve a simple navigation model compatible with the current CRA stack and project constraints.

**Non-Goals:**
- Search, filters, pagination, or sorting controls beyond a fixed default ordering
- Candidate deletion
- CV preview or download flows
- Vacancy association or recruiting workflow management
- Router adoption or broader dashboard redesign unrelated to candidate management

## Decisions

### 1. Extend the existing candidate module instead of adding a parallel one

The backend already has candidate routes, controller logic, service logic, validators, and types for creation. Listing, detail, and edit should be added to those same modules so the candidate domain stays cohesive and validation rules are not duplicated.

Alternative considered: creating separate dashboard-specific modules. Rejected because it would fragment candidate behavior across multiple backend entry points with no architectural benefit at this stage.

### 2. Use resource-oriented endpoints for read and update flows

The backend should expose:
- `GET /candidates`
- `GET /candidates/:id`
- `PATCH /candidates/:id`

This matches the resource shape already established by `POST /candidates` and gives the frontend predictable endpoints for dashboard, detail, and edit interactions.

Alternative considered: embedding detail and edit into a single overloaded endpoint. Rejected because it weakens HTTP clarity and makes tests less explicit.

### 3. Keep dashboard ordering fixed and simple

For the MVP, candidate listing should use a stable default order, preferably most recently updated first, falling back to creation order if needed. This gives recruiters a usable list without introducing advanced controls that the task explicitly excludes.

Alternative considered: adding configurable sorting or filtering now. Rejected because it expands the surface area beyond the requested dashboard management scope.

### 4. Reuse the existing frontend form for edit mode

`CandidateForm` should be evolved so it can support both create and edit workflows through props or a thin wrapper. This keeps field layout, validation logic, and feedback patterns aligned across both flows.

Alternative considered: building a separate edit form. Rejected because it would duplicate behavior that should remain identical for field validation and UX conventions.

### 5. Keep navigation local in `App.tsx`

The current frontend already switches views with local component state. The dashboard, detail view, and edit view should continue using that pattern so the change remains compatible with the current stack and does not introduce router infrastructure prematurely.

Alternative considered: introducing React Router now. Rejected because it is not necessary to deliver the requested management flow and would broaden the implementation.

### 6. Distinguish empty, loading, validation, not-found, and conflict states explicitly

The UI and API should not collapse these states into generic failures. The dashboard must show a clear empty state when there are no candidates. Detail and edit flows should distinguish not found from technical failure. Edit must preserve duplicate-email conflict behavior and field validation clarity.

Alternative considered: using one generic error banner for all candidate management failures. Rejected because it would reduce usability and make both testing and frontend behavior less reliable.

## Risks / Trade-offs

- [Dashboard complexity grows quickly] → Keep the first iteration focused on list, detail, and edit only, with no filters or pagination.
- [Create and edit form logic can diverge] → Reuse form structure and validators rather than forking behavior into separate implementations.
- [No router means more manual view state] → Limit navigation states to a small, explicit set in `App.tsx` and keep transitions simple.
- [List payload could expose more than needed] → Return stable, intentionally shaped DTOs rather than relying on raw Prisma model exposure if the implementation starts to leak internal details.
