-- =============================================================================
-- Vimal R — Personal Brand Platform & Simplified CMS
-- Clean Reset + Full Supabase PostgreSQL Schema, Grants, RLS, Storage & Seed
-- =============================================================================
-- Run this entire script in the Supabase SQL Editor.
-- It cleanly drops & recreates all 15 tables, grants permissions, configures
-- RLS + media storage for PIN-based Admin (4101), and inserts seed data.
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Clean drop of all 15 tables so re-runs start fresh without conflicts
DROP TABLE IF EXISTS
  public.activity_logs,
  public.admin_users,
  public.site_settings,
  public.contact_messages,
  public.social_links,
  public.research_posts,
  public.lab_statistics,
  public.projects,
  public.tools,
  public.skills,
  public.technical_sections,
  public.company_profile,
  public.education,
  public.founder_sections,
  public.profiles
CASCADE;

-- -----------------------------------------------------------------------------
-- Utility trigger function for automatic updated_at timestamps
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- =============================================================================
-- 1. profiles
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL DEFAULT 'Vimal R',
  headline TEXT NOT NULL DEFAULT 'Self-Learned Offensive Security Engineer | Founder & CEO — EV Cyber Academy Private Limited',
  role_primary TEXT NOT NULL DEFAULT 'Self-Learned Offensive Security Engineer',
  role_secondary TEXT NOT NULL DEFAULT 'Founder & CEO — EV Cyber Academy Private Limited',
  tagline TEXT NOT NULL DEFAULT 'From Education to Entrepreneurship. Self-learned. Practice-driven. Building through work.',
  short_bio TEXT NOT NULL DEFAULT '',
  full_bio TEXT NOT NULL DEFAULT '',
  photo_url TEXT,
  location TEXT,
  email_public TEXT,
  resume_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 2. founder_sections
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.founder_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  section_type TEXT NOT NULL DEFAULT 'overview' CHECK (section_type IN ('overview', 'journey', 'milestone', 'philosophy')),
  title TEXT NOT NULL,
  subtitle TEXT,
  content TEXT NOT NULL,
  step_label TEXT,
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 3. education
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution TEXT NOT NULL,
  degree TEXT NOT NULL,
  field_of_study TEXT,
  period TEXT,
  description TEXT,
  location TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 4. company_profile (NO public start date or registration date columns)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.company_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT 'EV Cyber Academy Private Limited',
  short_name TEXT NOT NULL DEFAULT 'EV Cyber Academy',
  positioning TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  vision TEXT NOT NULL DEFAULT '',
  mission TEXT NOT NULL DEFAULT '',
  initiatives JSONB NOT NULL DEFAULT '[]'::jsonb,
  website_url TEXT,
  logo_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 5. technical_sections
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.technical_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  subtitle TEXT,
  content TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 6. skills
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Offensive Security',
  proficiency TEXT NOT NULL DEFAULT 'Practical',
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 7. tools
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.tools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Security Testing',
  description TEXT,
  official_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 8. projects (no mandatory dates)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  short_summary TEXT NOT NULL,
  overview TEXT NOT NULL,
  development_details TEXT,
  category TEXT NOT NULL DEFAULT 'Application Security',
  status TEXT NOT NULL DEFAULT 'Completed',
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT,
  gallery_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
  repo_url TEXT,
  live_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 9. lab_statistics (single editable counter + short description, no lab CRUD)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.lab_statistics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_key TEXT NOT NULL UNIQUE DEFAULT 'offensive_labs',
  count_label TEXT NOT NULL DEFAULT '50+',
  title TEXT NOT NULL DEFAULT 'Offensive Security Labs Created',
  short_description TEXT NOT NULL DEFAULT '',
  details TEXT,
  focus_areas JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 10. research_posts (approved, publicly shareable security research only)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.research_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  metric_label TEXT,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Security Research',
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  reference_url TEXT,
  cover_image_url TEXT,
  is_approved BOOLEAN NOT NULL DEFAULT TRUE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 11. social_links (includes GitHub profile & repository links)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL,
  label TEXT NOT NULL,
  url TEXT NOT NULL,
  description TEXT,
  link_type TEXT NOT NULL DEFAULT 'social' CHECK (link_type IN ('social', 'github_profile', 'github_repo', 'other')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 12. contact_messages (public INSERT only; private SELECT for Super Admin)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 13. site_settings (SEO metadata, logo, navigation, footer, feature flags)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT NOT NULL UNIQUE DEFAULT 'global',
  site_title TEXT NOT NULL DEFAULT 'Vimal R',
  seo_title TEXT NOT NULL DEFAULT 'Vimal R — Self-Learned Offensive Security Engineer | Founder & CEO, EV Cyber Academy',
  seo_description TEXT NOT NULL DEFAULT 'From Education to Entrepreneurship. Self-learned. Practice-driven. Building through work.',
  seo_keywords TEXT DEFAULT 'Vimal R, Offensive Security Engineer, EV Cyber Academy, Application Security Testing, Operation EV Bank, Cattel Application',
  og_image_url TEXT,
  logo_url TEXT,
  logo_text TEXT NOT NULL DEFAULT 'Vimal R',
  footer_text TEXT NOT NULL DEFAULT '© Vimal R · Founder & CEO, EV Cyber Academy Private Limited',
  footer_note TEXT NOT NULL DEFAULT 'Self-learned. Practice-driven. Building through work.',
  show_blog_nav BOOLEAN NOT NULL DEFAULT FALSE,
  show_resume_nav BOOLEAN NOT NULL DEFAULT FALSE,
  navigation_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  active_template_id TEXT NOT NULL DEFAULT 'obsidian-crimson',
  template_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 14. admin_users (Super Admin allowlist bound to Supabase Auth users)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT 'Vimal R',
  role TEXT NOT NULL DEFAULT 'super_admin' CHECK (role IN ('super_admin')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- 15. activity_logs (audit log for admin CMS mutations)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  admin_email TEXT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- Automatic updated_at triggers
-- =============================================================================
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'profiles',
    'founder_sections',
    'education',
    'company_profile',
    'technical_sections',
    'skills',
    'tools',
    'projects',
    'lab_statistics',
    'research_posts',
    'social_links',
    'contact_messages',
    'site_settings',
    'admin_users',
    'activity_logs'
  ]
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%I_updated_at ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE TRIGGER trg_%I_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();',
      tbl, tbl
    );
  END LOOP;
