import { Request, Response, NextFunction } from 'express';
import AppError from './appError';

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
    return;
  }

  if (err.name === 'CastError') {
    res.status(400).json({
      status: 'fail',
      message: `Invalid ${err.path}: '${err.value}' is not a valid ID`,
    });
    return;
  }

  console.error('Unexpected error...', err);
  res.status(500).json({
    status: 'error',
    message: 'Something went wrong',
  });
};

export default errorHandler;
