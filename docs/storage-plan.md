# Bud Rich Radio Storage + Broadcast Plan

## Goal

Give Bud Rich Radio one site that can broadcast shows, preserve show data, publish education, and feel like a living cannabis newspaper.

## Recommended stack

### Frontend
- Vercel or Cloudflare Pages
- Static HTML/CSS/JS now
- Upgrade path: Next.js when admin login and CMS are needed

### Live broadcast
- StreamYard for live production
- YouTube Live or Vimeo for public embeds
- Twitch optional for live audience discovery
- Keep the website as the central “front page” that embeds the active show

### Media storage
- Cloudflare R2, Backblaze B2, or AWS S3
- Store original video, edited video, audio-only MP3, thumbnails, caption files, transcripts, and clip exports

### Database
- Neon Postgres or Supabase Postgres
- Store episode metadata, guests, topics, tags, links, media file keys, transcript text, sponsor reads, clip timestamps, and moderator notes

### Education CMS
- Simple start: markdown files in `/articles`
- Upgrade: Sanity, Payload CMS, Strapi, Directus, or Supabase dashboard

## Suggested content types

1. Episodes
2. Guests
3. Clips
4. Articles
5. Downloadable guides
6. Moderator notes
7. Sponsor spots
8. Show run sheets
9. Terms/glossary entries
10. Community announcements

## Production warning

LocalStorage is not real storage. It is only a demo. For production, add authentication and database writes through serverless API routes.
