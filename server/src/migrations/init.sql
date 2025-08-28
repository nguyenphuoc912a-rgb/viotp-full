CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  balance NUMERIC DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS numbers (
  id SERIAL PRIMARY KEY,
  country TEXT NOT NULL,
  prefix TEXT NOT NULL,
  code TEXT,
  type TEXT,
  price NUMERIC DEFAULT 0,
  available BOOLEAN DEFAULT true
);
CREATE TABLE IF NOT EXISTS rentals (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  number_id INTEGER REFERENCES numbers(id) ON DELETE SET NULL,
  start_at TIMESTAMP,
  expires_at TIMESTAMP
);
CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  number TEXT,
  from_number TEXT,
  message TEXT,
  timestamp TIMESTAMP
);
CREATE TABLE IF NOT EXISTS transactions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  amount NUMERIC,
  type TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
