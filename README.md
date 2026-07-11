# Arish Travels — Website

## What's in this project
- `src/ArishTravels.jsx` — the landing page
- `api/chat.js` — secure backend function that powers "Ask Arish AI"
- Everything else — standard Vite + React + Tailwind setup

## How to deploy (GitHub → Vercel)

1. **Upload all these files/folders to your GitHub repo**, keeping the
   same folder structure (don't flatten `src/` or `api/`).

2. **Go to vercel.com → sign in with GitHub → "Add New Project"**
   Select your `arish-travels-website` repo. Vercel will detect it's a
   Vite project automatically. Click **Deploy**.

3. **Get an Anthropic API key** (needed for the AI chat to work live):
   - Go to https://console.anthropic.com
   - Create an API key

4. **Add the key to Vercel:**
   - In your Vercel project → Settings → Environment Variables
   - Add: `ANTHROPIC_API_KEY` = *your key*
   - Redeploy the project (Vercel → Deployments → ... → Redeploy)

5. Your site is now live at something like `arish-travels.vercel.app`,
   and the AI chat will work for real visitors.

## Before going live, update:
- Phone number and WhatsApp link in `src/ArishTravels.jsx`
  (search for `+920000000000`)
- Any copy, prices, or routes you want changed

## Running locally (optional, needs Node.js installed)
```
npm install
npm run dev
```
