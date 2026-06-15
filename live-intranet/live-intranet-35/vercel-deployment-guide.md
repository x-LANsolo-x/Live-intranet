# Deploying Live Intranet on Vercel

Deploying your full-stack application involves separating the process into two parts: deploying your **Vite React Frontend** and handling your **Node.js Express Backend**.

## ⚠️ Important Warning Regarding the Backend

Your backend uses **SQLite** (`clubs.sqlite3`) as a database and stores data locally. 
Vercel uses a **Serverless** architecture, which means its filesystem is ephemeral (read-only, and any changes are lost when the function spins down). 

If you deploy your Node.js backend to Vercel:
- **Your SQLite database will reset** frequently, leading to data loss.
- Any uploaded files stored locally on the server will disappear.

### The Recommended Architecture
1. **Frontend:** Deploy the `live-intranet-35` folder to **Vercel** (Vercel is perfect for this).
2. **Backend:** Deploy your `INTRANET/backend` folder to a persistent hosting provider like **Render**, **Railway**, or **DigitalOcean** (or migrate your SQLite database to a cloud database like Supabase/PostgreSQL before deploying the backend to Vercel).

---

## Step 1: Deploying the Frontend (Vercel)

The easiest way to deploy the frontend is by connecting your GitHub repository to Vercel.

1. **Push your code to GitHub** (if you haven't already).
2. Go to [Vercel](https://vercel.com/) and sign in.
3. Click **Add New Project** and import your GitHub repository.
4. **Configure the Project:**
   - **Framework Preset:** Vercel should automatically detect **Vite**.
   - **Root Directory:** Click "Edit" and select the `live-intranet-35` directory since your frontend isn't in the root of the repo.
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. **Environment Variables:** Add any environment variables your React app needs (e.g., your backend API URL). For example:
   - `VITE_API_BASE_URL` = `https://your-deployed-backend-url.com`
6. Click **Deploy**. Vercel will build and serve your frontend!

---

## Step 2: Deploying the Backend (Alternative: Render/Railway)

Since Vercel is not suitable for your SQLite backend, here is how you can deploy it on Render (which supports persistent disks):

1. Go to [Render](https://render.com/) and create an account.
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository.
4. **Configuration:**
   - **Root Directory:** `INTRANET/backend` (or wherever your backend lives).
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. **Persistent Disk (Crucial for SQLite):**
   - Scroll down to "Advanced".
   - Add a **Disk**. Set the mount path to where your `clubs.sqlite3` file is stored (e.g., `/opt/render/project/src/data`).
   - *Note:* You'll need to update your backend code to read/write the SQLite database from this mount path instead of the local folder.
6. **Environment Variables:** Add any `.env` variables from your backend (e.g., Google API credentials).
7. Click **Create Web Service**.

---

## Step 3: Connecting the Two

Once your backend is deployed on Render/Railway, it will give you a public URL (e.g., `https://my-backend.onrender.com`).

1. Go back to your **Vercel Dashboard** for the frontend.
2. Go to **Settings > Environment Variables**.
3. Update your API URL variable (e.g., `VITE_API_BASE_URL`) to point to your new backend URL instead of `http://localhost:your-port`.
4. Trigger a new deployment on Vercel so the frontend builds with the new API URL.

### Summary
- Use **Vercel** for `live-intranet-35` (Frontend).
- Use **Render / Railway** for `INTRANET/backend` (Backend) to keep your SQLite data safe.
