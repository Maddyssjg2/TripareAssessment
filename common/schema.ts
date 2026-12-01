import type { JSONSchemaType } from 'ajv';
import type { SupplierHotelResponse } from '../src/hotel/suppliers.js';

export interface HotelQueryParams {
  city: string;
  minPrice?: string;
  maxPrice?: string;
}

export interface SupplierQueryParams {
  city?: string;
}

const city = {
  type: 'string',
  minLength: 1,
  maxLength: 80,
  pattern: "^[\\p{L}\\p{M}\\p{N}][\\p{L}\\p{M}\\p{N} .'’-]*$"
} as const;

const priceParam = {
  type: 'string',
  pattern: '^\\d+(?:\\.\\d+)?$',
  maxLength: 24
};

export const hotelQuery = {
  type: 'object',
  properties: { city, minPrice: priceParam, maxPrice: priceParam },
  required: ['city'],
  additionalProperties: false
};

export const supplierQuery = {
  type: 'object',
  properties: { city },
  additionalProperties: false
};

export const supplierHotels: JSONSchemaType<SupplierHotelResponse[]> = {
  type: 'array',
  items: {
    type: 'object',
    required: ['hotelId', 'name', 'city', 'price', 'commissionPct'],
    properties: {
      hotelId: { type: 'string', minLength: 1 },
      name: { type: 'string', pattern: '\\S' },
      city,
      price: { type: 'number', minimum: 0 },
      commissionPct: { type: 'number', minimum: 0, maximum: 100 }
    }
  }
};
