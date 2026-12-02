-- Run ONCE on an existing database to enable the optional "Website" field on the guestbook:
--   npx wrangler d1 execute portfolio-guestbook --remote --file=migrations/0002_add_website.sql
-- (New databases created from schema.sql already have the column.)
ALTER TABLE guestbook ADD COLUMN website TEXT;
