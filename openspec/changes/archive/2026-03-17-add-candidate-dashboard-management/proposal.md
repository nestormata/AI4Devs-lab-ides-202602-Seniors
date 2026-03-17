## Why

The current candidate MVP lets recruiters create candidates, but once records exist there is no in-product way to review or maintain them. We need a dashboard-driven management flow now so candidate data already being captured can actually be inspected and updated by recruiters.

## What Changes

- Add a candidate dashboard management capability for listing current candidates in the dashboard.
- Add backend APIs to list candidates, fetch a candidate detail view, and update an existing candidate.
- Extend the frontend dashboard so recruiters can see real candidate data, open a detail view, and edit candidate information.
- Reuse the existing candidate domain types and validation rules where possible so create and edit flows stay aligned.
- Add tests covering list, detail, edit, empty state, validation, and duplicate-email conflict behavior.

## Capabilities

### New Capabilities
- `candidate-dashboard-management`: Dashboard-based listing, detail viewing, and editing of existing candidates with consistent backend and frontend behavior.

### Modified Capabilities
None.

## Impact

- Backend candidate routes, controllers, services, validators, types, and tests under `backend/src/`
- Frontend dashboard pages, candidate components, services, types, validators, and tests under `frontend/src/`
- Existing candidate create flow contracts, because edit behavior must stay compatible with current candidate validation and uniqueness rules
