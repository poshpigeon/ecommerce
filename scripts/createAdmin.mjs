import { createClient } from '@sanity/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

async function main() {
  const email = process.env.ADMIN_EMAIL || process.argv[2];
  const password = process.env.ADMIN_PASSWORD || process.argv[3];
  const name = process.env.ADMIN_NAME || process.argv[4] || 'Admin User';

  if (!email || !password) {
    console.error('ERROR: ADMIN_EMAIL and ADMIN_PASSWORD must be provided via environment variables or CLI arguments.');
    console.error('Usage: ADMIN_EMAIL=user@domain.com ADMIN_PASSWORD=secure_pass node scripts/createAdmin.mjs');
    process.exit(1);
  }

  if (password.length < 10) {
    console.error('ERROR: Password must be at least 10 characters long.');
    process.exit(1);
  }

  console.log(`Creating/updating admin user: ${email}...`);

  const hashedPassword = await bcrypt.hash(password, 12);

  const doc = {
    _type: 'adminUser',
    _id: 'admin-primary',
    name,
    email: email.trim().toLowerCase(),
    password: hashedPassword,
  };

  try {
    await client.createOrReplace(doc);
    console.log('✓ Admin user successfully provisioned with bcrypt salt rounds = 12.');
  } catch (error) {
    console.error('Failed to create admin user:', error.message);
  }
}

main();
