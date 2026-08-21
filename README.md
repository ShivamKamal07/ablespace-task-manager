# AbleSpace Task Manager — Full Stack Developer (Fresher) Assessment

A task management system built for the AbleSpace technical assessment: Next.js (App Router) +
Tailwind CSS on the frontend, NestJS + MongoDB on the backend.

> **New to Next.js/NestJS?** Start with [`SETUP.md`](./SETUP.md) instead — it maps this stack
> to plain MERN concepts you already know, lists exactly what to install, and has a
> troubleshooting section for the errors you're most likely to hit on first run.

## Live links

- **App:** _add your deployed frontend URL here_
- **API:** _add your deployed backend URL here_
- **Part 2 write-up:** [`PART-2-PRODUCT-UNDERSTANDING.md`](./PART-2-PRODUCT-UNDERSTANDING.md)

## Tech stack

| Layer     | Choice                                            |
| --------- | -------------------------------------------------- |
| Frontend  | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Backend   | NestJS, TypeScript                                |
| Database  | MongoDB (Mongoose)                                |
| Auth      | JWT, guest login                                  |

## Project structure

```
ablespace-task-manager/
  backend/     NestJS API (auth, users, tasks, projects)
  frontend/    Next.js app (login, tasks, projects, settings)
```

## Running locally

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env       # fill in MONGODB_URI and JWT_SECRET
npm run start:dev          # http://localhost:4000/api
```

You need a MongoDB connection string. The quickest option is a free
[MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster — create one, add your IP to the
network access list, and copy the connection string into `MONGODB_URI`. A local `mongod` instance
also works (`mongodb://localhost:27017/ablespace-tasks`).

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local  # point NEXT_PUBLIC_API_URL at the backend above
npm run dev                 # http://localhost:3000
```

Open `http://localhost:3000`, click **Continue as Guest**, and you're in.

## Deployment

The assignment requires a working live URL, so here's the fastest path:

1. **Database** — MongoDB Atlas free tier. Create a cluster, a database user, and allow access
   from anywhere (`0.0.0.0/0`) for simplicity during review.
2. **Backend** — [Render](https://render.com) or [Railway](https://railway.app):
   - New Web Service → point at `backend/` as the root directory
   - Build command: `npm install && npm run build`
   - Start command: `npm run start:prod`
   - Env vars: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN` (your deployed
     frontend URL), `PORT` (Render/Railway usually inject this automatically)
3. **Frontend** — [Vercel](https://vercel.com):
   - Import the repo, set the root directory to `frontend/`
   - Env var: `NEXT_PUBLIC_API_URL` = your deployed backend URL + `/api`
   - Deploy

Once both are live, update the **Live links** section above and make sure `CORS_ORIGIN` on the
backend matches the Vercel URL exactly (including `https://`).

## Design fidelity notes / intentional deviations

The Figma file didn't render for me in text form during development (design-only access, no
image export), so this was built entirely from the 13 screenshots shared during the assessment,
which covered: the login card, Tasks board & list views, the Fields column-visibility menu, the
task detail screen (subtasks, comments, details panel), the date picker, Projects (list +
per-project board), and Settings (Profile / Theme / Color tabs). A few deliberate calls made
where the screenshots didn't fully specify behavior:

- **Google login is UI-only.** The button renders per the design but is disabled — wiring real
  Google OAuth needs a Google Cloud project and client secret I don't have access to. Guest login
  is fully functional end-to-end (creates a user, issues a JWT, persists the session).
- **The "Updates" activity log** shown on the task detail screen (e.g. "You changed priority from
  No priority to Urgent") isn't implemented — it would need an audit-log/event model on the
  backend that wasn't in scope for the core CRUD requirements. Status, priority, subtasks, and
  comments are all fully functional; just the change-history feed is omitted.
- **Theme + accent color** persist in two places: `localStorage` (so the correct theme applies
  instantly on next load, before any API call resolves) and on the user's record in MongoDB (so
  it'd also follow a real, non-guest account across devices). A pre-hydration inline script reads
  `localStorage` before React mounts, so there's no flash of the default theme on refresh.
- **Priority icon** uses a generic ascending-bars icon (`lucide-react`'s `BarChart2`) rather than
  the exact icon glyph from Figma, since icon assets weren't exportable from the screenshots.
- **Avatars** fall back to colored initials when no `avatarUrl` is set, since guest accounts and
  seeded members don't have profile photos.
- **Priority icon** is a small hand-drawn SVG rather than an icon-library import — icon names in
  `lucide-react` get renamed between versions, so a hand-rolled SVG avoids a class of "module has
  no exported member" build errors entirely.

## API overview

All routes are prefixed with `/api` and (aside from `/auth/guest`) require
`Authorization: Bearer <token>`.

| Method | Route                          | Purpose                          |
| ------ | ------------------------------- | --------------------------------- |
| POST   | `/auth/guest`                   | Start a guest session, get a JWT |
| GET    | `/users/me`                     | Current user profile             |
| PATCH  | `/users/me`                     | Update profile fields            |
| PATCH  | `/users/me/preferences`         | Update theme / color mode        |
| GET    | `/tasks`                        | List tasks (`?project=`, `?status=`) |
| POST   | `/tasks`                        | Create task                      |
| GET    | `/tasks/:id`                    | Task detail                      |
| PATCH  | `/tasks/:id`                    | Update task                      |
| DELETE | `/tasks/:id`                    | Delete task                      |
| POST   | `/tasks/:id/subtasks`           | Add subtask                      |
| PATCH  | `/tasks/:id/subtasks/:subId`    | Update subtask                   |
| DELETE | `/tasks/:id/subtasks/:subId`    | Remove subtask                   |
| POST   | `/tasks/:id/comments`           | Add comment                      |
| GET    | `/projects`                     | List projects                    |
| POST   | `/projects`                     | Create project                   |
| GET    | `/projects/:id`                 | Project detail                   |
| PATCH  | `/projects/:id`                 | Update project                   |
| DELETE | `/projects/:id`                 | Delete project                   |

## What I'd add with more time

- Real-time updates (WebSocket/SSE) so board changes sync across open tabs
- Drag-and-drop reordering between board columns
- The task-detail "Updates" activity feed
- Automated tests (Jest for the NestJS services, Playwright for key frontend flows)
- Google OAuth wired end-to-end
