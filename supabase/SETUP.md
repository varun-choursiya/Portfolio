# Portfolio Admin CMS — Supabase Setup Guide

Your portfolio CMS is powered by **Supabase (Free Tier)**: Auth + PostgreSQL (with strict Row Level Security) + Storage (`portfolio-media`).

## 1. Create your single Admin Account
1. Open your Supabase project (`varun-portfolio-cms`) → **Authentication → Providers → Email**.
2. Toggle **OFF** **"Allow new users to sign up"** (so nobody else can register!).
3. Open **Authentication → Users → Add User → Create new user**.
   - Email: `chourasiavarun16@gmail.com` (or whichever private email you prefer)
   - Choose a strong password and check **Auto Confirm User**.
4. Copy the new user's **UUID** (`User UID`).

## 2. Grant Admin Role in `public.admin_users`
Open **SQL Editor** in Supabase and run:

```sql
INSERT INTO public.admin_users (user_id, email)
VALUES ('PASTE-YOUR-USER-UUID-HERE', 'chourasiavarun16@gmail.com')
ON CONFLICT (user_id) DO NOTHING;
```

## 3. Environment Variables
Add these **public** variables to `.env.local` (already gitignored) and to **Vercel → Settings → Environment Variables**:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_KEY
```

> **Security:** NEVER add `SUPABASE_SERVICE_ROLE_KEY` to Vite or frontend environment variables. All write permissions are enforced server-side in PostgreSQL via `private.is_admin()` Row Level Security policies.

## 4. Using `/admin`
Visit `https://www.varunchoursiya.dev/admin` (or `http://localhost:3000/admin` locally).
- Unauthenticated users see only the login screen.
- Any signed-in user not listed in `public.admin_users` is immediately signed out and blocked.
- Toggling **Published / Draft** takes effect immediately on the public portfolio with **no Vercel redeploy**.
