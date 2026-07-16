/*
# Create project_inquiries table (single-tenant, no auth)

1. New Tables
- `project_inquiries`
  - `id` (uuid, primary key)
  - `project_type` (text, not null) — Website, Portfolio, Business, E-Commerce, Dashboard, AI, Custom
  - `budget` (text, not null) — budget range selection
  - `timeline` (text, not null) — Urgent, 1 Week, 2 Weeks, 1 Month, Flexible
  - `description` (text, not null) — project description
  - `name` (text, not null) — contact name
  - `email` (text, not null) — contact email
  - `phone` (text) — phone number
  - `whatsapp` (text) — whatsapp number
  - `company` (text) — company name
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `project_inquiries`.
- Allow anon + authenticated INSERT only (public submission form, no read access from client).
- No SELECT/UPDATE/DELETE policies — submissions are write-only from the frontend.
*/

CREATE TABLE IF NOT EXISTS project_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_type text NOT NULL,
  budget text NOT NULL,
  timeline text NOT NULL,
  description text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  whatsapp text,
  company text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE project_inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_inquiries" ON project_inquiries;
CREATE POLICY "anon_insert_inquiries" ON project_inquiries
  FOR INSERT TO anon, authenticated WITH CHECK (true);
