#!/usr/bin/env node
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const bcrypt = require('bcryptjs');
const { store } = require('../utils/store');

async function main() {
  const username = process.env.ADMIN_USERNAME || process.argv[2] || 'admin';
  const password = process.env.ADMIN_PASSWORD || process.argv[3];

  if (!password || password.length < 8) {
    console.error('Provide a password of at least 8 characters via ADMIN_PASSWORD or as the second argument.');
    console.error('Example: ADMIN_PASSWORD="YourStrongPassword" npm run setup-admin');
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await store.writeAdmin({ username, passwordHash });
  console.log(`Admin credentials saved for username "${username}".`);
  console.log('The password is stored only as a bcrypt hash in backend/config/admin.json.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
