import { CreateCandidateFields } from '../types/candidate';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const normalizeString = (value: unknown): string | undefined => {
  if (typeof value !== 'string') {
    return undefined;
  }

  const trimmedValue = value.trim();

  return trimmedValue === '' ? undefined : trimmedValue;
};

export const normalizeCandidateFields = (
  body: Record<string, unknown>,
): CreateCandidateFields => ({
  firstName: normalizeString(body.firstName) ?? '',
  lastName: normalizeString(body.lastName) ?? '',
  email: normalizeString(body.email) ?? '',
  phone: normalizeString(body.phone),
  address: normalizeString(body.address),
  education: normalizeString(body.education),
  experience: normalizeString(body.experience),
});

export const normalizeCreateCandidateFields = normalizeCandidateFields;

export const isValidEmail = (email: string): boolean => emailPattern.test(email);

export const validateCandidateFields = (
  fields: CreateCandidateFields,
): string[] => {
  const validationErrors: string[] = [];

  if (!fields.firstName) {
    validationErrors.push('firstName is required.');
  }

  if (!fields.lastName) {
    validationErrors.push('lastName is required.');
  }

  if (!fields.email) {
    validationErrors.push('email is required.');
  } else if (!isValidEmail(fields.email)) {
    validationErrors.push('email must be a valid email address.');
  }

  return validationErrors;
};

export const validateCreateCandidateFields = validateCandidateFields;
