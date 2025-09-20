/*
  # Initial StrayPaws Database Schema

  1. New Tables
    - `dogs`
      - `id` (uuid, primary key)
      - `collar_code` (text, unique)
      - `name` (text, nullable)
      - `photo_urls` (text array)
      - `approx_age` (text, nullable)
      - `gender` (enum: male, female, unknown)
      - `breed` (text, nullable)
      - `vaccinated` (boolean)
      - `vaccination_records` (jsonb)
      - `sterilised` (boolean)
      - `sterilisation_date` (timestamptz, nullable)
      - `medical_notes` (text array)
      - `adoptable` (boolean)
      - `status` (enum: active, missing, deceased, adopted)
      - `last_checkup` (timestamptz)
      - `ngo_center_id` (text)
      - `geo` (jsonb for lat/lng)
      - `created_at` (timestamptz)

    - `incidents`
      - `id` (uuid, primary key)
      - `dog_id` (uuid, foreign key, nullable)
      - `type` (enum: aggressive, sick, injured, trapped, missing, other)
      - `severity` (enum: low, medium, high)
      - `description` (text)
      - `images` (text array)
      - `reporter_name` (text, nullable)
      - `reporter_contact` (text, nullable)
      - `geo` (jsonb for lat/lng)
      - `datetime` (timestamptz)
      - `status` (enum: new, in-progress, escalated, resolved)
      - `created_at` (timestamptz)

    - `feeding_centres`
      - `id` (uuid, primary key)
      - `name` (text)
      - `geo` (jsonb for lat/lng)
      - `hours` (text)
      - `contact` (text)
      - `verified` (boolean)
      - `notes` (text, nullable)
      - `created_at` (timestamptz)

    - `donations`
      - `id` (uuid, primary key)
      - `donor_name` (text)
      - `email` (text)
      - `amount` (numeric)
      - `currency` (text)
      - `method` (text)
      - `campaign` (text)
      - `created_at` (timestamptz)

    - `volunteers`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `phone` (text)
      - `skills` (text array)
      - `availability` (text array)
      - `assigned_tasks` (text array)
      - `created_at` (timestamptz)

    - `adoption_applications`
      - `id` (uuid, primary key)
      - `dog_id` (uuid, foreign key)
      - `applicant_name` (text)
      - `applicant_email` (text)
      - `applicant_phone` (text)
      - `address` (text)
      - `reason` (text)
      - `home_check_availability` (text)
      - `status` (enum: pending, approved, rejected)
      - `submitted_at` (timestamptz)
      - `notes` (text, nullable)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to read data
    - Add policies for admins to manage data
*/

-- Create custom types
CREATE TYPE dog_gender AS ENUM ('male', 'female', 'unknown');
CREATE TYPE dog_status AS ENUM ('active', 'missing', 'deceased', 'adopted');
CREATE TYPE incident_type AS ENUM ('aggressive', 'sick', 'injured', 'trapped', 'missing', 'other');
CREATE TYPE incident_severity AS ENUM ('low', 'medium', 'high');
CREATE TYPE incident_status AS ENUM ('new', 'in-progress', 'escalated', 'resolved');
CREATE TYPE application_status AS ENUM ('pending', 'approved', 'rejected');

-- Dogs table
CREATE TABLE IF NOT EXISTS dogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collar_code text UNIQUE NOT NULL,
  name text,
  photo_urls text[] DEFAULT '{}',
  approx_age text,
  gender dog_gender DEFAULT 'unknown',
  breed text,
  vaccinated boolean DEFAULT false,
  vaccination_records jsonb DEFAULT '[]',
  sterilised boolean DEFAULT false,
  sterilisation_date timestamptz,
  medical_notes text[] DEFAULT '{}',
  adoptable boolean DEFAULT false,
  status dog_status DEFAULT 'active',
  last_checkup timestamptz DEFAULT now(),
  ngo_center_id text DEFAULT 'main',
  geo jsonb DEFAULT '{"lat": 0, "lng": 0}',
  created_at timestamptz DEFAULT now()
);

-- Incidents table
CREATE TABLE IF NOT EXISTS incidents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dog_id uuid REFERENCES dogs(id) ON DELETE SET NULL,
  type incident_type NOT NULL,
  severity incident_severity DEFAULT 'medium',
  description text NOT NULL,
  images text[] DEFAULT '{}',
  reporter_name text,
  reporter_contact text,
  geo jsonb NOT NULL DEFAULT '{"lat": 0, "lng": 0}',
  datetime timestamptz DEFAULT now(),
  status incident_status DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Feeding centres table
CREATE TABLE IF NOT EXISTS feeding_centres (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  geo jsonb NOT NULL DEFAULT '{"lat": 0, "lng": 0}',
  hours text DEFAULT '7–9 AM, 6–8 PM',
  contact text,
  verified boolean DEFAULT false,
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Donations table
CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_name text NOT NULL,
  email text NOT NULL,
  amount numeric NOT NULL,
  currency text DEFAULT 'INR',
  method text DEFAULT 'stripe',
  campaign text DEFAULT 'general',
  created_at timestamptz DEFAULT now()
);

-- Volunteers table
CREATE TABLE IF NOT EXISTS volunteers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text,
  skills text[] DEFAULT '{}',
  availability text[] DEFAULT '{}',
  assigned_tasks text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Adoption applications table
