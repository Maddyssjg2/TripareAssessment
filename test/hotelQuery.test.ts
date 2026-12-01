import assert from 'node:assert/strict';
import { once } from 'node:events';
import type { Server } from 'node:http';
import { after, before, test } from 'node:test';
import app from '../src/api/routers/app.js';

let server: Server;
let baseUrl: string;

before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  });
});

test('rejects duplicate parameters before schema validation', async () => {
  const response = await fetch(`${baseUrl}/api/hotels?city=delhi&city=mumbai`);
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid query parameters',
    details: [{ field: 'city', message: 'must be supplied once as a string' }]
  });
});

test('validates the hotel query with the shared schema', async () => {
  const response = await fetch(`${baseUrl}/api/hotels?minPrice=abc`);
  assert.equal(response.status, 400);
  const result = await response.json() as { details: { field: string }[] };
  assert.deepEqual(result.details.map(detail => detail.field).sort(), ['city', 'minPrice']);
});

test('routes normalized city queries to both named supplier controllers', async () => {
  const [supplierA, supplierB] = await Promise.all([
    fetch(`${baseUrl}/supplierA/hotels?city=%20MUMBAI%20`),
    fetch(`${baseUrl}/supplierB/hotels?city=%20MUMBAI%20`)
  ]);

  assert.equal(supplierA.status, 200);
  assert.equal(supplierB.status, 200);
  assert.deepEqual(await supplierA.json(), [
    { hotelId: 'a3', name: 'Harbor Inn', price: 6200, city: 'mumbai', commissionPct: 12 }
  ]);
  assert.deepEqual(await supplierB.json(), [
    { hotelId: 'b3', name: 'Bay Suites', price: 4900, city: 'mumbai', commissionPct: 15 }
  ]);
});

test('handles browser preflight at the application level', async () => {
  const response = await fetch(`${baseUrl}/api/hotels`, {
    method: 'OPTIONS',
    headers: { Origin: 'https://example.com', 'Access-Control-Request-Method': 'GET' }
  });

  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), '*');
  assert.ok(response.headers.get('access-control-allow-methods')?.split(',').includes('GET'));
});
