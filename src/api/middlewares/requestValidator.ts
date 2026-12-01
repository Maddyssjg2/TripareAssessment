import type { Request, RequestHandler, Response } from 'express';
import type { ParamsDictionary } from 'express-serve-static-core';
import { errorMessages, statusCodes } from '../../../common/errorMessage.js';
import { validateInput } from '../../../common/schemaValidations.js';
import type { ValidationDetail } from '../../../common/schemaValidations.js';
import type { SupplierQueryParams } from '../../../common/schema.js';
import type { HotelSearchQuery } from '../../hotel/index.js';
import type { RequestParams } from './paramValidator.js';

export type QueryLocals<T> = { params: RequestParams; query: T };
export type QueryHandler<T> = RequestHandler<ParamsDictionary, unknown, unknown, Request['query'], QueryLocals<T>>;

function normalizeQuery(rawQuery: RequestParams) {
  const query = { ...rawQuery };
  if (typeof query.city === 'string') {
    query.city = query.city.trim().toLowerCase();
  }
  return query;
}

function invalidQuery(res: Response, details: ValidationDetail[]) {
  return res.status(statusCodes.badRequest).json({ error: errorMessages.invalidQuery, details });
}

export const validateRequest: QueryHandler<HotelSearchQuery> = (_req, res, next) => {
  const result = validateInput('getHotels', normalizeQuery(res.locals.params));
  if (!result.valid) {
    return invalidQuery(res, result.details);
  }

  const query = result.data;
  const minPrice = query.minPrice === undefined ? undefined : Number(query.minPrice);
  const maxPrice = query.maxPrice === undefined ? undefined : Number(query.maxPrice);
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    return res.status(statusCodes.badRequest).json({ error: errorMessages.invalidPriceRange });
  }

  res.locals.query = { city: query.city, minPrice, maxPrice };
  next();
};

export const validateSupplierRequest: QueryHandler<SupplierQueryParams> = (_req, res, next) => {
  const result = validateInput('getSupplierHotels', normalizeQuery(res.locals.params));
  if (!result.valid) {
    return invalidQuery(res, result.details);
  }

  res.locals.query = result.data;
  next();
};