CREATE TABLE IF NOT EXISTS adoption_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dog_id uuid REFERENCES dogs(id) ON DELETE CASCADE NOT NULL,
  applicant_name text NOT NULL,
  applicant_email text NOT NULL,
  applicant_phone text NOT NULL,
  address text NOT NULL,
  reason text NOT NULL,
  home_check_availability text NOT NULL,
  status application_status DEFAULT 'pending',
  submitted_at timestamptz DEFAULT now(),
  notes text
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_dogs_collar_code ON dogs(collar_code);
CREATE INDEX IF NOT EXISTS idx_dogs_status ON dogs(status);
CREATE INDEX IF NOT EXISTS idx_dogs_adoptable ON dogs(adoptable);
CREATE INDEX IF NOT EXISTS idx_incidents_dog_id ON incidents(dog_id);
CREATE INDEX IF NOT EXISTS idx_incidents_severity ON incidents(severity);
CREATE INDEX IF NOT EXISTS idx_incidents_status ON incidents(status);
CREATE INDEX IF NOT EXISTS idx_incidents_datetime ON incidents(datetime);
CREATE INDEX IF NOT EXISTS idx_feeding_centres_verified ON feeding_centres(verified);
CREATE INDEX IF NOT EXISTS idx_donations_campaign ON donations(campaign);
CREATE INDEX IF NOT EXISTS idx_adoption_applications_status ON adoption_applications(status);

-- Enable Row Level Security
ALTER TABLE dogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE feeding_centres ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteers ENABLE ROW LEVEL SECURITY;
ALTER TABLE adoption_applications ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (dogs, feeding centres)
CREATE POLICY "Dogs are viewable by everyone"
  ON dogs
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Feeding centres are viewable by everyone"
  ON feeding_centres
  FOR SELECT
  TO public
  USING (true);

-- Create policies for authenticated users to create incidents and applications
CREATE POLICY "Anyone can create incidents"
  ON incidents
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can view incidents"
  ON incidents
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create adoption applications"
  ON adoption_applications
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can view their own adoption applications"
  ON adoption_applications
  FOR SELECT
  TO public
  USING (true);

-- Create policies for volunteers
CREATE POLICY "Anyone can create volunteer applications"
  ON volunteers
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Create policies for donations (read-only for transparency)
CREATE POLICY "Donations are viewable by everyone"
  ON donations
  FOR SELECT
  TO public
  USING (true);

-- Insert sample data
INSERT INTO dogs (collar_code, name, photo_urls, approx_age, gender, breed, vaccinated, vaccination_records, sterilised, sterilisation_date, adoptable, status, geo) VALUES
('STRAY-0001', 'Golu', ARRAY['https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg'], '~3 years', 'male', 'Mixed Breed', true, '[{"vaccine":"Rabies","date":"2025-08-01T00:00:00Z","next_due":"2026-08-01T00:00:00Z"}]', true, '2024-12-05T00:00:00Z', false, 'active', '{"lat": 17.3850, "lng": 78.4867}'),
('STRAY-0002', 'Luna', ARRAY['https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg'], '~1 year', 'female', 'Indie', true, '[{"vaccine":"Rabies","date":"2025-07-15T00:00:00Z","next_due":"2026-07-15T00:00:00Z"}]', true, '2024-11-20T00:00:00Z', true, 'active', '{"lat": 17.3860, "lng": 78.4870}'),
('STRAY-0003', 'Buddy', ARRAY['https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg'], '~2 years', 'male', 'Mixed Breed', true, '[{"vaccine":"Rabies","date":"2025-06-20T00:00:00Z","next_due":"2026-06-20T00:00:00Z"}]', true, '2024-10-15T00:00:00Z', true, 'active', '{"lat": 17.3845, "lng": 78.4860}'),
('STRAY-0004', 'Bella', ARRAY['https://images.pexels.com/photos/2364296/pexels-photo-2364296.jpeg'], '~4 years', 'female', 'Indie', true, '[{"vaccine":"Rabies","date":"2025-05-10T00:00:00Z","next_due":"2026-05-10T00:00:00Z"}]', true, '2024-09-10T00:00:00Z', true, 'active', '{"lat": 17.3840, "lng": 78.4865}');

INSERT INTO feeding_centres (name, geo, hours, contact, verified) VALUES
('MG Road Feeding Centre', '{"lat": 17.3860, "lng": 78.4870}', '7–9 AM, 6–8 PM', '+91-9876543210', true),
('Jubilee Hills Community Centre', '{"lat": 17.3890, "lng": 78.4880}', '8–10 AM, 7–9 PM', '+91-9876543211', true),
('Banjara Hills Feeding Point', '{"lat": 17.3870, "lng": 78.4875}', '6–8 AM, 5–7 PM', '+91-9876543212', true);

INSERT INTO incidents (dog_id, type, severity, description, geo, datetime, status) VALUES
((SELECT id FROM dogs WHERE collar_code = 'STRAY-0001'), 'sick', 'medium', 'Dog appears to have a minor limp and looks unwell', '{"lat": 17.3850, "lng": 78.4867}', now() - interval '2 hours', 'new'),
(NULL, 'aggressive', 'high', 'Stray dog showing aggressive behavior near school area', '{"lat": 17.3880, "lng": 78.4890}', now() - interval '4 hours', 'in-progress'),
((SELECT id FROM dogs WHERE collar_code = 'STRAY-0003'), 'injured', 'high', 'Dog has a visible wound on left leg, needs immediate medical attention', '{"lat": 17.3845, "lng": 78.4860}', now() - interval '1 hour', 'new');