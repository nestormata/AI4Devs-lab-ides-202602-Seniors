## Why

The ATS still lacks a coherent path to register candidates manually, even though the next development tasks already assume one. We need a single change definition now so database, backend, and frontend work converge on the same MVP behavior and data contract.

## What Changes

- Add an end-to-end manual candidate intake capability for the MVP.
- Introduce candidate persistence with required identity fields, optional profile fields, and CV reference metadata.
- Define a backend candidate creation API with validation, duplicate protection, and controlled error responses.
- Add a minimal frontend flow that lets a recruiter start candidate intake, complete the form, attach a CV, and see success or error feedback.
- Capture the work as ordered tasks that follow the repository TDD workflow: database, then backend, then frontend.

## Capabilities

### New Capabilities
- `candidate-intake`: Manual recruiter-driven creation of candidates, including validation, duplicate protection, optional CV attachment, and user feedback across the stack.

### Modified Capabilities
None.

## Impact

- `backend/prisma/schema.prisma` and new Prisma migration files
- Backend Express routing, controller, service, validation, upload, and test files under `backend/src/`
- Frontend app structure, pages, components, services, validators, types, and tests under `frontend/src/`
- Potential backend dependency for multipart file handling if native utilities are insufficient
