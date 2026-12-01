import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getBestOffers } from '../src/hotel/getBestOffers.js';
import { getMockHotels } from '../src/hotel/index.js';

test('keeps the cheapest supplier offer and includes hotels listed by one supplier', () => {
  const hotels = getBestOffers([
    { supplier: 'Supplier A', hotels: getMockHotels('supplierA') },
    { supplier: 'Supplier B', hotels: getMockHotels('supplierB') }
  ]);

  assert.deepEqual(hotels, [
    { name: 'Holtin', price: 5100, supplier: 'Supplier B', commissionPct: 18 },
    { name: 'Radison', price: 5900, supplier: 'Supplier A', commissionPct: 13 },
    { name: 'Taj Palace', price: 7500, supplier: 'Supplier B', commissionPct: 18 },
    { name: 'The Grand', price: 3900, supplier: 'Supplier B', commissionPct: 11 },
    { name: 'Harbor Inn', price: 6100, supplier: 'Supplier A', commissionPct: 11 },
    { name: 'Bay Suites', price: 4600, supplier: 'Supplier B', commissionPct: 13 },
    { name: 'Sea View Hotel', price: 2500, supplier: 'Supplier B', commissionPct: 10 },
    { name: 'City Comfort', price: 1000, supplier: 'Supplier B', commissionPct: 8 },
    { name: 'Royal Orchid', price: 5500, supplier: 'Supplier A', commissionPct: 12 },
    { name: 'Green Park', price: 2800, supplier: 'Supplier B', commissionPct: 11 },
    { name: 'Budget Stay', price: 1200, supplier: 'Supplier A', commissionPct: 8 },
    { name: 'Lake Palace', price: 6500, supplier: 'Supplier A', commissionPct: 13 },
    { name: 'Hotel Sunrise', price: 2800, supplier: 'Supplier A', commissionPct: 10 },
    { name: 'Grand Hyatt', price: 5800, supplier: 'Supplier A', commissionPct: 12 },
    { name: 'Pearl Residency', price: 1800, supplier: 'Supplier B', commissionPct: 9 },
    { name: 'The Park', price: 4200, supplier: 'Supplier A', commissionPct: 11 },
    { name: 'Coastal Inn', price: 1300, supplier: 'Supplier B', commissionPct: 8 }
  ]);
});

test('matches names across case and whitespace and keeps the first offer on a tie', () => {
  const hotels = getBestOffers([
    { supplier: 'Supplier A', hotels: [{ hotelId: 'a1', city: 'delhi', name: ' Holtin ', price: 50, commissionPct: 10 }] },
    { supplier: 'Supplier B', hotels: [{ hotelId: 'b1', city: 'delhi', name: 'holtIN', price: 50, commissionPct: 20 }] }
  ]);

  assert.deepEqual(hotels, [
    { name: 'Holtin', price: 50, supplier: 'Supplier A', commissionPct: 10 }
  ]);
});
