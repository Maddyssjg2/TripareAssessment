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
    { hotelId: 'b1', name: 'Holtin', price: 5340, city: 'delhi', commissionPct: 20, supplier: 'Supplier B' },
    { hotelId: 'b3', name: 'Bay Suites', price: 4900, city: 'mumbai', commissionPct: 15, supplier: 'Supplier B' }
  ]);
});

test('matches names across case and whitespace and keeps the first offer on a tie', () => {
  const hotels = getBestOffers([
    { supplier: 'Supplier A', hotels: [{ hotelId: 'a1', city: 'delhi', name: ' Holtin ', price: 50, commissionPct: 10 }] },
    { supplier: 'Supplier B', hotels: [{ hotelId: 'b1', city: 'delhi', name: 'holtIN', price: 50, commissionPct: 20 }] }
  ]);

  assert.deepEqual(hotels, [
    { hotelId: 'a1', city: 'delhi', name: ' Holtin ', price: 50, commissionPct: 10, supplier: 'Supplier A' }
  ]);
});
