/*
# Create contact_messages table

1. Plain-English summary
- Creates a single table that stores messages submitted through the portfolio's
  contact form, so the form is functional without any third-party form service.
- Visitors submit a message; nobody can read, edit, or delete messages through
  the public site. Only the site owner reads them later (e.g. via the Supabase
  dashboard).

2. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — sender's name
  - `email` (text, not null) — sender's email for replies
  - `subject` (text, not null) — message subject
  - `message` (text, not null) — message body
  - `created_at` (timestamp, defaults to now)

3. Security
- Row Level Security enabled on `contact_messages`.
- SELECT/UPDATE/DELETE: no policies at all — the public roles can never read or
  change messages, even if they try.
- INSERT: one policy allowing anyone (`anon` + `authenticated`) to insert a
  message, because the contact form is public.
- Grants limited to INSERT on the four form columns only, so a malicious client
  cannot tamper with timestamps or ids.

4. Notes
- Single-tenant portfolio: no sign-in, no user accounts, no user_id column.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;
CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 120
  AND char_length(email) BETWEEN 3 AND 254
  AND char_length(subject) BETWEEN 1 AND 200
  AND char_length(message) BETWEEN 1 AND 5000
);

GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;
