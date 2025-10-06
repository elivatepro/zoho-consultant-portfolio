/*
  # Create projects table for portfolio management

  1. New Tables
    - `projects`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `image_url` (text)
      - `client` (text)
      - `category` (text, enum-like)
      - `technologies` (text array)
      - `results` (text)
      - `completed_date` (date)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `projects` table
    - Add policy for public read access (portfolio is public)
    - Add policy for authenticated admin access for write operations
*/

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  client text NOT NULL,
  category text NOT NULL CHECK (category IN ('CRM', 'Automation', 'Integration', 'Analytics', 'Custom Solution')),
  technologies text[] NOT NULL DEFAULT '{}',
  results text NOT NULL,
  completed_date date NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Allow public read access to projects (portfolio is public)
CREATE POLICY "Anyone can view projects"
  ON projects
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Allow authenticated users to insert/update/delete projects (admin access)
CREATE POLICY "Authenticated users can manage projects"
  ON projects
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create an index for better performance when filtering by category
CREATE INDEX IF NOT EXISTS projects_category_idx ON projects(category);

-- Create an index for ordering by completion date
CREATE INDEX IF NOT EXISTS projects_completed_date_idx ON projects(completed_date DESC);