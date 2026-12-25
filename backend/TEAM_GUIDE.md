# Khimji Jewellers Analytics team guide

This guide is for the four-member team working on the existing React + Vite frontend and Node.js + Express backend.

## Project rules

- Active pages: Sign In, Home/Dashboard, Alerts, and Reports.
- Backend stack: Node.js, Express.js, JavaScript ES modules, and REST APIs.
- Database: intentionally skipped for now.
- Mock data: temporary in-memory data only when business APIs are approved.
- Do not add Django, Python, PostgreSQL, MySQL, or another backend framework.
- Do not modify frontend files while working on backend tasks.
- Do not commit or push secrets, `.env` files, `node_modules`, or the local Django backup.

## Team responsibilities

### Member 1 — Sign In and authentication

Owns the Sign In page and the authentication flow:

- Mobile number and password entry.
- OTP verification flow.
- Login, logout, and session behavior when backend authentication is approved.
- Coordination with the backend authentication endpoints in `API_PLAN.md`.

Do not change the Home/Dashboard, Alerts, or Reports designs without coordinating with their owners.

### Member 2 — Home/Dashboard

Owns the Home/Dashboard page:

- Visitor totals.
- Buying groups.
- Bills and conversion.
- Hourly visitor charts.
- Visitor split.
- Showroom and camera context.
- Counter staffing status.

The planned backend resource group is `/api/showrooms/:showroomId/dashboard`.

### Member 3 — Alerts

Owns the Alerts page:

- Open alerts.
- Alert details.
- Alert status.
- Acknowledge actions.

The planned backend resource group is `/api/showrooms/:showroomId/alerts`.

### Member 4 — Reports

Owns the Reports page:

- Day, Week, Month, and Custom filters.
- Visitor and buying-group trends.
- Visitor group sizes.
- Counter gaps.
- Security events.
- Future report export behavior.

The planned backend resource group is `/api/showrooms/:showroomId/reports`.

## Clone the repository

Each team member clones the repository once. Replace `REPOSITORY_URL` with the team’s actual GitHub repository URL.

```bash
git clone REPOSITORY_URL khimji-analytics
cd khimji-analytics
git switch main
git pull origin main
```

Example format:

```bash
git clone https://github.com/OWNER/REPOSITORY.git khimji-analytics
```

## Set up the backend

Run these commands from the project root:

```bash
cd backend
npm install
```

Create a local environment file from the template.

PowerShell on Windows:

```powershell
Copy-Item .env.example .env
```

macOS, Linux, or Git Bash:

```bash
cp .env.example .env
```

The default `.env` values use:

```text
NODE_ENV=development
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

The `.env` file is local-only and must not be committed.

## Run the backend locally

From `backend/`:

```bash
npm run dev
```

This starts Nodemon and reloads the server when backend source files change.

The normal start command is:

```bash
npm start
```

The server runs at:

```text
http://localhost:5000
```

Verify the health endpoint in a browser, Postman, or terminal:

```text
GET http://localhost:5000/api/health
```

PowerShell:

```powershell
Invoke-RestMethod http://localhost:5000/api/health
```

curl:

```bash
curl http://localhost:5000/api/health
```

Only the health API is implemented currently. Do not build business APIs until the team agrees on the mock data shape and endpoint contract.

## Branching workflow

Never work directly on `main`.

Start every task from an up-to-date main branch:

```bash
git switch main
git pull origin main
git switch -c feature/member-1-auth
```

Use one branch per task. Suggested branch names are:

- `feature/member-1-auth`
- `feature/member-2-dashboard`
- `feature/member-3-alerts`
- `feature/member-4-reports`
- `docs/team-guide`

Use a new branch name if the old branch already has an open Pull Request.

## Save work locally

Check what changed:

```bash
git status
```

Review the exact diff:

```bash
git diff
```

Stage only the files belonging to your task:

```bash
git add backend/src/routes/health.routes.js
```

Commit with a short, clear message:

```bash
git commit -m "feat: add health route"
```

Do not commit `.env`, `node_modules`, generated files, or unrelated frontend changes.

## Push and open a Pull Request

Push your branch the first time with:

```bash
git push -u origin feature/member-1-auth
```

After that, use:

```bash
git push
```

On GitHub:

1. Open the repository.
2. Click the prompt to create a Pull Request for your pushed branch.
3. Set the base branch to `main`.
4. Explain what changed and how it was tested.
5. Ask another team member to review it.
6. Merge only after review and passing checks.

Do not commit or push automatically from Codex. The developer should review and run the Git commands.

## Pull the latest team work

Before starting new work:

```bash
git switch main
git pull origin main
```

To update an existing feature branch with the latest main branch:

```bash
git switch feature/member-1-auth
git fetch origin
git merge origin/main
```

If the team prefers rebasing, agree on that before using it. Do not rewrite a shared branch without coordination.

## Avoiding merge conflicts

- Pull `main` before creating a feature branch.
- Keep each member responsible for their own page and backend area.
- Avoid editing shared files unnecessarily.
- Make small commits with one purpose.
- Do not run formatters over files outside your task.
- Communicate before changing shared contracts such as API response shapes.
- Pull or merge the latest `main` before opening a Pull Request.
- Resolve conflicts locally, then run the backend checks again.

If Git reports a conflict:

```bash
git status
```

Open each conflicted file and remove the conflict markers:

```text
<<<<<<< current-change
=======
>>>>>>> incoming-change
```

Then stage the resolved files and finish the merge:

```bash
git add path/to/resolved-file.js
git commit -m "chore: resolve merge conflicts"
git push
```

Never use `git reset --hard` to solve a conflict unless the team explicitly agrees, because it can delete local work.

## Current backend status

Completed:

- Express ES-module server structure.
- dotenv configuration.
- CORS configuration.
- Health-check route.
- 404 and error middleware.
- Development and production scripts.
- Backend `.gitignore` and `.env.example`.
- Four-page API plan.

Still pending:

- Authentication business APIs.
- Home/Dashboard business APIs.
- Alerts business APIs.
- Reports business APIs.
- Temporary mock data modules for those APIs.
- MongoDB integration at a later project stage.
