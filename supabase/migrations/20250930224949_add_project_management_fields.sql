/*
  # Enhance Projects Table for Management

  1. Changes to `projects` Table
    - Add `status` column (enum: draft, active, archived) with default 'active'
    - Add `featured` column (boolean) to highlight important projects with default false
    - Add `project_url` column (text, nullable) for live project links
    - Add `duration` column (text, nullable) to store project duration/timeline
    - Add `challenge` column (text, nullable) to describe project challenges
    - Add `solution` column (text, nullable) to describe solutions implemented
    - Add `order_index` column (integer) for custom ordering with default 0
    - Add `updated_at` column (timestamptz) to track last modification
    - Make existing columns more flexible (nullable where appropriate)

  2. Security
    - Add policies for authenticated users to manage projects (insert, update, delete)
    - Public users can only read active projects
*/

-- Add new columns to projects table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'status'
  ) THEN
    ALTER TABLE projects ADD COLUMN status text DEFAULT 'active' NOT NULL;
    ALTER TABLE projects ADD CONSTRAINT projects_status_check 
      CHECK (status IN ('draft', 'active', 'archived'));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'featured'
  ) THEN
    ALTER TABLE projects ADD COLUMN featured boolean DEFAULT false NOT NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'project_url'
  ) THEN
    ALTER TABLE projects ADD COLUMN project_url text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'duration'
  ) THEN
    ALTER TABLE projects ADD COLUMN duration text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'challenge'
  ) THEN
    ALTER TABLE projects ADD COLUMN challenge text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'solution'
  ) THEN
    ALTER TABLE projects ADD COLUMN solution text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'order_index'
  ) THEN
    ALTER TABLE projects ADD COLUMN order_index integer DEFAULT 0 NOT NULL;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'updated_at'
  ) THEN
    ALTER TABLE projects ADD COLUMN updated_at timestamptz DEFAULT now();
  END IF;
END $$;

-- Make some existing columns nullable for better flexibility
ALTER TABLE projects ALTER COLUMN completed_date DROP NOT NULL;
ALTER TABLE projects ALTER COLUMN results DROP NOT NULL;

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at on row updates
DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public users can view active projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can insert projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can update projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can delete projects" ON projects;

-- Create new RLS policies for projects
CREATE POLICY "Public users can view active projects"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (status = 'active');

CREATE POLICY "Authenticated users can insert projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete projects"
  ON projects FOR DELETE
  TO authenticated
  USING (true);