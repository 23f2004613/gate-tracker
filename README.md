# GATE DA Tracker

Track GATE 2027 Data Science & AI preparation — week by week topic completion with per-user progress saved to a database.

## Stack

- **Next.js 14** (App Router)
- **NextAuth.js** — Email + Google OAuth
- **Prisma** + **Neon** (serverless PostgreSQL, free tier)
- **Tailwind CSS**
- **Vercel** deployment

---

## Local Setup

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/gate-tracker
cd gate-tracker
npm install
```

### 2. Set up Neon database (free)

1. Go to [neon.tech](https://neon.tech) → create account → new project
2. Copy the connection string (looks like `postgresql://user:pass@host/dbname?sslmode=require`)

### 3. Set up Google OAuth

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create project → APIs & Services → Credentials → Create OAuth 2.0 Client ID
3. Application type: **Web application**
4. Authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://your-vercel-app.vercel.app/api/auth/callback/google`
5. Copy Client ID and Client Secret

### 4. Create `.env.local`

```bash
cp .env.example .env.local
```

Fill in:
```
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="run: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
```

### 5. Push DB schema & run

```bash
npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gate-tracker.git
git push -u origin main
```

### 2. Import on Vercel

1. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
2. Select `gate-tracker`
3. Add environment variables (same as `.env.local` but with production values):
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` → `https://your-app.vercel.app`
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
4. Deploy

### 3. Update Google OAuth redirect URI

Add `https://your-app.vercel.app/api/auth/callback/google` to authorized URIs in Google Console.

---

## Features

- Public signup (email/password or Google)
- 19-week GATE DA syllabus (May–Sep 2026)
- Per-topic checkboxes with instant save
- Overall progress % + per-subject breakdown
- Each user's progress is saved independently
