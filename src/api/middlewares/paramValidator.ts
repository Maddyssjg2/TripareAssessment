import type { RequestHandler } from 'express';
import { errorMessages, statusCodes } from '../../../common/errorMessage.js';

export type RequestParams = Record<string, string>;

export const validateParams: RequestHandler = (req, res, next) => {
  const params: RequestParams = Object.create(null);

  for (const [field, value] of Object.entries(req.query)) {
    if (typeof value !== 'string') {
      return res.status(statusCodes.badRequest).json({
        error: errorMessages.invalidQuery,
        details: [{ field, message: 'must be supplied once as a string' }]
      });
    }
    params[field] = value;
  }

  res.locals.params = params;
  next();
};
