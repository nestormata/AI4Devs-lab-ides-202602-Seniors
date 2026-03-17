import { NextFunction, Request, Response } from 'express';
import { ValidationError } from '../utils/errors';
import {
  normalizeCandidateFields,
  validateCandidateFields,
} from '../utils/validators';

const validateCandidateRequest = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const candidateFields = normalizeCandidateFields(
    req.body as Record<string, unknown>,
  );
  const validationErrors = validateCandidateFields(candidateFields);

  if (validationErrors.length > 0) {
    next(new ValidationError('Candidate payload is invalid.', validationErrors));
    return;
  }

  next();
};

export const validateCreateCandidateRequest = validateCandidateRequest;

export const validateUpdateCandidateRequest = validateCandidateRequest;
