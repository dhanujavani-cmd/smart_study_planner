# Smart Study Planner (MERN)

A full-stack study planner where each student can register, log in, create and manage personal study sessions, view today's schedule, see in-app reminders, and track daily progress.

## Features
- Register, login and logout with bcrypt password hashing and JWT authentication.
- Protected React routes and user-specific study session APIs.
- Create, view, update and delete study sessions.
- Mark sessions Completed or Pending.
- Dashboard with today's sessions, Due Now / Overdue labels, completed minutes and daily progress.
- Client and server environment variable examples.
- Fetch API with async/await.

## Technologies
React, Vite, React Router, Express, MongoDB Atlas, Mongoose, bcryptjs, jsonwebtoken, dotenv, CSS.

## Project structure
```text
smart-study-planner/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
└── server/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── .env.example
    └── package.json
```

## Requirements
- Node.js 18 or later
- MongoDB Atlas account (or local MongoDB)
- Git and Postman (recommended)

## Setup

### 1. Backend
Open a terminal:
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and fill in your own values:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=use_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
Start the backend:
```bash
npm run dev
```
The API runs at `http://localhost:5000`.

### 2. Frontend
Open another terminal:
```bash
cd client
npm install
```
Copy `.env.example` to `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start React:
```bash
npm run dev
```
Open `http://localhost:5173`.

## API endpoints

All session endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/sessions` | Get logged-in user's sessions |
| GET | `/api/sessions/today` | Get today's sessions |
| POST | `/api/sessions` | Create a session |
| GET | `/api/sessions/:id` | Get one owned session |
| PUT | `/api/sessions/:id` | Update an owned session |
| PATCH | `/api/sessions/:id/status` | Change status |
| DELETE | `/api/sessions/:id` | Delete an owned session |
| GET | `/api/health` | API health check |

## Session validation
- Subject, topic, study date and reminder time are required.
- Duration must be a number greater than zero.
- Status is `Pending` or `Completed` (defaults to `Pending`).

## Postman testing
1. Register or login using the auth endpoints.
2. Copy the returned token.
3. For session requests, add `Authorization` header with value `Bearer YOUR_TOKEN`.
4. Test create, list, update, status change and delete. Try a second account to verify users cannot access each other's sessions.

## Test login
For a submission demo, create your own account using the Register page. Do not publish a real password in this README. If your evaluator requires a fixed demo account, create one specifically for evaluation and share its credentials separately through the approved submission method.

## AI-assisted development record (sample – edit to match your actual work)
| Prompt used | How the output was checked / corrected |
|---|---|
| "Create Express and Mongoose user registration/login APIs using bcrypt and JWT." | Checked validation, password hashing, token payload and tested both endpoints in Postman. |
| "Debug a React protected route that should redirect unauthenticated users to login." | Checked route behavior after refresh, logout and invalid token; corrected imports and state handling as needed. |
| "Write a README for a MERN study planner with setup steps and API endpoints." | Compared each command and endpoint against the actual project files and removed any unsupported claims. |

Only keep AI prompts and correction notes that accurately describe your own development process.

## GitHub checklist
- Commit `client/` and `server/`.
- Do **not** commit `.env`, `node_modules/`, or build output.
- `.gitignore` is provided at the project root.

## Screenshots for submission
Capture your own running application:
1. Login page
2. Dashboard with today's sessions
3. Add Session form
4. Session list with Due Now / Overdue / Completed states
5. Daily progress summary

## Deployment
Deploy the backend to a Node hosting platform and the frontend to a static hosting platform. Set the same environment variables in each platform's dashboard. Set `VITE_API_URL` to the deployed backend URL plus `/api`, set `CLIENT_URL` to the deployed frontend origin, and use MongoDB Atlas for `MONGODB_URI`. Never upload actual secrets.
