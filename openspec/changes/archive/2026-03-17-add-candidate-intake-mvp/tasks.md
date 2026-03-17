## 1. Database foundation

- [x] 1.1 Add failing automated coverage that defines the expected candidate data constraints and CV metadata behavior for the MVP.
- [x] 1.2 Extend `backend/prisma/schema.prisma` with a `Candidate` model containing required fields, optional profile fields, unique email, and optional CV metadata fields.
- [x] 1.3 Create the Prisma migration for candidates and verify `cd backend && npm run prisma:generate`.

## 2. Backend candidate creation API

- [x] 2.1 Add failing backend tests for `POST /candidates` covering success, missing required fields, invalid email, duplicate email, and unsupported CV format.
- [x] 2.2 Implement the route, controller, service, validators, and typed contracts needed to create candidates with consistent HTTP responses.
- [x] 2.3 Implement optional CV upload handling and persist candidate records plus CV reference metadata through Prisma.
- [x] 2.4 Verify `cd backend && npm test` and `cd backend && npm run build`.

## 3. Frontend candidate intake flow

- [x] 3.1 Add failing frontend tests for the visible add-candidate entry point, form validation, and submission feedback states.
- [x] 3.2 Replace the CRA placeholder with minimal dashboard and add-candidate views using navigation compatible with the current stack.
- [x] 3.3 Implement the candidate form, client-side validation, CV input, and typed service integration with the backend endpoint.
- [x] 3.4 Verify `cd frontend && npm test` and `cd frontend && npm run build`.

## 4. End-to-end verification and polish

- [x] 4.1 Run the relevant Prisma, backend, and frontend verification commands after implementation and confirm the workflow remains aligned across all layers.
- [x] 4.2 Update any directly affected documentation or setup notes required to understand candidate CV handling in the MVP.
