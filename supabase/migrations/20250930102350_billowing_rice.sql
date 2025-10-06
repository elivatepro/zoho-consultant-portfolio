/*
  # Fix testimonials table RLS policy for anonymous inserts

  1. Security Changes
    - Add policy to allow anonymous users to insert testimonials
    - This enables the admin panel to work without authentication
    - Note: In production, consider implementing proper authentication

  2. Policy Details
    - Allows INSERT operations for anonymous (anon) role
    - Maintains existing SELECT policy for public access
*/

-- Add policy to allow anonymous users to insert testimonials
CREATE POLICY "Anonymous users can insert testimonials"
  ON testimonials
  FOR INSERT
  TO anon
  WITH CHECK (true);