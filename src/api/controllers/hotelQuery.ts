import type { Request, Response } from 'express';
import { isGrpcDeadlineError, TimeoutFailure, WorkflowFailedError } from '@temporalio/client';
import { errorMessages, statusCodes } from '../../../common/errorMessage.js';
import { supplierBOutageHeader, supplierIds } from '../../../common/suppliers.js';
import type { HotelSearchQuery } from '../../hotel/index.js';
import { hotelCommon } from '../middlewares/helper.js';
import type { QueryLocals } from '../middlewares/requestValidator.js';

export async function getHotels(req: Request, res: Response<unknown, QueryLocals<HotelSearchQuery>>) {
  try {
    const query = req.get(supplierBOutageHeader) === 'true'
      ? { ...res.locals.query, simulateSupplierBDown: true }
      : res.locals.query;
    const { hotels, failedSuppliers } = await hotelCommon(query);

    if (failedSuppliers.length === supplierIds.length) {
      return res.status(statusCodes.badGateway).json({ error: errorMessages.suppliersUnavailable });
    }

    if (failedSuppliers.length > 0) {
      res.setHeader('X-Failed-Suppliers', failedSuppliers.join(', '));
    }

    return res.status(statusCodes.success).json(hotels);
  } catch (error) {
    const workflowTimedOut = error instanceof WorkflowFailedError && error.cause instanceof TimeoutFailure;
    if (workflowTimedOut || isGrpcDeadlineError(error)) {
      return res.status(statusCodes.gatewayTimeout).json({ error: errorMessages.searchTimedOut });
    }

    console.error('Hotel search failed', error);
    return res.status(statusCodes.serviceUnavailable).json({ error: errorMessages.searchUnavailable });
  }
}

