# TripareAssessment

Compare offers from two mock suppliers and return the cheapest offer per hotel name. Temporal runs the supplier calls in parallel. Redis stores the winning offers and applies price filters.

**Stack** · Node.js, TypeScript, Express, Temporal, Redis, Docker Compose, and Postman.

## Run locally

Start [Docker Desktop](https://docs.docker.com/get-docker/) on macOS or Windows. On Windows, use Linux containers. From the project folder, run:

```sh
docker compose up --build --wait
```

Open [Hotel search](http://127.0.0.1:3000/api/hotels?city=delhi) or [Temporal UI](http://127.0.0.1:8233/namespaces/default/workflows). View the services under **Containers** in Docker Desktop. Stop the stack with `docker compose down`.

## If Docker does not start

1. Open Docker Desktop and wait for Docker Engine to start. If `docker` is not found, open a new terminal. Run `docker info` to check the engine and `docker compose version` to check Compose. On Windows, make sure Docker Desktop is using Linux containers.
2. If a port is already in use, stop the service using it or add these settings to a `.env` file in the project folder:

   ```dotenv
   API_PORT=3001
   TEMPORAL_UI_PORT=8234
   ```

   Then use `http://127.0.0.1:3001` for the API and Postman `baseUrl`, and `http://127.0.0.1:8234` for Temporal UI.

3. If a container exits or stays unhealthy, check its status and logs, then retry the build:

   ```sh
   docker compose ps --all
   docker compose logs --tail=100
   docker compose up --build --wait
   ```

### Run without Docker

Use Node.js 24, the Temporal CLI, and Redis. On Windows, run these steps inside WSL. If the Compose stack is still running, stop it with `docker compose down` first to free the API and Temporal UI ports.

From the project folder, run `npm ci` and `npm run build`. Then leave each command running in a separate terminal. Run the npm commands from the project folder.

1. `temporal server start-dev`
2. `redis-server --bind 127.0.0.1`
3. `npm start`
4. `npm run worker`

Open the same [hotel search](http://127.0.0.1:3000/api/hotels?city=delhi) and [Temporal UI](http://127.0.0.1:8233/namespaces/default/workflows) links.

## API

| Request | Result |
| --- | --- |
| `GET /api/hotels?city=delhi` | Cheapest offer per hotel name. A city with no offers returns `[]`. |
| `GET /api/hotels?city=delhi&minPrice=5340&maxPrice=5500` | Only offers within the inclusive price range. Either bound can be omitted. |
| `GET /supplierA/hotels?city=delhi` | Raw mock offers from Supplier A. |
| `GET /supplierB/hotels?city=delhi` | Raw mock offers from Supplier B. |
| `GET /health` | Status of both suppliers. |

Example response for `GET /api/hotels?city=delhi`:

```json
[
  { "name": "Holtin", "price": 5340, "supplier": "Supplier B", "commissionPct": 20 },
  { "name": "Radison", "price": 5900, "supplier": "Supplier A", "commissionPct": 13 }
]
```

Import [postman.collection.json](postman.collection.json) to run five examples. Update `baseUrl` if you changed `API_PORT`. The outage example sends `X-Simulate-Supplier-B-Down: true` and expects Supplier A's offers with `X-Failed-Suppliers: Supplier B`.
