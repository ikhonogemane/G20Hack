const { execSync } = require('child_process');

try {
  console.log('Running database seed...');
  execSync('npx tsx server/seed.ts', { stdio: 'inherit' });
  console.log('Seeding completed successfully!');
} catch (error) {
  console.error('Seeding failed:', error.message);
  process.exit(1);
}