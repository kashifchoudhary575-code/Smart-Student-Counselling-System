# Rahnuma — Smart Student Counselling System

AI-powered academic & career guidance platform for Pakistani students, built exactly per the
project blueprint: Google Login, a fast AI chatbot, career/university/scholarship guidance,
a student dashboard, and an admin panel — full stack, with data stored in PostgreSQL.

**Stack:** React (Vite) + Tailwind CSS + Three.js · Node.js + Express · PostgreSQL (Sequelize) · Google OAuth · Gemini API

```
smart-student-counselling-system/
├── frontend/     React app (student site + admin panel UI)
├── backend/      Express API (auth, chatbot, admin, database)
└── database/     schema.sql (raw SQL reference for the schema)
```

## 1. What's included

- **Home page** — hero with a 3D "guidance constellation" (Three.js) showing Matric → stream →
  degree branches, 6 campus-life photos, features, FAQs, "Continue with Google" button in the top navbar.
- **Google Login** — real Google OAuth 2.0 flow (Passport.js), no email/password for students.
- **AI Chatbot** — answers instantly from an admin-editable knowledge base for common questions
  (Matric ke baad kya karun, ICS ya FSc, scholarships, etc.), and falls back to the **Gemini API**
  for anything else, so it feels as fast as Gemini itself.
- **Student Dashboard** — chatbot, editable profile (education level / interest / city), recent
  search history, recommended universities & scholarships — all pulled live from PostgreSQL.
- **Admin Panel** (separate login, `/admin/login`) — analytics, manage students, universities,
  scholarships, and the AI knowledge base that powers the chatbot's fast answers.
- **PostgreSQL database** — students, questions, answers, universities, scholarships, admins and
  the AI knowledge base, all structured exactly as in `database/schema.sql`.

## 2. Prerequisites

- Node.js 18+
- A PostgreSQL database (local install, or a free one from [Render](https://render.com) / [Railway](https://railway.app) / [Neon](https://neon.tech))
- A Google OAuth Client ID & Secret ([console.cloud.google.com](https://console.cloud.google.com/apis/credentials))
- A free Gemini API key ([aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)) — optional but recommended for open-ended questions

## 3. Backend setup

```bash
cd backend
npm install
cp .env.example .env
# now edit .env and fill in: DATABASE_URL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GEMINI_API_KEY, JWT_SECRET
npm run db:migrate   # creates all tables + seeds sample universities/scholarships/admin account
npm run dev           # starts the API on http://localhost:5000
```

The migration prints the seeded admin login (from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env`,
defaults to `admin@ssc.pk` / `Admin@123` — **change this before going live**).

### Google OAuth setup (5 minutes)
1. Go to [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials).
2. Create an **OAuth Client ID** → type "Web application".
3. Authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
4. Copy the Client ID / Secret into `backend/.env`.

## 4. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm run dev             # starts the site on http://localhost:5173
```

Open `http://localhost:5173` — click **Continue with Google** in the top navbar to log in, then
you're taken straight to the dashboard with the working chatbot.

Admin panel: `http://localhost:5173/admin/login`

## 5. How the chatbot stays fast

Every question first checks the `ai_knowledge_base` table (instant, no external call). Only
questions that don't match anything there are sent to the **Gemini API**, so common questions like
*"Matric ke baad kya karun?"* answer in milliseconds, and everything else still gets a smart,
to-the-point AI answer. Admins can add/edit these fast-answers anytime from the Admin Panel →
**AI Knowledge Base** tab — no redeploy needed.

## 6. Deploying

- **Frontend:** Vercel or Netlify (`npm run build` → deploy the `dist/` folder).
- **Backend:** Render or Railway (`npm start`, set the same env vars as `.env.example`).
- **Database:** Render/Railway/Neon managed PostgreSQL — copy its connection string into `DATABASE_URL`.
- Update `CLIENT_URL` (backend) and `VITE_API_URL` (frontend) to your live domains, and add your
  production callback URL to the Google OAuth client.
- **Note on cross-domain cookies:** the student login uses an httpOnly cookie, which works out of
  the box when frontend & backend share a domain (or are both `localhost` in dev). If you deploy
  them on two different domains, either put both behind one domain (recommended, e.g. via a
  reverse proxy) or set `SameSite=None; Secure` on the cookie in `backend/src/routes/auth.js`. The
  Admin Panel already avoids this by using a Bearer token instead of a cookie.

## 7. Customizing

- Swap the 6 homepage photos in `frontend/src/components/ImageGallery.jsx` for your own.
- Add more universities/scholarships either via `database/schema.sql` seed data, or right from the
  Admin Panel once it's running.
- Colors, fonts and the 3D hero are in `frontend/tailwind.config.js` and
  `frontend/src/components/PathConstellation.jsx`.

---
Built to match the "Smart Student Counselling System" project blueprint (Chapters 1–4): Google
Login, fast AI chatbot, career/university/scholarship guidance, working home page, working
chatbot, and admin panel.
