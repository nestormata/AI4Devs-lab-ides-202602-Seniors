import path from 'path';
import multer from 'multer';
import { InvalidCvFileError } from '../utils/errors';

const allowedCvMimeTypes = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const allowedCvExtensions = new Set(['.pdf', '.docx']);

const hasAllowedCvType = (file: Express.Multer.File): boolean => {
  const fileExtension = path.extname(file.originalname).toLowerCase();

  return (
    allowedCvMimeTypes.has(file.mimetype) || allowedCvExtensions.has(fileExtension)
  );
};

export const uploadCandidateCv = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, callback) => {
    if (hasAllowedCvType(file)) {
      callback(null, true);
      return;
    }

    callback(new InvalidCvFileError());
  },
}).single('cv');
