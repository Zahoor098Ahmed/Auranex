# Auranex Technologies

React and JavaScript frontend in `frontend/`. Express API and MongoDB integration in `backend/`. Each folder has its own package manifest and lockfile.

## Run locally

Use Node.js 22+ and a running local MongoDB server or an Atlas connection string.

In the backend terminal:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
npm run dev
```

Set `MONGODB_URI` and `MONGODB_DB` in `backend/.env` for your MongoDB instance. The contact form saves enquiries to the `contactMessages` collection. Check the connection at `http://localhost:5000/api/health`.

In a second terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. Vite forwards `/api` to port 5000. Set `API_PROXY_TARGET` before launching Vite if the API uses another port.

## Production

Run `npm run build` in `frontend/` and serve `frontend/dist`. Start the API with `npm start` in `backend/`. Send `/api` requests to Express through the hosting proxy, or set `VITE_API_URL` to the API origin before building and `FRONTEND_ORIGIN` to the public site origin on the backend.
