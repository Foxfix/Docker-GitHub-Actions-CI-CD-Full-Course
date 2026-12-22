<div align="center">

## 📣 Follow along
</div>
<div align="center">

<a href="https://www.youtube.com/@Code_ToProd/videos"><img src="https://img.shields.io/badge/YouTube-Code_ToProd-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube"></a>
&nbsp;
<a href="https://builder.aws.com/community/@codeaiflow?tab=articles"><img src="https://img.shields.io/badge/AWS_Builder-Articles-FF9900?style=for-the-badge&logoColor=white&labelColor=232F3E" alt="AWS Builder Center"></a>
&nbsp;
<a href="https://dev.to/helga_code"><img src="https://img.shields.io/badge/DEV.to-helga__code-0A0A0A?style=for-the-badge&logo=devdotto&logoColor=white" alt="DEV Community"></a>


</div>

## 💡 What is this?

## 🎬 YouTube 
[![Watch Playlist](https://i.ytimg.com/vi/HaKim6axkME/maxresdefault.jpg)](https://youtu.be/HaKim6axkME)

▶️ [Watch the full course](https://youtu.be/HaKim6axkME)

# Agile Sprint Board - Local Setup

Step-by-step guide to run the project locally: database in Docker, backend and frontend run locally from the terminal.

## Prerequisites

1. **Node.js** version 20 or higher - https://nodejs.org/ (check: `node --version`)
2. **npm** - comes with Node.js (check: `npm --version`)
3. **Docker Desktop** - https://www.docker.com/products/docker-desktop (check: `docker --version`)

## Step 1. Start the database (PostgreSQL in Docker)

```bash
docker run --name postgres-agile \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_DB=agile_board \
  -p 5432:5432 \
  -d postgres:16-alpine
```

Verify the container is running:

```bash
docker ps
```

You should see the `postgres-agile` container with status `Up`.

> If the container already exists but is stopped, start it again:
> ```bash
> docker start postgres-agile
> ```

## Step 2. Backend

```bash
cd backend
```

**2.1. Install dependencies**

```bash
npm install
```

**2.2. Create the `.env` file**

```bash
cp .env.example .env
```

The default values already work for a local setup:

```
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/agile_board
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=24h
CORS_ORIGIN=http://localhost:3000
```

No changes needed if the database is running as in Step 1.

**2.3. Generate the Prisma Client**

```bash
npx prisma generate
```

**2.4. Run database migrations**

```bash
npx prisma migrate dev
```

This creates all the tables in the `agile_board` database.

**2.5. Start the backend**

```bash
npm run dev
```

The backend will run on **http://localhost:3001**.

**Verify the backend is working** (in a new terminal):

```bash
curl http://localhost:3001/health
```

Expected response: `{"status":"ok"}`

Keep this terminal open - the backend needs to keep running.

## Step 3. Frontend

Open a **new terminal** (the backend must keep running in the previous one).

```bash
cd frontend
```

**3.1. Install dependencies**

```bash
npm install
```

**3.2. Create the `.env.local` file**

```bash
cp .env.example .env.local
```

The default value already works:

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

No changes needed.

**3.3. Start the frontend**

```bash
npm run dev
```

The frontend will run on **http://localhost:3000**. The first start may take 1-2 minutes.

## Step 4. Open the app

- App: http://localhost:3000
- Backend API: http://localhost:3001
- Health check: http://localhost:3001/health

## Step 5. Create an account

1. Open http://localhost:3000/register
2. Fill in the registration form (name, email, password)
3. Click "Create account" - you'll be logged in automatically

## Troubleshooting

**Backend can't connect to the database**
- Check the container is running: `docker ps`
- Check port 5432 isn't taken by another process: `lsof -i :5432`

**Port 3001 or 3000 already in use**
- Find the process: `lsof -i :3001` (or `:3000`)
- Stop it, or change the port in `.env` / `.env.local`

**Migration error (`prisma migrate dev`)**
- Make sure the database container is running and `DATABASE_URL` in `backend/.env` matches the container settings from Step 1

## Stopping the project

- Stop backend and frontend: `Ctrl+C` in their respective terminals
- Stop the database: `docker stop postgres-agile`
- Fully remove the database container (data will be lost): `docker rm -f postgres-agile`
