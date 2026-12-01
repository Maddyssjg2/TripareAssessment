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
    { name: 'Holtin', price: 5340, supplier: 'Supplier B', commissionPct: 20 },
    { name: 'Radison', price: 5900, supplier: 'Supplier A', commissionPct: 13 },
    { name: 'Harbor Inn', price: 6200, supplier: 'Supplier A', commissionPct: 12 },
    { name: 'Bay Suites', price: 4900, supplier: 'Supplier B', commissionPct: 15 }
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
