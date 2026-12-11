import fs from 'fs';
import { validationResult } from 'express-validator';

export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) return next();

  // If an image was already uploaded for this invalid request, delete it
  if (req.file) fs.unlink(req.file.path, () => {});

  res.status(400);
  throw new Error(
    errors
      .array()
      .map((e) => e.msg)
      .join(', ')
  );
};
