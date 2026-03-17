export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string,
    public readonly details?: string[],
  ) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: string[]) {
    super(400, 'VALIDATION_ERROR', message, details);
  }
}

export class CandidateEmailConflictError extends AppError {
  constructor() {
    super(409, 'CANDIDATE_EMAIL_CONFLICT', 'A candidate with this email already exists.');
  }
}

export class CandidateNotFoundError extends AppError {
  constructor() {
    super(404, 'CANDIDATE_NOT_FOUND', 'Candidate was not found.');
  }
}

export class InvalidCvFileError extends AppError {
  constructor() {
    super(400, 'INVALID_CV_FILE', 'CV must be a PDF or DOCX file.');
  }
}
