# Deployment Guide

This guide details how to deploy the NGO Beneficiary Management Platform.

## Prerequisites

-   GitHub Account
-   Vercel Account (Frontend)
-   Render Account (Backend)
-   Supabase Account (Database)

## 1. Database Setup (Supabase)

1.  Create a new project on [Supabase](https://supabase.com).
2.  Go to **Project Settings > Database** and copy the `Connection String` (Node.js).
    -   It should look like: `postgres://postgres.xxxx:[YOUR-PASSWORD]@aws-0-region.pooler.supabase.com:6543/postgres`
3.  Save this for the Backend Environment Variables.

## 2. Backend Deployment (Render)

1.  Push your code to a GitHub repository.
2.  Log in to [Render](https://render.com).
3.  Click **New +** > **Web Service**.
4.  Connect your GitHub repo.
5.  **Root Directory**: `backend`
6.  **Build Command**: `npm install`
7.  **Start Command**: `node server.js`
8.  **Environment Variables**:
    -   `PORT`: `5000` (or default 10000)
    -   `NODE_ENV`: `production`
    -   `DATABASE_URL`: (Paste Supabase connection string)
    -   `JWT_SECRET`: (Generate a strong random string)
    -   `JWT_REFRESH_SECRET`: (Generate a strong random string)
    -   `ENCRYPTION_KEY`: (32-character string for AES-256)
    -   `CLIENT_URL`: (URL of your Vercel frontend, e.g., `https://your-app.vercel.app`)

## 3. Frontend Deployment (Vercel)

1.  Log in to [Vercel](https://vercel.com).
2.  **Add New...** > **Project**.
3.  Import the same GitHub repo.
4.  **Root Directory**: Edit to select `frontend`.
5.  **Framework Preset**: Vite.
6.  **Environment Variables**:
    -   `VITE_API_URL`: (URL of your Render backend, e.g., `https://your-api.onrender.com/api`)
    -   Wait, our code uses `http://localhost:5000/api` hardcoded in `src/services/api.js`?
    -   **ACTION REQUIRED**: Update `src/services/api.js` to use `import.meta.env.VITE_API_URL`.

## 4. Final Configuration

1.  Update `frontend/src/services/api.js`:
    ```javascript
    const api = axios.create({
        baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
        // ...
    });
    ```
2.  Commit and Push.
3.  Redeploy Frontend.

## 5. Admin Seed

1.  Connect to your remote DB or use the Render Shell.
2.  Run `node scripts/seedAdmin.js` (ensure `.env` is set in shell or script uses env vars).
