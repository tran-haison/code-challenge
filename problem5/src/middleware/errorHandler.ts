import { Request, Response } from 'express';

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    message: `${req.originalUrl} not found`
  });
};

export const errorHandler = (req: Request, res: Response): void => {
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
};
