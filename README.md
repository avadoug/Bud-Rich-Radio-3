# Bud Rich Radio Newspaper Site

A static website prototype built from Jaydee.txt. It is designed as one big cannabis newspaper with click-through pages and a page-turn animation.

## What is included

- `index.html` — full site layout
- `styles.css` — newspaper styling, responsive design, page-turn animation
- `script.js` — tab navigation, age gate, local episode archive demo, moderator clip-log demo
- `assets/studio-hero.png` — hero image
- `docs/storage-plan.md` — recommended storage/broadcast architecture
- `docs/schema.sql` — starter Postgres schema for episodes, media, guests, articles, clips, and moderator notes

## How to run

Open `index.html` in a browser. For a local web server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## How to deploy

Drag this folder into Vercel, Netlify, Cloudflare Pages, or any static host.

For real uploads and archives, wire the Archive Vault to:

- Vercel for hosting
- Neon or Supabase Postgres for database storage
- Cloudflare R2, Backblaze B2, or S3 for audio/video/transcript files
- YouTube/StreamYard/Twitch/Vimeo embed for live broadcasts

## Notes

The Archive Vault and Moderator Booth currently use browser localStorage. That is useful for a prototype, but not enough for production.
