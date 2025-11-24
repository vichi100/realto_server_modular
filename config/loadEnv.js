// config/loadEnv.js

const path = require("path");
const dotenv = require("dotenv");
const fs = require("fs");

// Step 1 — Load root .env
dotenv.config({ path: path.join(__dirname, "..", ".env") });

// Step 2 — Determine active environment
const selectedEnv = process.env.ENV || "local";

// Step 3 — Build correct filename
const envFileName = `.env.${selectedEnv}`; // <-- .env.local / .env.dev / .env.prod
const fullPath = path.join(__dirname, envFileName);

// Step 4 — Validate file exists
if (!fs.existsSync(fullPath)) {
  console.error(`❌ Environment file missing: ${fullPath}`);
  process.exit(1);
}

console.log(`🔧 Loading environment file: ${envFileName}`);

// Step 5 — Load environment file
dotenv.config({ path: fullPath });
