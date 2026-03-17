import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import { Candidate, Prisma, PrismaClient } from '@prisma/client';
import prisma from '../prisma';
import {
  CandidateEmailConflictError,
  CandidateNotFoundError,
} from '../utils/errors';
import {
  CandidateUploadInput,
  CreateCandidateInput,
  UpdateCandidateInput,
} from '../types/candidate';

const candidateUploadDirectory = path.resolve(process.cwd(), 'uploads', 'cvs');

const sanitizeFileName = (fileName: string): string =>
  fileName.replace(/[^a-zA-Z0-9._-]/g, '-');

const persistCandidateCv = async (
  candidateCv: CandidateUploadInput,
): Promise<string> => {
  await fs.mkdir(candidateUploadDirectory, { recursive: true });

  const storedFileName = `${Date.now()}-${randomUUID()}-${sanitizeFileName(
    candidateCv.originalName,
  )}`;
  const relativeStoragePath = path.join('uploads', 'cvs', storedFileName);
  const absoluteStoragePath = path.resolve(process.cwd(), relativeStoragePath);

  await fs.writeFile(absoluteStoragePath, candidateCv.buffer);

  return relativeStoragePath;
};

export class CandidateService {
  constructor(private readonly prismaClient: PrismaClient = prisma) {}

  async listCandidates(): Promise<Candidate[]> {
    return this.prismaClient.candidate.findMany({
      orderBy: [
        { updatedAt: 'desc' },
        { id: 'desc' },
      ],
    });
  }

  async getCandidateById(candidateId: number): Promise<Candidate> {
    const candidate = await this.prismaClient.candidate.findUnique({
      where: {
        id: candidateId,
      },
    });

    if (!candidate) {
      throw new CandidateNotFoundError();
    }

    return candidate;
  }

  async createCandidate(candidateInput: CreateCandidateInput): Promise<Candidate> {
    let storedCvPath: string | undefined;

    if (candidateInput.cv) {
      storedCvPath = await persistCandidateCv(candidateInput.cv);
    }

    try {
      return await this.prismaClient.candidate.create({
        data: {
          firstName: candidateInput.firstName,
          lastName: candidateInput.lastName,
          email: candidateInput.email,
          phone: candidateInput.phone,
          address: candidateInput.address,
          education: candidateInput.education,
          experience: candidateInput.experience,
          cvFileName: candidateInput.cv?.originalName,
          cvMimeType: candidateInput.cv?.mimeType,
          cvStoragePath: storedCvPath,
        },
      });
    } catch (error) {
      if (storedCvPath) {
        await fs.rm(path.resolve(process.cwd(), storedCvPath), { force: true });
      }

      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new CandidateEmailConflictError();
      }

      throw error;
    }
  }

  async updateCandidate(
    candidateId: number,
    candidateInput: UpdateCandidateInput,
  ): Promise<Candidate> {
    try {
      return await this.prismaClient.candidate.update({
        where: {
          id: candidateId,
        },
        data: {
          firstName: candidateInput.firstName,
          lastName: candidateInput.lastName,
          email: candidateInput.email,
          phone: candidateInput.phone,
          address: candidateInput.address,
          education: candidateInput.education,
          experience: candidateInput.experience,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new CandidateEmailConflictError();
      }

      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new CandidateNotFoundError();
      }

      throw error;
    }
  }
}
