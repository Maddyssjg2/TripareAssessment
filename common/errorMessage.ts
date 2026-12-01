export const statusCodes = {
  success: 200,
  badRequest: 400,
  badGateway: 502,
  serviceUnavailable: 503,
  gatewayTimeout: 504
} as const;

export const errorMessages = {
  invalidQuery: 'Invalid query parameters',
  invalidPriceRange: 'minPrice must be less than or equal to maxPrice',
  suppliersUnavailable: 'Both hotel suppliers are unavailable',
  searchTimedOut: 'Hotel search timed out',
  searchUnavailable: 'Hotel search is temporarily unavailable'
};
