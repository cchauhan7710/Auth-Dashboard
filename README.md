# Auth-Dashboard

Role-based JWT authentication and task dashboard built with React, Vite, Express, and MongoDB.

## Local Setup

### Backend (`Backend/`)
1. Copy `Backend/.env.example` to `Backend/.env` and fill in `MONGO_URI` and `JWT_SECRET`.
2. Install and start:
   ```bash
   cd Backend
   npm install
   npm run dev
   ```

### Frontend (`Frontend/vite-project/`)
1. Copy `Frontend/vite-project/.env.example` to `Frontend/vite-project/.env` if you want to override `VITE_API_URL`.
2. Install and start:
   ```bash
   cd Frontend/vite-project
   npm install
   npm run dev
   ```

## Deployment

### Backend (Render / Railway)
- **Root Directory:** `Backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:** `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your deployed frontend URL, e.g. `https://your-app.vercel.app`)

### Frontend (Vercel)
- **Root Directory:** `Frontend/vite-project`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** `VITE_API_URL` (your deployed backend URL + `/api`, e.g. `https://your-api.onrender.com/api`)
