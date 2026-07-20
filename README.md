# Media Care Setup

This project has two apps:

- `server/` for the Express + MongoDB backend
- `client/` for the Vite + React frontend

## Requirements

- Node.js 18 or newer
- MongoDB running locally or a valid MongoDB Atlas connection string

## Backend Setup

1. Open a terminal in `server/`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `server/config.env` if it does not exist.
4. Copy the values from `server/example.env` and update them for your machine.

Important backend variables:

- `PORT` - backend port, default `5000`
- `DATABASE` - MongoDB connection string
- `DATABASE_PASSWORD` - only needed when `DATABASE` contains `<PASSWORD>`
- `JWT_SECRET` - secret used to sign auth tokens
- `JWT_EXPIRES_IN` - token lifetime, for example `90d`
- `JWT_COOKIE_EXPIRES_IN` - cookie lifetime in days
- `FRONTEND_URL` - frontend origin, for example `http://localhost:3000`

5. Start the backend:

   ```bash
   npm run dev
   ```

The backend listens on `http://localhost:5000` by default.

## Frontend Setup

1. Open a second terminal in `client/`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the frontend:

   ```bash
   npm run dev
   ```

The frontend runs on `http://localhost:3000`.

## API Connection

- The frontend API layer uses `/api` by default.
- Vite proxies `/api` requests to `http://localhost:5000` during development.
- If you want to point the frontend somewhere else, set `VITE_API_URL` in a `.env` file inside `client/`.

## Backend Routes Used by the Frontend

- `POST /api/auth/login`
- `POST /api/auth/signup`
- `POST /api/auth/forgot-password`
- `GET /api/appointments/slots/:doctorId`
- `POST /api/appointments`

## Common Issues

- If login or signup fails, confirm the backend is running and `config.env` is filled in correctly.
- If API requests fail from the browser, make sure the frontend is started with Vite so the `/api` proxy is active.
- If MongoDB fails to connect, check that the `DATABASE` string is valid and that `DATABASE_PASSWORD` matches the placeholder rules in your connection string.

## Link of Video

```text
https://drive.google.com/file/d/1zkjtCC1AgsptyiAgQ3n869P5p4bIl1_o/view?usp=sharing
```
