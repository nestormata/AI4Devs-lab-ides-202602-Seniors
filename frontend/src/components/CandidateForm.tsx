import React, { FormEvent, useState } from 'react';
import FileUpload from './FileUpload';
import {
  CandidateApiError,
  createCandidate,
  updateCandidate,
} from '../services/candidateService';
import {
  Candidate,
  CandidateFormValues,
  CandidateValidationErrors,
  toCandidateFormValues,
} from '../types/candidate';
import { validateCandidateForm } from '../utils/validators';

interface CandidateFormProps {
  mode?: 'create' | 'edit';
  initialCandidate?: Candidate | null;
  onSuccess?: (candidate: Candidate) => void;
}

function CandidateForm({
  mode = 'create',
  initialCandidate = null,
  onSuccess,
}: CandidateFormProps) {
  const [formValues, setFormValues] = useState<CandidateFormValues>(
    toCandidateFormValues(initialCandidate),
  );
  const [validationErrors, setValidationErrors] =
    useState<CandidateValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextValidationErrors = validateCandidateForm(formValues);
    setValidationErrors(nextValidationErrors);
    setSubmitError(null);
    setSuccessMessage(null);

    if (Object.keys(nextValidationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const savedCandidate =
        mode === 'edit' && initialCandidate
          ? await updateCandidate(initialCandidate.id, formValues)
          : await createCandidate(formValues);

      if (mode === 'create') {
        setFormValues(toCandidateFormValues(null));
      }

      setValidationErrors({});
      setSuccessMessage(
        mode === 'edit'
          ? 'Candidate updated successfully.'
          : 'Candidate created successfully.',
      );
      onSuccess?.(savedCandidate);
    } catch (error) {
      if (error instanceof CandidateApiError) {
        setSubmitError(error.message);
      } else {
        setSubmitError('Unable to create candidate.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (
    fieldName: keyof CandidateFormValues,
    value: string | File | null,
  ) => {
    setFormValues((currentValues) => ({
      ...currentValues,
      [fieldName]: value,
    }));

    setValidationErrors((currentErrors) => {
      if (!currentErrors[fieldName]) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      delete nextErrors[fieldName];
      return nextErrors;
    });
  };

  return (
    <form className="candidate-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="candidate-first-name">First name</label>
          <input
            id="candidate-first-name"
            name="firstName"
            value={formValues.firstName}
            onChange={(event) => updateField('firstName', event.target.value)}
          />
          {validationErrors.firstName ? (
            <p className="field-error">{validationErrors.firstName}</p>
          ) : null}
        </div>

        <div className="form-field">
          <label htmlFor="candidate-last-name">Last name</label>
          <input
            id="candidate-last-name"
            name="lastName"
            value={formValues.lastName}
            onChange={(event) => updateField('lastName', event.target.value)}
          />
          {validationErrors.lastName ? (
            <p className="field-error">{validationErrors.lastName}</p>
          ) : null}
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="candidate-email">Email</label>
          <input
            id="candidate-email"
            name="email"
            type="email"
            value={formValues.email}
            onChange={(event) => updateField('email', event.target.value)}
          />
          {validationErrors.email ? (
            <p className="field-error">{validationErrors.email}</p>
          ) : null}
        </div>

        <div className="form-field">
          <label htmlFor="candidate-phone">Phone</label>
          <input
            id="candidate-phone"
            name="phone"
            value={formValues.phone}
            onChange={(event) => updateField('phone', event.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="candidate-address">Address</label>
          <input
            id="candidate-address"
            name="address"
            value={formValues.address}
            onChange={(event) => updateField('address', event.target.value)}
          />
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="candidate-education">Education</label>
          <textarea
            id="candidate-education"
            name="education"
            rows={4}
            value={formValues.education}
            onChange={(event) => updateField('education', event.target.value)}
          />
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="candidate-experience">Experience</label>
          <textarea
            id="candidate-experience"
            name="experience"
            rows={4}
            value={formValues.experience}
            onChange={(event) => updateField('experience', event.target.value)}
          />
        </div>

        <div className="form-field form-field-full">
          {mode === 'create' ? (
            <FileUpload
              selectedFile={formValues.cv}
              onChange={(file) => updateField('cv', file)}
            />
          ) : null}
        </div>
      </div>

      {submitError ? (
        <div className="form-message form-message-error" role="alert">
          {submitError}
        </div>
      ) : null}

      {successMessage ? (
        <div className="form-message form-message-success" role="status">
          {successMessage}
        </div>
      ) : null}

      <div className="form-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? mode === 'edit'
              ? 'Saving changes...'
              : 'Creating candidate...'
            : mode === 'edit'
              ? 'Save changes'
              : 'Create candidate'}
        </button>
      </div>
    </form>
  );
}

export default CandidateForm;
