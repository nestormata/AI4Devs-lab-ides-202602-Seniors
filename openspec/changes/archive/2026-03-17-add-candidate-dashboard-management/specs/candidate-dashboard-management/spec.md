## ADDED Requirements

### Requirement: Recruiters can view current candidates from the dashboard
The system SHALL display current candidates in the dashboard using backend data so recruiters can identify existing records without leaving the main application view.

#### Scenario: Dashboard shows existing candidates
- **WHEN** the dashboard loads and candidates exist
- **THEN** the system displays a list of candidates with enough identifying information to distinguish them

#### Scenario: Dashboard shows an empty state
- **WHEN** the dashboard loads and no candidates exist
- **THEN** the system displays a clear empty state instead of a broken or ambiguous listing area

#### Scenario: Dashboard shows a loading state
- **WHEN** the dashboard is waiting for the candidate list response
- **THEN** the interface indicates that candidate data is being loaded

### Requirement: Recruiters can view candidate details
The system SHALL allow a recruiter to open an existing candidate and view the candidate information available in the MVP.

#### Scenario: Recruiter opens candidate detail
- **WHEN** a recruiter selects a candidate from the dashboard
- **THEN** the system displays that candidate's available details

#### Scenario: Candidate detail is not found
- **WHEN** a recruiter requests a candidate that does not exist
- **THEN** the system responds with a controlled not-found outcome and the interface shows understandable feedback

### Requirement: Recruiters can edit existing candidates
The system SHALL allow a recruiter to edit an existing candidate and save updated data using the same core validation rules as candidate creation.

#### Scenario: Successful candidate update
- **WHEN** a recruiter submits valid edits for an existing candidate
- **THEN** the system persists the updated candidate data and the interface reflects the change

#### Scenario: Invalid edit payload
- **WHEN** a recruiter submits edits with missing required fields or an invalid email format
- **THEN** the system rejects the update with a clear validation error and does not persist invalid data

#### Scenario: Duplicate email during edit
- **WHEN** a recruiter updates a candidate email to one that already belongs to another candidate
- **THEN** the system rejects the update with a conflict response and does not overwrite either candidate

### Requirement: Candidate management feedback is clear and actionable
The system SHALL provide understandable feedback for dashboard loading, empty states, detail failures, successful edits, and update failures.

#### Scenario: Edit succeeds
- **WHEN** a recruiter saves valid changes to a candidate
- **THEN** the interface shows a clear confirmation and updated candidate information

#### Scenario: Edit fails
- **WHEN** a recruiter attempts to save candidate changes and the backend responds with a validation or technical error
- **THEN** the interface shows an understandable error message with enough context to continue
