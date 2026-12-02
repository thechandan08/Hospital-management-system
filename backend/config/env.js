require('dotenv').config({ quiet: true });

// JWT_SECRET is the name used now. JWT_ACCESS_SECRET (older .env files) still works.
const jwtSecret = process.env.JWT_SECRET || process.env.JWT_ACCESS_SECRET;

const missing = [];
if (!process.env.MONGO_URI) missing.push('MONGO_URI');
if (!jwtSecret) missing.push('JWT_SECRET');
if (missing.length) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`);
  console.error('Copy .env.example to .env and fill in the values.');
  process.exit(1);
}

const isProd = process.env.NODE_ENV === 'production';
if (isProd && jwtSecret.length < 32) {
  console.error('JWT_SECRET must be at least 32 characters in production.');
  process.exit(1);
}

module.exports = {
  isProd,
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  jwtSecret,
  jwtExpires: process.env.JWT_EXPIRES_IN || '1d',
};
