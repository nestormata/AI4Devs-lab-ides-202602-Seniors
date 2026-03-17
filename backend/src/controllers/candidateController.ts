import { NextFunction, Request, Response } from 'express';
import { CandidateService } from '../services/candidateService';
import { CandidateNotFoundError, ValidationError } from '../utils/errors';
import { normalizeCandidateFields } from '../utils/validators';

const parseCandidateId = (candidateIdParam: string): number => {
  const parsedId = Number(candidateIdParam);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw new CandidateNotFoundError();
  }

  return parsedId;
};

export const createCandidateController =
  (candidateService: CandidateService) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const candidateFields = normalizeCandidateFields(
      req.body as Record<string, unknown>,
    );

    try {
      const createdCandidate = await candidateService.createCandidate({
        ...candidateFields,
        cv: req.file
          ? {
              originalName: req.file.originalname,
              mimeType: req.file.mimetype,
              buffer: req.file.buffer,
            }
          : undefined,
      });

      res.status(201).json({
        candidate: createdCandidate,
      });
    } catch (error) {
      next(error);
    }
  };

export const listCandidatesController =
  (candidateService: CandidateService) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const candidates = await candidateService.listCandidates();

      res.status(200).json({
        candidates,
      });
    } catch (error) {
      next(error);
    }
  };

export const getCandidateController =
  (candidateService: CandidateService) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const candidate = await candidateService.getCandidateById(
        parseCandidateId(req.params.id),
      );

      res.status(200).json({
        candidate,
      });
    } catch (error) {
      next(error);
    }
  };

export const updateCandidateController =
  (candidateService: CandidateService) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const candidateFields = normalizeCandidateFields(
      req.body as Record<string, unknown>,
    );

    try {
      const updatedCandidate = await candidateService.updateCandidate(
        parseCandidateId(req.params.id),
        candidateFields,
      );

      res.status(200).json({
        candidate: updatedCandidate,
      });
    } catch (error) {
      next(error);
    }
  };
