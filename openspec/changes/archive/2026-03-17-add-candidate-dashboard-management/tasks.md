## 1. Backend candidate management APIs

- [x] 1.1 Add failing backend tests for `GET /candidates`, `GET /candidates/:id`, and `PATCH /candidates/:id` covering success, not found, validation failure, and duplicate-email conflict.
- [x] 1.2 Extend the candidate service, controller, routes, validators, and types to support listing, detail retrieval, and candidate updates with consistent response contracts.
- [x] 1.3 Verify `cd backend && npm test` and `cd backend && npm run build`.

## 2. Frontend dashboard listing and navigation

- [x] 2.1 Add failing frontend tests for dashboard candidate rendering, empty state, opening a detail view, and edit entry points.
- [x] 2.2 Replace the dashboard placeholder with a real candidate list view that loads backend data and shows loading, empty, and error states.
- [x] 2.3 Add local navigation for dashboard, candidate detail, and edit views without introducing a router.

## 3. Frontend detail and edit flows

- [x] 3.1 Add failing frontend tests for candidate detail rendering, edit validation, and success or error feedback after saving.
- [x] 3.2 Implement candidate detail and edit pages, reusing the candidate form and shared validation rules where practical.
- [x] 3.3 Extend the frontend candidate service and types to load candidates, fetch details, submit updates, and refresh dashboard state after a successful edit.
- [x] 3.4 Verify `cd frontend && npm test` and `cd frontend && npm run build`.

## 4. Integration and polish

- [x] 4.1 Run the relevant backend and frontend verification commands after implementation and confirm list, detail, and edit flows remain aligned.
- [x] 4.2 Update any directly affected documentation or setup notes for candidate dashboard management behavior if implementation changes user-facing expectations.
