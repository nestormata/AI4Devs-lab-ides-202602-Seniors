import { Candidate, CandidateFormValues } from '../types/candidate';

interface CandidateApiErrorPayload {
  error?: {
    code?: string;
    message?: string;
  };
}

export class CandidateApiError extends Error {
  constructor(public readonly code: string, message: string) {
    super(message);
    this.name = 'CandidateApiError';
    Object.setPrototypeOf(this, CandidateApiError.prototype);
  }
}

const getApiBaseUrl = (): string => {
  const configuredBaseUrl = process.env.REACT_APP_API_BASE_URL?.trim();

  if (!configuredBaseUrl) {
    return 'http://localhost:3010';
  }

  return configuredBaseUrl.replace(/\/+$/, '');
};

const appendIfPresent = (
  formData: FormData,
  key: keyof Omit<CandidateFormValues, 'cv'>,
  value: string,
): void => {
  const trimmedValue = value.trim();

  if (trimmedValue) {
    formData.append(key, trimmedValue);
  }
};

export const createCandidate = async (
  values: CandidateFormValues,
): Promise<Candidate> => {
  const formData = new FormData();

  appendIfPresent(formData, 'firstName', values.firstName);
  appendIfPresent(formData, 'lastName', values.lastName);
  appendIfPresent(formData, 'email', values.email);
  appendIfPresent(formData, 'phone', values.phone);
  appendIfPresent(formData, 'address', values.address);
  appendIfPresent(formData, 'education', values.education);
  appendIfPresent(formData, 'experience', values.experience);

  if (values.cv) {
    formData.append('cv', values.cv);
  }

  const response = await fetch(`${getApiBaseUrl()}/candidates`, {
    method: 'POST',
    body: formData,
  });

  const responseBody =
    ((await response.json().catch(() => null)) as CandidateApiErrorPayload | null) ??
    null;

  if (!response.ok) {
    throw new CandidateApiError(
      responseBody?.error?.code ?? 'REQUEST_FAILED',
      responseBody?.error?.message ?? 'Unable to create candidate.',
    );
  }

  return (responseBody as { candidate: Candidate }).candidate;
};

export const listCandidates = async (): Promise<Candidate[]> => {
  const response = await fetch(`${getApiBaseUrl()}/candidates`);
  const responseBody =
    ((await response.json().catch(() => null)) as
      | CandidateApiErrorPayload
      | { candidates: Candidate[] }
      | null) ?? null;

  if (!response.ok) {
    throw new CandidateApiError(
      responseBody && 'error' in responseBody && responseBody.error?.code
        ? responseBody.error.code
        : 'REQUEST_FAILED',
      responseBody && 'error' in responseBody && responseBody.error?.message
        ? responseBody.error.message
        : 'Unable to load candidates.',
    );
  }

  return (responseBody as { candidates: Candidate[] }).candidates;
};

export const getCandidateDetail = async (candidateId: number): Promise<Candidate> => {
  const response = await fetch(`${getApiBaseUrl()}/candidates/${candidateId}`);
  const responseBody =
    ((await response.json().catch(() => null)) as CandidateApiErrorPayload | {
      candidate: Candidate;
    } | null) ?? null;

  if (!response.ok) {
    throw new CandidateApiError(
      responseBody && 'error' in responseBody && responseBody.error?.code
        ? responseBody.error.code
        : 'REQUEST_FAILED',
      responseBody && 'error' in responseBody && responseBody.error?.message
        ? responseBody.error.message
        : 'Unable to load candidate detail.',
    );
  }

  return (responseBody as { candidate: Candidate }).candidate;
};

export const updateCandidate = async (
  candidateId: number,
  values: CandidateFormValues,
): Promise<Candidate> => {
  const response = await fetch(`${getApiBaseUrl()}/candidates/${candidateId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      address: values.address.trim(),
      education: values.education.trim(),
      experience: values.experience.trim(),
    }),
  });

  const responseBody =
    ((await response.json().catch(() => null)) as CandidateApiErrorPayload | {
      candidate: Candidate;
    } | null) ?? null;

  if (!response.ok) {
    throw new CandidateApiError(
      responseBody && 'error' in responseBody && responseBody.error?.code
        ? responseBody.error.code
        : 'REQUEST_FAILED',
      responseBody && 'error' in responseBody && responseBody.error?.message
        ? responseBody.error.message
        : 'Unable to update candidate.',
    );
  }

  return (responseBody as { candidate: Candidate }).candidate;
};
