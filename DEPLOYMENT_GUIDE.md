# Deploying Eduverse Backend with Docker Sandbox

Because the Eduverse API now orchestrates a **Remote Code Execution (RCE) Sandbox** using Docker to securely isolate code executions from users (Python, C++, Java, etc.), the backend itself requires access to a Docker daemon.

Serverless platforms like Vercel and some basic App Engines do **not** support spinning up Docker containers from inside your code.

Here are the precise steps to deploy this backend correctly.

## Option A: Render.com (Recommended & Free tier)
Render allows running code in a Native Environment which supports Docker for web services!

1. Go to **[Render.com](https://render.com/)**.
2. Create a new **Web Service**.
3. Connect your GitHub repository containing the `backend` folder.
4. Set the following configuration:
    - **Language**: Node
    - **Root Directory**: `backend`
    - **Build Command**: `npm install && npm run build`
    - **Start Command**: `npm start`
5. **Environment Variables**:
    - `MONGODB_URI` = `mongodb+srv://<your-username>:<your-password>@cluster0.abcde.mongodb.net/eduverse?retryWrites=true&w=majority`
    - `PORT` = `5000`

Render automatically installs Docker on their base Node environments, so our `child_process.spawn('docker')` commands in the Sandbox Controller will work out-of-the-box.

## Option B: DigitalOcean Droplet / AWS EC2 (Ultimate Control)
If you want complete control over the Docker limits (memory constraints, fork bomb protections).

1. Spin up an Ubuntu 22.04 Droplet/EC2 instance.
2. Install Node.js and Docker.
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs docker.io
```
3. Clone your repo.
4. Set up the environment variables:
```bash
export MONGODB_URI="mongodb+srv://..."
export PORT=5000
```
5. Build and run using PM2 for process management:
```bash
cd backend
npm install
npm run build
sudo npm install -g pm2
pm2 start dist/index.js --name eduverse-backend
```
    *Note: Ensure the user running `pm2` has docker permissions (`sudo usermod -aG docker $USER`).*

### Important: Update your Frontend
Once your backend is live (e.g., `https://eduverse-api.onrender.com`), you need to update all your frontend `fetch` calls in the Next.js React components:

**Currently they say:**
`fetch("http://localhost:5000/api/...")`

**Change them to:**
`fetch("https://your-production-url.onrender.com/api/...")`

(Or better yet, replace `http://localhost:5000` with `process.env.NEXT_PUBLIC_API_URL` and configure that environment variable in Vercel/Firebase!)
