# co.lok.kan backend setup

Netlify hosts the site. Supabase holds the data. Netlify needs three keys to talk to Supabase.

## 1. Supabase

1. Open https://supabase.com/dashboard.
2. Create a project, or open the existing co.lok.kan project.
3. Open **SQL Editor**.
4. Copy the whole of `db/schema.sql` from this repo, paste it, and click **Run**.
5. Open **Project Settings → API**.
6. Copy **Project URL** and **service_role** key. Keep the service_role key private.
7. Optional: **Storage → New bucket**, name it `report-screenshots`, keep it private.

## 2. Netlify

1. Open https://app.netlify.com/projects/colokkan.
2. Go to **Site configuration → Environment variables**.
3. Add these for **All deploy contexts** (or at least Production):

```
SUPABASE_URL=https://YOUR-PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR-SERVICE-ROLE-KEY
ADMIN_REVIEW_TOKEN=MAKE-A-LONG-RANDOM-STRING
SUPABASE_SCREENSHOT_BUCKET=report-screenshots
```

Optional map:

```
GOOGLE_MAPS_BROWSER_KEY=YOUR-BROWSER-KEY
GOOGLE_MAPS_MAP_ID=YOUR-MAP-ID
```

4. Click **Save**.
5. Go to **Deploys → Trigger deploy → Deploy site**.

## 3. Test

Open this in a browser:

```
https://colokkan.netlify.app/.netlify/functions/get-cafes
```

The correct result starts with:

```json
{"cafes":[...],"source":"supabase"}
```

If it says `"source":"seed-fallback"`, the keys are still missing or wrong. The warning field names the missing key.

## Rules

- Never put `SUPABASE_SERVICE_ROLE_KEY` in `index.html`, `src/app.js`, or any browser code.
- Never commit `.env`.
- The admin token is only for the review queue. Use a long random string.
- After the backend is live, remove the "Data demo" badge from `index.html`.
