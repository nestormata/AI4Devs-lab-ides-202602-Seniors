import {
  CandidateFormValues,
  CandidateValidationErrors,
} from '../types/candidate';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateCandidateForm = (
  values: CandidateFormValues,
): CandidateValidationErrors => {
  const errors: CandidateValidationErrors = {};

  if (!values.firstName.trim()) {
    errors.firstName = 'First name is required.';
  }

  if (!values.lastName.trim()) {
    errors.lastName = 'Last name is required.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Email must be a valid email address.';
  }

  return errors;
};
