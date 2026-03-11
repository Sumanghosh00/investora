# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Backend (Node/Express)

The frontend is built with React/Vite; the backend lives in the `backend` folder and exposes a JSON REST API backed by MongoDB.

### MongoDB Setup

#### Option 1: Local MongoDB

1. **Install MongoDB locally**: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
2. **Start MongoDB**: Run `mongod` command (varies by OS)
3. **Set MONGO_URI in `.env`**: `mongodb://localhost:27017/investora`

#### Option 2: MongoDB Atlas (Cloud)

1. Create free cluster at [mongodb.com/cloud](https://www.mongodb.com/cloud)
2. Get connection string from Atlas dashboard
3. Update `.env` with that connection string
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/investora
   ```

### Features

1. User registration & login with **JWT authentication**
2. Password hashing with **bcrypt**
3. Role field (`investor` or `startup`) for conditional access
4. Protected endpoints and role-based middleware

### Getting started

```bash
cd backend
npm install      # install server dependencies
cp .env.example .env
# edit .env with values (MONGO_URI, JWT_SECRET, etc.)

npm run dev      # start with nodemon (auto-reload)
# OR
npm start        # run production server
```

The server listens on the port defined in `.env` (5000 by default).

### API overview

| Route | Method | Description |
|-------|--------|-------------|
| `/api/auth/register` | POST | create a new user
| `/api/auth/login` | POST | authenticate and receive JWT
| `/api/user/profile` | GET | return current user's info
| `/api/user/investor` | GET | investors only
| `/api/user/startup` | GET | startup owners only |
| `/api/investments` | GET | list investments (investors only) |
| `/api/investments` | POST | create investment (startups only) |
| `/api/chatbot` | POST | (startup only) send message to AI assistant, returns text reply |

Requests to protected routes must include an `Authorization: Bearer <token>` header.

### Example curl commands

```bash
# register new user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","password":"password123","role":"investor"}'

# login and capture token
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"password123"}' | jq -r '.token')

# get profile
curl http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer $TOKEN"
```
### Notes

- Backend and frontend run independently. You can adjust front-end requests to hit `http://localhost:5000` (or whichever port).
- **AI chatbot**: the `/api/chatbot` route is a protected, startup-owner-only endpoint that forwards messages to an OpenAI model. Add `OPENAI_API_KEY` to your `.env` (e.g. `OPENAI_API_KEY=sk-...`) before starting the server. If the key is missing, the endpoint will return a helpful placeholder message.

- Consider tools like `concurrently` or `npm-run-all` if you want a single command launching both.

---

## Frontend (React/Vite) - Connection Setup

### Frontend Features

- Built with **React** & **Vite**
- **Bootstrap 5** for styling
- **React Router** for navigation
- Auth context to manage user state globally
- API service layer (`src/services/api.js`) to handle backend calls

### Getting Started (Frontend)

```bash
# from project root
npm install       # install frontend dependencies
npm run dev       # start Vite dev server (default: http://localhost:5173)
```

### Frontend Structure

```
src/
├── components/
│   └── Navbar.jsx
├── context/
│   └── AuthContext.jsx      # user & token state
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx            # calls /api/auth/login
│   ├── Register.jsx         # calls /api/auth/register
│   ├── InvestorDashboard.jsx    # /investor route
│   └── StartupDashboard.jsx     # /startup route
├── services/
│   └── api.js               # fetch wrapper with token handling
├── App.jsx                  # router setup + AuthProvider wrapper
├── main.jsx
└── ...
```

### User Flow

1. User registers/logs in → credentials sent to `/api/auth/register` or `/api/auth/login`
2. Backend returns JWT token + user info
3. Frontend stores token in **localStorage** for future requests
4. Token auto-injected into subsequent API calls via `api.js` helper
5. Based on role, user redirected to `/investor` or `/startup` dashboard
6. Protected routes check `user` in AuthContext; if missing, redirect to login

### API Integration

All API calls are centralized in [src/services/api.js](src/services/api.js).

```javascript
import { login, register, listInvestments } from "./services/api";

// Example: Login
const data = await login(email, password, role);
localStorage.setItem("token", data.token);
```

The `api.js` helper automatically:
- Sets `Authorization: Bearer <token>` header on protected routes
- Catches errors and throws them for component-level handling
- Uses `API_URL` (default: `http://localhost:5000/api`)

### Running Both Simultaneously

In two separate terminals:

```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
npm run dev
```

Or from root, use:

```bash
# if you've installed concurrently
npm install --save-dev concurrently
# then update root package.json scripts:
"scripts": {
  "dev": "concurrently \"npm run dev\" \"npm run backend\""
}
npm run dev
```