END;
$$;

-- =============================================================================
-- Super Admin check helper (SECURITY DEFINER avoids recursive RLS lookup)
-- =============================================================================
CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
      AND role = 'super_admin'
      AND is_active = TRUE
  );
$$;

-- =============================================================================
-- Table & Schema Grants (fixes "permission denied for table ..." errors)
-- =============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;

-- =============================================================================
-- Enable Row Level Security (RLS) on ALL 15 tables
-- =============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.founder_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technical_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lab_statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- RLS Policies: Full CMS access for PIN Admin + Public read/contact
-- -----------------------------------------------------------------------------
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'profiles',
    'founder_sections',
    'education',
    'company_profile',
    'technical_sections',
    'skills',
    'tools',
    'projects',
    'lab_statistics',
    'research_posts',
    'social_links',
    'contact_messages',
    'site_settings',
    'admin_users',
    'activity_logs'
  ]
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Pin admin full access %1$I" ON public.%1$I;', tbl);
    EXECUTE format(
      'CREATE POLICY "Pin admin full access %1$I" ON public.%1$I FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);',
      tbl
    );
  END LOOP;
END;
$$;

-- =============================================================================
-- Supabase Storage bucket: "media" (founder photos, project images, logo)
-- =============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', TRUE)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public and Pin admin media access" ON storage.objects;
CREATE POLICY "Public and Pin admin media access"
  ON storage.objects
  FOR ALL
  TO anon, authenticated
  USING (bucket_id = 'media')
  WITH CHECK (bucket_id = 'media');

