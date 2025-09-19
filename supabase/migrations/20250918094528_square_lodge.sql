/*
  # Fix donations table RLS policy

  1. Security
    - Add policy to allow anyone to create donations
    - This enables the donation form to work properly
*/

-- Create policy for donations (allow inserts)
CREATE POLICY "Anyone can create donations"
  ON donations
  FOR INSERT
  TO public
  WITH CHECK (true);