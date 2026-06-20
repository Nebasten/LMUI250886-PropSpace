# MongoDB Setup Guide for PropSpace

PropSpace needs a MongoDB connection string (`MONGO_URI`) in the backend's
`.env` file before it will run. You have two options:

- **Option A — MongoDB Atlas (recommended)**: free, cloud-hosted, nothing to
  install. Best if you want this working in the next 5 minutes.
- **Option B — Local MongoDB**: install MongoDB on your own machine.

Pick one. You only need to do this once.

---

## Option A: MongoDB Atlas (cloud, free tier)

### Step 1 — Create an account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google/GitHub.

### Step 2 — Create a free cluster
1. After signing in, click **"Build a Database"**.
2. Choose the **M0 Free** tier.
3. Pick any cloud provider (AWS/Google/Azure) and a region close to you.
4. Name your cluster (e.g. `PropSpaceCluster`) and click **Create**.
5. Wait 1–3 minutes while Atlas provisions the cluster.

### Step 3 — Create a database user
1. You'll be prompted to create a database user (separate from your Atlas
   login). Choose **Username and Password**.
2. Set a username, e.g. `propspace_admin`.
3. Click **Autogenerate Secure Password** (or set your own) and **copy it
   somewhere safe** — you'll need it in Step 5.
4. Click **Create User**.

### Step 4 — Allow network access
1. In the **Network Access** tab (left sidebar), click **Add IP Address**.
2. For development, click **Allow Access From Anywhere** (adds `0.0.0.0/0`).
   - This is fine for local development/testing. For a real production
     deployment, restrict this to your server's IP instead.
3. Click **Confirm**.

### Step 5 — Get your connection string
1. Go to **Database** (left sidebar), find your cluster, and click
   **Connect**.
2. Choose **"Drivers"** (or "Connect your application").
3. Select **Node.js** as the driver, and the version shown.
4. Copy the connection string. It looks like:
   ```
   mongodb+srv://propspace_admin:<password>@propspacecluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with the actual password from Step 3.
6. Add a database name right after `.net/` and before the `?`, e.g.:
   ```
   mongodb+srv://propspace_admin:YOUR_PASSWORD@propspacecluster.xxxxx.mongodb.net/propspace?retryWrites=true&w=majority
   ```
   (`propspace` here is the database name — MongoDB creates it automatically
   the first time data is written, you don't need to create it manually.)

### Step 6 — Add it to your `.env`
1. In `backend/.env` (copy from `backend/.env.example` if you haven't):
   ```
   MONGO_URI=mongodb+srv://propspace_admin:YOUR_PASSWORD@propspacecluster.xxxxx.mongodb.net/propspace?retryWrites=true&w=majority
   PORT=5000
   JWT_SECRET=replace_this_with_any_random_string
   JWT_EXPIRE=7d
   ```
2. Save the file.

### Step 7 — Start the backend
```bash
cd backend
npm install
npm run dev
```

You should see in the terminal:
```
MongoDB connected: propspacecluster-shard-00-00.xxxxx.mongodb.net
Server running on port 5000
```

If you see `Error connecting to MongoDB`, double check:
- The password in the URI has no typos (and doesn't contain `<` `>`).
- If your password has special characters like `@`, `:`, `/`, or `#`, you
  must URL-encode them (e.g. `@` becomes `%40`).
- Network Access in Atlas includes your current IP (or `0.0.0.0/0`).

---

## Option B: Local MongoDB (install on your own machine)

### Windows
1. Download the MongoDB Community Server installer:
   https://www.mongodb.com/try/download/community
2. Run the installer, choose **Complete** setup, and make sure
   **"Install MongoDB as a Service"** is checked.
3. MongoDB will start automatically as a background service.
4. Your connection string is simply:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/propspace
   ```

### macOS (using Homebrew)
```bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
```
Connection string:
```
MONGO_URI=mongodb://127.0.0.1:27017/propspace
```

### Linux (Ubuntu/Debian)
```bash
# import the public key
curl -fsSL https://pgp.mongodb.com/server-7.0.asc | sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor

# add the MongoDB repo
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

sudo apt-get update
sudo apt-get install -y mongodb-org

# start it and enable it on boot
sudo systemctl start mongod
sudo systemctl enable mongod
```
Connection string:
```
MONGO_URI=mongodb://127.0.0.1:27017/propspace
```

### Verify it's running
```bash
mongosh
```
If this opens a Mongo shell prompt (`test>`), MongoDB is running correctly.
Type `exit` to leave the shell.

### Add it to `.env`
```
MONGO_URI=mongodb://127.0.0.1:27017/propspace
PORT=5000
JWT_SECRET=replace_this_with_any_random_string
JWT_EXPIRE=7d
```

---

## Verifying the connection from the app

Once `npm run dev` is running in `backend/` with no errors, test it:

```bash
curl http://localhost:5000
# should return: {"message":"PropSpace API is running"}

curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
# should return a JSON object with your new user + a JWT token
```

If both work, your database is connected and the full auth + property CRUD
system is live.

## Viewing your data

To browse what's actually in the database:

- **Atlas users**: go to your cluster → **Browse Collections** in the Atlas
  dashboard. You'll see a `propspace` database with collections like `users`,
  `properties`, `favorites`, `conversations`, `messages`, `notifications`,
  `bookings`, and `transactions` once you start using the app.
- **Local MongoDB users**: install **MongoDB Compass**
  (https://www.mongodb.com/products/compass), open it, and connect to
  `mongodb://127.0.0.1:27017`. You'll see the same collections.

## Common issues

| Problem | Fix |
|---|---|
| `MongooseServerSelectionError` | Your `MONGO_URI` is wrong, or your IP isn't whitelisted in Atlas Network Access. |
| `Authentication failed` | Wrong username/password in the connection string. Re-check Step 3 (Atlas) and make sure special characters are URL-encoded. |
| `ECONNREFUSED 127.0.0.1:27017` | Local MongoDB isn't running. Start it with `sudo systemctl start mongod` (Linux) or `brew services start mongodb-community` (Mac). |
| App says "Error connecting to MongoDB" and exits immediately | The `.env` file is missing or `MONGO_URI` isn't set. Make sure you copied `.env.example` to `.env` and filled it in. |