-- =============================================================================
-- SEED DATA (Clean, strictly aligned with Vimal R's actual brand & exclusions)
-- =============================================================================

-- 1. profiles
INSERT INTO public.profiles (
  full_name, headline, role_primary, role_secondary, tagline, short_bio, full_bio, location, email_public
)
SELECT
  'Vimal R',
  'Self-Learned Offensive Security Engineer | Founder & CEO — EV Cyber Academy Private Limited',
  'Self-Learned Offensive Security Engineer',
  'Founder & CEO — EV Cyber Academy Private Limited',
  'From Education to Entrepreneurship. Self-learned. Practice-driven. Building through work.',
  'I am Vimal R — a self-learned offensive security engineer and the Founder & CEO of EV Cyber Academy Private Limited. I focus on practical application security, building realistic hands-on environments, and turning self-driven technical depth toward impactful cybersecurity education.',
  'My path did not follow a conventional blueprint. Through independent exploration, hands-on experimentation, and building real applications and training environments from scratch, I progressed from self-directed education to founding EV Cyber Academy Private Limited. My technical work centers on offensive security concepts, web and application security testing, and creating practical labs that prioritize doing over memorizing.',
  'India',
  ''
WHERE NOT EXISTS (SELECT 1 FROM public.profiles);

-- 2. founder_sections
INSERT INTO public.founder_sections (slug, section_type, title, subtitle, content, step_label, sort_order)
VALUES
  (
    'about-overview',
    'overview',
    'Practice-Driven Builder & Founder',
    'Bridging self-learned technical execution with entrepreneurship',
    'I believe real understanding in cybersecurity is forged by building, breaking, analyzing, and rebuilding. Whether developing an application like Cattel Application, engineering a banking-style training environment like Operation EV Bank, or authoring 50+ offensive security labs, my focus has remained consistent: tangible execution over theory alone.',
    '01',
    1
  ),
  (
    'journey-education',
    'journey',
    'Self-Directed Education',
    'Learning fundamentals directly through practice',
    'I started by exploring networking fundamentals, web technologies, and offensive security concepts independently. Instead of collecting passive courses, I built my own testing scenarios, dissected request-response flows, studied vulnerabilities hands-on, and documented how real-world systems behave.',
    'Phase 1',
    2
  ),
  (
    'journey-building',
    'journey',
    'Building Through Work',
    'From first application to security training environments',
    'Applying technical curiosity to real software led to Cattel Application — my first application development project. From there, I combined development and offensive security by creating Operation EV Bank, a practical banking-style cybersecurity training and application security testing environment, alongside 50+ offensive security labs.',
    'Phase 2',
    3
  ),
  (
    'journey-entrepreneurship',
    'journey',
    'From Education to Entrepreneurship',
    'Founding EV Cyber Academy Private Limited',
    'Seeing the gap between conventional classroom theory and hands-on readiness inspired the founding of EV Cyber Academy Private Limited. Today, as Founder & CEO, I work on building an ecosystem centered on practical exposure, realistic environments, and meaningful value-added cybersecurity learning.',
    'Phase 3',
    4
  )
ON CONFLICT (slug) DO NOTHING;

-- 3. education
INSERT INTO public.education (institution, degree, field_of_study, period, description, location, sort_order)
SELECT
  'Independent Self-Learning & Formal Education',
  'Self-Learned Offensive Security & Application Development',
  'Computer Science & Offensive Security',
  '',
  'Built core technical depth through self-directed study, lab engineering, software development, and practical application security testing. Edit this entry from the Admin CMS to add specific academic institution details.',
  'India',
  1
WHERE NOT EXISTS (SELECT 1 FROM public.education);

-- 4. company_profile (NO start/registration date)
INSERT INTO public.company_profile (name, short_name, positioning, summary, vision, mission, initiatives)
SELECT
  'EV Cyber Academy Private Limited',
  'EV Cyber Academy',
  'Practical Cybersecurity Education Ecosystem',
  'EV Cyber Academy Private Limited is founded to close the gap between textbook security concepts and real-world offensive security capability. We focus on hands-on environments, structured practice, and engineering-first exposure.',
  'To build a cybersecurity education ecosystem that goes beyond conventional learning by delivering practical exposure, hands-on environments and meaningful value-added experiences.',
  'Empower learners to develop genuine technical confidence through realistic practice environments, project-driven execution, and modern offensive security thinking.',
  '[
    {"title": "Hands-On Lab Environments", "description": "Practical, scenario-based offensive security labs designed for real skill building rather than passive memorization."},
    {"title": "Application Security Testing Sandboxes", "description": "Realistic environments like Operation EV Bank built to teach web and application security testing safely."},
    {"title": "Practical Exposure Programs", "description": "Value-added learning experiences that bridge the gap between foundational theory and applied engineering."}
  ]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM public.company_profile);

