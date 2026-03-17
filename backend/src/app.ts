import express, { NextFunction, Request, Response } from 'express';
import multer from 'multer';
import { PrismaClient } from '@prisma/client';
import prisma from './prisma';
import { createCandidateRouter } from './routes/candidateRoutes';
import { CandidateService } from './services/candidateService';
import { AppError } from './utils/errors';

const allowedOrigins = new Set(['http://localhost:3000']);

export const createApp = (prismaClient: PrismaClient = prisma) => {
  const app = express();

  app.use((req, res, next) => {
    const requestOrigin = req.headers.origin;

    if (requestOrigin && allowedOrigins.has(requestOrigin)) {
      res.header('Access-Control-Allow-Origin', requestOrigin);
      res.header('Vary', 'Origin');
      res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
      res.header(
        'Access-Control-Allow-Headers',
        'Content-Type, Authorization, X-Requested-With',
      );
    }

    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }

    next();
  });

  app.use(express.json());

  app.get('/', (req, res) => {
    res.send('Hola LTI!');
  });

  app.use('/candidates', createCandidateRouter(new CandidateService(prismaClient)));

  app.use(
    (error: Error, req: Request, res: Response, next: NextFunction): void => {
      if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Candidate payload is invalid.',
            details: ['cv must be 5MB or smaller.'],
          },
        });
        return;
      }

      if (error instanceof AppError) {
        res.status(error.statusCode).json({
          error: {
            code: error.code,
            message: error.message,
            details: error.details,
          },
        });
        return;
      }

      console.error(error);
      res.status(500).json({
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'An unexpected error occurred.',
        },
      });
    },
  );

  return app;
};

export const app = createApp();
