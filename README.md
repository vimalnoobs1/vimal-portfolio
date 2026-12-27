# Vimal R — Personal Brand Platform & Simplified CMS

Production-ready personal brand website and simplified Admin CMS for **Vimal R** — **Self-Learned Offensive Security Engineer** & **Founder & CEO of EV Cyber Academy Private Limited**.

## Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS, React Router
- **Backend / Auth / Storage:** Supabase (PostgreSQL with RLS, Supabase Auth, Supabase Storage)
- **Hosting:** Vercel (`vercel.json` included for SPA routing)

## Project Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Supabase
1. Create a new Supabase project.
2. Open the **SQL Editor** and run the full contents of [`supabase/schema.sql`](supabase/schema.sql).
   - Creates all **15 tables**, `updated_at` triggers, `is_super_admin()` helper, RLS policies, public `media` storage bucket, and clean seed data.
3. In **Supabase Auth → Users**, create your Super Admin user (Vimal R).
4. Grant that user Super Admin access in the SQL Editor:
   ```sql
   INSERT INTO public.admin_users (user_id, email, full_name, role)
   VALUES ('<AUTH_USER_UUID>', '<YOUR_EMAIL>', 'Vimal R', 'super_admin')
   ON CONFLICT (email) DO NOTHING;
   ```

### 3. Environment Variables
Copy `.env.example` to `.env` and fill in your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4. Local Development & Build
```bash
npm run dev     # Start local dev server
npm run build   # Build production bundle into dist/
npm run preview # Preview production build
```

### 5. Deploy to Vercel
1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Settings → Environment Variables.
4. Deploy. `vercel.json` automatically handles client-side React Router rewrites.
# vimal-portfolio