-- 5. technical_sections
INSERT INTO public.technical_sections (slug, title, subtitle, content, sort_order)
VALUES
  (
    'technical-overview',
    'Offensive Security Engineering',
    'Minimal. Practical. Built from first principles.',
    'My technical focus lies in offensive security concepts, web and application security testing, and vulnerability analysis. I prefer working directly with protocols, HTTP traffic, network behavior, and custom-built testing environments to understand how systems fail and how they behave under adversarial pressure.',
    1
  )
ON CONFLICT (slug) DO NOTHING;

-- 6. skills
INSERT INTO public.skills (name, category, proficiency, description, sort_order)
SELECT v.name, v.category, v.proficiency, v.description, v.sort_order
FROM (VALUES
  ('ARP Concepts', 'Network Security', 'Core', 'Understanding Address Resolution Protocol mechanics, ARP caches, broadcast resolution, and LAN communication behavior.', 1),
  ('ARP Spoofing', 'Network Security', 'Practical', 'Controlled lab-based analysis of ARP poisoning, traffic interception paths, and man-in-the-middle dynamics.', 2),
  ('Application Security Testing', 'Offensive Security', 'Core', 'Hands-on testing of web applications, authentication flows, business logic, and API endpoints.', 3),
  ('Web Security', 'Offensive Security', 'Core', 'Analyzing HTTP requests/responses, sessions, input handling, and client-server trust boundaries.', 4),
  ('Vulnerability Analysis', 'Offensive Security', 'Practical', 'Identifying, validating, reproducing, and documenting security weaknesses in controlled environments.', 5)
) AS v(name, category, proficiency, description, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.skills);

-- 7. tools
INSERT INTO public.tools (name, category, description, official_url, sort_order)
SELECT v.name, v.category, v.description, v.official_url, v.sort_order
FROM (VALUES
  ('Burp Suite', 'Web Application Testing', 'HTTP interception proxy, request manipulation, and web application security testing workflow.', 'https://portswigger.net/burp', 1),
  ('Nmap', 'Network Discovery', 'Host discovery, port scanning, and service/version enumeration in authorized environments.', 'https://nmap.org', 2),
  ('Wireshark', 'Packet Analysis', 'Deep packet inspection and protocol-level analysis including ARP, TCP, DNS, and HTTP traffic.', 'https://www.wireshark.org', 3),
  ('Netcat', 'Networking Utility', 'Raw TCP/UDP connectivity, listener testing, and lightweight network debugging.', 'https://nmap.org/ncat/', 4),
  ('cURL', 'HTTP Client', 'Command-line request crafting, header inspection, and API behavior verification.', 'https://curl.se', 5),
  ('Metasploit', 'Exploitation Framework', 'Controlled vulnerability validation and security assessment workflow in lab environments.', 'https://www.metasploit.com', 6),
  ('Kali Linux', 'Security Environment', 'Primary Linux environment configured for offensive security labs and testing exercises.', 'https://www.kali.org', 7)
) AS v(name, category, description, official_url, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.tools);

