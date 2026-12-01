export const suppliers = {
  supplierA: 'Supplier A',
  supplierB: 'Supplier B'
} as const;

export type SupplierId = keyof typeof suppliers;
export type Supplier = (typeof suppliers)[SupplierId];
export const supplierIds = Object.keys(suppliers) as SupplierId[];
export const supplierBOutageHeader = 'X-Simulate-Supplier-B-Down';
