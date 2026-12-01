// Will Return the Hotels and Health form Supplier A and Supplier B.
// Will keep the mock data here itself since we don't have any external API to call.

import { supplierBaseUrl } from '../../common/config.js';
import { suppliers, supplierIds, supplierBOutageHeader } from '../../common/suppliers.js';
import type { SupplierId } from '../../common/suppliers.js';
import { validateSupplierHotels } from '../../common/schemaValidations.js';

export interface SupplierHotelResponse {
    hotelId: string;
    name: string;
    city: string;
    price: number;
    commissionPct: number;
}

const mockHotels: Record<SupplierId, SupplierHotelResponse[]> = {
    supplierA: [
        { hotelId: 'a1', name: 'Holtin', price: 6000, city: 'delhi', commissionPct: 10 },
        { hotelId: 'a2', name: 'Radison', price: 5900, city: 'delhi', commissionPct: 13 },
        { hotelId: 'a3', name: 'Harbor Inn', price: 6200, city: 'mumbai', commissionPct: 12 }
    ],
    supplierB: [
        { hotelId: 'b1', name: 'Holtin', price: 5340, city: 'delhi', commissionPct: 20 },
        { hotelId: 'b2', name: 'Radison', price: 6200, city: 'delhi', commissionPct: 9 },
        { hotelId: 'b3', name: 'Bay Suites', price: 4900, city: 'mumbai', commissionPct: 15 }
    ]
};

export function getMockHotels(supplierId: SupplierId, city?: string): SupplierHotelResponse[] {
    return mockHotels[supplierId]?.filter(hotel => !city || hotel.city === city) || [];
}

//Using URL and fetch so Temporal can be used and record the req and res.

export async function fetchHotelsFromSupplier(
    supplierId: SupplierId,
    city?: string,
    simulateOutage = false
): Promise<SupplierHotelResponse[]> {
    const url = new URL(`/${supplierId}/hotels`, supplierBaseUrl);
    if (city !== undefined) {
        url.searchParams.set('city', city);
    }

    const response = await fetch(url, {
        headers: simulateOutage ? { [supplierBOutageHeader]: 'true' } : undefined,
        signal: AbortSignal.timeout(2000)
    });
    if (!response.ok) {
        throw new Error(`${suppliers[supplierId]} returned HTTP ${response.status}`);
    }

    const hotels: any = await response.json();
    if (!validateSupplierHotels(hotels)) {
        throw new Error(`${suppliers[supplierId]} returned invalid hotel data`);
    }

    return city === undefined ? hotels : hotels.filter((hotel: SupplierHotelResponse) => hotel.city.toLowerCase() === city);
}


export async function getSupplierHealth() {
  const checks = await Promise.allSettled(supplierIds.map(id => fetchHotelsFromSupplier(id)));
  const statuses = checks.map(check => check.status === 'fulfilled' ? 'up' : 'down');

  return {
    status: statuses.every(status => status === 'up') ? 'ok' : statuses.includes('up') ? 'degraded' : 'down',
    suppliers: Object.fromEntries(supplierIds.map((id, index) => [suppliers[id], statuses[index]]))
  };
}