-- 8. projects (Cattel Application & Operation EV Bank — no mandatory dates)
INSERT INTO public.projects (
  slug, title, short_summary, overview, development_details, category, status, technologies, highlights, is_featured, sort_order
)
VALUES
  (
    'cattel-application',
    'Cattel Application',
    'First application development project — marking the transition from learning concepts to building complete software.',
    'Cattel Application is my first end-to-end application development project. It represents an important milestone in my journey of building through work—taking an idea from concept to a functioning application.',
    'Focused on practical application structure, user workflows, and learning full-lifecycle software engineering by hands-on execution. Screenshots and technical details can be expanded directly from the Admin CMS.',
    'Application Development',
    'Completed',
    '["Application Architecture", "Frontend Development", "Backend Logic", "Database Integration"]'::jsonb,
    '["First complete application development project", "Built through self-directed hands-on execution", "Foundation for subsequent security-focused engineering builds"]'::jsonb,
    TRUE,
    1
  ),
  (
    'operation-ev-bank',
    'Operation EV Bank',
    'Practical banking-style cybersecurity training and application security testing environment.',
    'Operation EV Bank is a realistic, banking-style cybersecurity training environment built for hands-on application security testing. Designed to mirror real-world financial web workflows, it enables learners to practice identifying, analyzing, and understanding vulnerabilities safely inside a controlled sandbox.',
    'Engineered around realistic multi-flow banking interactions to move beyond isolated, synthetic puzzles. Serves as a practical platform for testing web security fundamentals, request manipulation, and vulnerability analysis workflows.',
    'Offensive Security Environment',
    'Active',
    '["Web Application Security", "Testing Sandbox", "HTTP Flow Analysis", "Lab Environment"]'::jsonb,
    '["Banking-style practical cybersecurity training platform", "Built specifically for safe application security testing", "Aligns with EV Cyber Academy hands-on learning vision"]'::jsonb,
    TRUE,
    2
  )
ON CONFLICT (slug) DO NOTHING;

-- 9. lab_statistics (single editable stat + short description)
INSERT INTO public.lab_statistics (
  metric_key, count_label, title, short_description, details, focus_areas
)
VALUES (
  'offensive_labs',
  '50+',
  'Offensive Security Labs Created',
  'Hands-on offensive security labs built for practical exposure across networking concepts, web security, and application security testing.',
  'Rather than listing isolated lab cards, this counter tracks the cumulative body of practical offensive security labs designed and built to support real-world learning by doing.',
  '["Web & Application Security", "Network & ARP Concepts", "Traffic & Protocol Analysis", "Vulnerability Analysis"]'::jsonb
)
ON CONFLICT (metric_key) DO NOTHING;

-- 10. site_settings
INSERT INTO public.site_settings (
  setting_key, site_title, seo_title, seo_description, logo_text, footer_text, footer_note, show_blog_nav, show_resume_nav, active_template_id, template_config
)
VALUES (
  'global',
  'Vimal R',
  'Vimal R — Self-Learned Offensive Security Engineer | Founder & CEO, EV Cyber Academy',
  'From Education to Entrepreneurship. Self-learned. Practice-driven. Building through work.',
  'Vimal R',
  '© Vimal R · Founder & CEO, EV Cyber Academy Private Limited',
  'Self-learned. Practice-driven. Building through work.',
  FALSE,
  FALSE,
  'obsidian-crimson',
  '{}'::jsonb
)
ON CONFLICT (setting_key) DO NOTHING;

-- 11. research_posts (high-level security research highlight; no raw data or images)
INSERT INTO public.research_posts (
  slug, metric_label, title, summary, content, category, tags, is_approved, is_published
)
VALUES (
  'college-students-images-exposure-finding',
  '800+',
  'College Students'' Images Breach / Exposure Finding',
  'Documented a security vulnerability involving the exposure/breach of 800+ college student images during independent security research.',
  'This public entry records only the high-level impact metric and summary of the finding. No leaked student images, personal student data, portal credentials, or downloadable datasets are stored or shared on this platform.',
  'Security Research',
  '["Independent Research", "Exposure Finding", "Data Security"]'::jsonb,
  TRUE,
  TRUE
)
ON CONFLICT (slug) DO NOTHING;

-- Refresh PostgREST schema cache so API immediately sees all tables
NOTIFY pgrst, 'reload schema';
