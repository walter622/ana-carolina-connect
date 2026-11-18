CREATE TABLE public.contact_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 request_id uuid NOT NULL UNIQUE,
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
 whatsapp text NOT NULL CHECK (whatsapp ~ '^[0-9]{10,11}$'),
 email text NOT NULL CHECK (char_length(email) <= 255),
 subject text NOT NULL CHECK (char_length(subject) BETWEEN 1 AND 150),
 message text NOT NULL DEFAULT '' CHECK (char_length(message) <= 1500),
 consent boolean NOT NULL CHECK (consent = true),
 privacy_version text NOT NULL DEFAULT '2026-11-18',
 utm jsonb NOT NULL DEFAULT '{}'::jsonb
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC);