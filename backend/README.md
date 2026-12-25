# Khimji Jewellers Analytics backend

This is the initial Node.js + Express REST API foundation for the four active pages: Sign In, Home/Dashboard, Alerts, and Reports. It uses ES modules, environment variables, CORS, and temporary process-only data. There is deliberately no database in this phase.

## Files

- `src/server.js` starts the HTTP server.
- `src/app.js` creates the Express app and registers middleware and routes.
- `src/config/env.js` loads `.env` values with `dotenv`.
- `src/routes/` contains URL-to-controller mappings.
- `src/controllers/` handles HTTP request and response details.
- `src/services/` contains application logic; the health service is the first example.
- `src/middleware/` contains shared 404 and error handling.
- `.env.example` documents local environment variables.
- `API_PLAN.md` maps only the four active frontend pages to future REST endpoints.

## Commands

From the `backend` directory:

```bash
npm install
npm run dev
npm start
```

- `npm install` installs the dependencies listed in `package.json`.
- `npm run dev` starts the server with Nodemon and reloads it after source changes.
- `npm start` starts the server normally for production-like execution.

The health check is available at `GET http://localhost:5000/api/health`.
