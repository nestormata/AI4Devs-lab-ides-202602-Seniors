export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  address?: string | null;
  education?: string | null;
  experience?: string | null;
  cvFileName?: string | null;
  cvMimeType?: string | null;
  cvStoragePath?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CandidateFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  experience: string;
  cv: File | null;
}

export type CandidateFieldName =
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'phone'
  | 'address'
  | 'education'
  | 'experience'
  | 'cv';

export type CandidateValidationErrors = Partial<
  Record<CandidateFieldName, string>
>;

export const toCandidateFormValues = (
  candidate?: Candidate | null,
): CandidateFormValues => ({
  firstName: candidate?.firstName ?? '',
  lastName: candidate?.lastName ?? '',
  email: candidate?.email ?? '',
  phone: candidate?.phone ?? '',
  address: candidate?.address ?? '',
  education: candidate?.education ?? '',
  experience: candidate?.experience ?? '',
  cv: null,
});
