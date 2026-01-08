// Utility script to hash passwords
// Run with: npx tsx src/utils/hashPassword.ts

import bcrypt from 'bcryptjs';

const password = process.argv[2] || 'password123';

bcrypt.hash(password, 10).then((hash) => {
  console.log(`Password: ${password}`);
  console.log(`Hash: ${hash}`);
});

