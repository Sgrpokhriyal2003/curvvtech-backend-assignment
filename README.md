## Curvvtech Backend Assignment

### Tech Stack
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express
- **DB**: MongoDB via Mongoose
- **Auth**: JWT (HMAC)
- **Validation**: Zod
- **Rate limiting**: express-rate-limit
- **Scheduler**: node-cron

---

## Requirements
- Node.js 18+ (recommended)
- MongoDB instance (local or cloud)

---

## Setup
1. Clone the repo and install dependencies:
```bash
git clone https://github.com/Sgrpokhriyal2003/curvvtech-backend-assignment
npm install
```

2. Create a `.env` file in the project root:
```bash
PORT=
MONGO_URL=
JWT_SECRET=change_this_to_a_long_random_string
RATE_LIMIT_PER_MIN=100 # Optional: requests per minute (defaults to 100)
```

3. Start the server:
```bash
# Dev with nodemon
npm run dev

# Or production
npm start
```

Server will start at `http://localhost:PORT`.

Health check:
```bash
curl -s http://localhost:5000/health
```

---

## Rate Limiting
Global rate limiter applies to all routes.
- Window: 1 minute
- Max: `RATE_LIMIT_PER_MIN` (default 100)
- Key: Authenticated users are limited by their user id; unauthenticated traffic is limited by IP
- Exceeding returns 429 with body: `{ "success": false, "message": "Too many requests, slow down" }`

---

## Background Job
- Runs hourly (`0 * * * *`) and sets devices to `inactive` if `last_active_at` is greater than 24 hours.

---

## Authentication
- JWT via `Authorization: Bearer <token>` header for protected routes
- Token issued on login;

---

## API Reference
Base URL: ``http://localhost:PORT`` (e.g., ``http://localhost:5000``)

### Health
GET `/health`
```bash
curl -s http://localhost:5000/health
```
Response:
```json
{ "success": true, "ok": true }
```

### Auth
Base: `/auth`

1) POST `/auth/signup` — Register user
- Body (JSON):
```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "secret123",
  "role": "user"  
}
```
Notes:
- `role` is optional in validation (defaults to `user`), but the controller expects it to be present. Send it to avoid 400.

Responses:
- 201: `{ "success": true, "message": "User register successfully!" }`
- 409 if email already exists

2) POST `/auth/login` — Authenticate and receive JWT
- Body (JSON):
```json
{
  "email": "alice@example.com",
  "password": "secret123"
}
```
Response:
```json
{
  "success": true,
  "token": "<JWT>",
  "user": {"id": "...", "name": "Alice", "email": "alice@example.com", "role": "user"}
}
```



### Devices
Base: `/devices` (all routes require `Authorization: Bearer <token>`)

Model fields (summary):
- `name` (string, required)
- `type` ("light" | "fan" | "ac", required)
- `status` ("active" | "inactive", default `inactive`)
- `last_active_at` (Date | null)
- `owner_id` (ObjectId, required)

1) POST `/devices` — Register a device
- Body (JSON):
```json
{
  "name": "Living Room Light",
  "type": "light",
  "status": "inactive"
}
```
Note: Although validation marks `status` optional, the controller requires it; include `status` to avoid 400.

Response 201:
```json
{
  "success": true,
  "device": {
    "_id": "...",
    "name": "Living Room Light",
    "type": "light",
    "status": "inactive",
    "last_active_at": null,
    "owner_id": "..."
  }
}
```

2) GET `/devices` — List devices (owner-scoped)
- Query params (optional): `type`, `status`
```bash
curl -s "http://localhost:5000/devices?type=light&status=active" \
  -H "Authorization: Bearer $TOKEN"
```
Response 200: `{ "success": true, "devices": [ ... ] }`

3) PATCH `/devices/:id` — Update a device (partial)
- Body (any of): `name`, `type`, `status`
```bash
curl -s -X PATCH http://localhost:5000/devices/<DEVICE_ID> \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"active"}'
```
Response 200: `{ "success": true, "updateDevice": { ... } }`

4) DELETE `/devices/:id` — Delete a device
```bash
curl -s -X DELETE http://localhost:5000/devices/<DEVICE_ID> \
  -H "Authorization: Bearer $TOKEN"
```
Response 200: `{ "success": true, "message": "Device deleted successfully!" }`

5) POST `/devices/:id/heartbeat` — Record heartbeat and update status
- Body (JSON):
```json
{ "status": "active" }
```
Note: Validator requires `status`.

Response 200:
```json
{
  "success": true,
  "message": "Device heartbeat recorded",
  "last_active_at": "2024-01-01T12:34:56.000Z"
}
```

### Logs
Base: `/devices/:id`

1) POST `/devices/:id/logs` — Create a log entry
- Body (JSON):
```json
{
  "event": "energy",
  "value": 1.5
}
```
Response 201:
```json
{ "success": true, "message": "log created for this device", "log": { ... } }
```

2) GET `/devices/:id/logs` — Fetch last N logs (default 10)
- Query param: `limit` (optional)
```bash
curl -s "http://localhost:5000/devices/<DEVICE_ID>/logs?limit=10" \
  -H "Authorization: Bearer $TOKEN"
```
Response 200: `{ "success": true, "logs": [ ... ] }`

3) GET `/devices/:id/usage` — Aggregate usage over for 24 hours
- Query param: `range` as hours, e.g. `24h` (default `24h`)
```bash
curl -s "http://localhost:5000/devices/<DEVICE_ID>/usage?range=24h" \
  -H "Authorization: Bearer $TOKEN"
```
Response 200:
```json
{
  "success": true,
  "device_id": "...",
  "total_units_last_24h": 42
}
```

---

## Project Structure
```
src/
  app.js                 # Express app, middleware, routes
  server.js              # Server bootstrap and DB connection
  config/db.js           # Mongo connection
  middlewares/           # auth, rate limiting, validation
  routes/                # route modules
  controllers/           # route handlers
  models/                # Mongoose schemas
  validators/            # Zod request schemas
  services/              # business logic (user service)
  jobs/                  # scheduled tasks (device reset)
```

---

## Common Errors
- 400 Validation errors (Zod): returns `{ success:false, message:"validation failed!", errors:[...] }`
- 401 Missing/invalid token on protected routes
- 404 Device not found or not owned by user
- 429 Too many requests (rate limit)

---



