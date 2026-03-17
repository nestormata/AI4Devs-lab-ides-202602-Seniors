export interface CreateCandidateFields {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  education?: string;
  experience?: string;
}

export interface CandidateUploadInput {
  originalName: string;
  mimeType: string;
  buffer: Buffer;
}

export interface CreateCandidateInput extends CreateCandidateFields {
  cv?: CandidateUploadInput;
}

export interface UpdateCandidateInput extends CreateCandidateFields {}
