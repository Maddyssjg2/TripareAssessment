import { Ajv } from 'ajv';
import type { ValidateFunction } from 'ajv';
import { hotelQuery, supplierQuery, supplierHotels } from './schema.js';
import type { HotelQueryParams, SupplierQueryParams } from './schema.js';

const ajv = new Ajv({ allErrors: true, strict: true });

interface QueryInputs {
  getHotels: HotelQueryParams;
  getSupplierHotels: SupplierQueryParams;
}

export interface ValidationDetail {
  field?: string;
  message?: string;
}

const queryValidators: { [Operation in keyof QueryInputs]: ValidateFunction<QueryInputs[Operation]> } = {
  getHotels: ajv.compile<HotelQueryParams>(hotelQuery),
  getSupplierHotels: ajv.compile<SupplierQueryParams>(supplierQuery)
};

export function validateInput<Operation extends keyof QueryInputs>(
  operation: Operation,
  input: unknown
): { valid: true; data: QueryInputs[Operation] } | { valid: false; details: ValidationDetail[] } {
  const validate = queryValidators[operation];
  if (validate(input)) return { valid: true, data: input };

  const details = (validate.errors ?? []).map(({ instancePath, message, params }) => ({
    field: instancePath.slice(1) || params.missingProperty || params.additionalProperty,
    message
  }));
  return { valid: false, details };
}

export const validateSupplierHotels = ajv.compile(supplierHotels);
