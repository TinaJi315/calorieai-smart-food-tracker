-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  age INTEGER NOT NULL,
  avatar_url TEXT,
  is_private BOOLEAN DEFAULT false,
  daily_goal INTEGER DEFAULT 2000,
  protein_goal INTEGER DEFAULT 120,
  carbs_goal INTEGER DEFAULT 250,
  fat_goal INTEGER DEFAULT 70,
  dietary_preference TEXT DEFAULT 'None',
  activity_level TEXT DEFAULT 'Moderate',
  notifications_enabled BOOLEAN DEFAULT true,
  reminder_time TEXT DEFAULT '08:00'
);

-- Create meals table
CREATE TABLE IF NOT EXISTS meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  time TEXT NOT NULL,
  calories INTEGER NOT NULL,
  image_url TEXT,
  protein INTEGER NOT NULL,
  carbs INTEGER NOT NULL,
  fat INTEGER NOT NULL
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;

-- Create policies for users table
-- For demo purposes, allow all operations
-- In production, you'd restrict based on auth.uid()
CREATE POLICY "Allow all operations on users" ON users
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Create policies for meals table
CREATE POLICY "Allow all operations on meals" ON meals
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS meals_user_id_idx ON meals(user_id);
CREATE INDEX IF NOT EXISTS meals_created_at_idx ON meals(created_at DESC);
