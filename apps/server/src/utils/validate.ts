import { Request, Response, NextFunction } from 'express';
import { ZodType } from 'zod';
import AppError from './appError';

const validate =
  (schema: ZodType) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      const { path, message } = parsed.error.issues[0];
      const field = path.length > 0 ? `'${path.join('.')}' ` : '';
      next(new AppError(`${field}${message}`, 400));
      return;
    }
    req.body = parsed.data;
    next();
  };

export default validate;
