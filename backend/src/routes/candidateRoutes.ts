import { Router } from 'express';
import { CandidateService } from '../services/candidateService';
import {
  createCandidateController,
  getCandidateController,
  listCandidatesController,
  updateCandidateController,
} from '../controllers/candidateController';
import { uploadCandidateCv } from '../middleware/fileUpload';
import {
  validateCreateCandidateRequest,
  validateUpdateCandidateRequest,
} from '../middleware/validation';

export const createCandidateRouter = (
  candidateService: CandidateService = new CandidateService(),
): Router => {
  const router = Router();

  router.get('/', listCandidatesController(candidateService));
  router.get('/:id', getCandidateController(candidateService));

  router.post(
    '/',
    uploadCandidateCv,
    validateCreateCandidateRequest,
    createCandidateController(candidateService),
  );

  router.patch(
    '/:id',
    validateUpdateCandidateRequest,
    updateCandidateController(candidateService),
  );

  return router;
};
