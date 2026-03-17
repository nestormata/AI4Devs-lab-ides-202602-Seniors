## ADDED Requirements

### Requirement: Recruiters can create candidates manually
The system SHALL allow a recruiter to create a candidate by submitting first name, last name, and email, with optional phone, address, education, and experience fields.

#### Scenario: Successful candidate creation
- **WHEN** a recruiter submits valid candidate data
- **THEN** the system creates the candidate record and returns a success response

#### Scenario: Missing required fields
- **WHEN** a recruiter submits the form without one or more required fields
- **THEN** the system rejects the submission with a clear validation error and does not create a candidate

#### Scenario: Invalid email format
- **WHEN** a recruiter submits a candidate with an invalid email format
- **THEN** the system rejects the submission with a clear validation error and does not create a candidate

### Requirement: Candidate email addresses are unique
The system MUST prevent more than one candidate from being created with the same email address.

#### Scenario: Duplicate candidate email
- **WHEN** a recruiter submits candidate data using an email address that already exists
- **THEN** the system rejects the submission with a conflict response and does not create a second candidate record

### Requirement: Recruiters can attach an optional CV
The system SHALL allow a recruiter to attach an optional CV to a candidate submission, SHALL accept PDF and DOCX formats only, and SHALL persist enough metadata to reference the uploaded file.

#### Scenario: Supported CV upload
- **WHEN** a recruiter submits valid candidate data with a PDF or DOCX CV file
- **THEN** the system stores the candidate together with the CV reference metadata

#### Scenario: Unsupported CV format
- **WHEN** a recruiter submits a CV in a format other than PDF or DOCX
- **THEN** the system rejects the submission with a clear file validation error

### Requirement: The candidate intake flow provides clear entry and feedback
The system SHALL expose a visible way to start manual candidate intake from the main view and SHALL provide clear success or error feedback after submission.

#### Scenario: Recruiter starts intake from the main view
- **WHEN** a recruiter opens the main application view
- **THEN** the recruiter can identify and activate a visible action to open the add-candidate flow

#### Scenario: Submission succeeds
- **WHEN** a recruiter submits a valid candidate form and the backend accepts it
- **THEN** the interface shows a clear confirmation that the candidate was created

#### Scenario: Submission fails
- **WHEN** a recruiter submits the candidate form and the backend responds with a validation or technical error
- **THEN** the interface shows an understandable error message that gives the recruiter context
