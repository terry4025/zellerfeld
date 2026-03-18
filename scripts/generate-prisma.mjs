import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

try {
  console.log('Running prisma generate...');
  execSync('node ./node_modules/prisma/build/index.js generate', { stdio: 'inherit' });

  const prismaClientPath = path.join(process.cwd(), 'node_modules', '.prisma', 'client', 'default.js');

  if (fs.existsSync(prismaClientPath)) {
    let content = fs.readFileSync(prismaClientPath, 'utf8');
    if (content.includes("require('#main-entry-point')")) {
      console.log('Patching Prisma client for subpath import issue...');
      content = content.replace("require('#main-entry-point')", "require('./index.js')");
      fs.writeFileSync(prismaClientPath, content);
      console.log('Prisma client patched successfully.');
    } else {
      console.log('Prisma client already patched or different version.');
    }
  } else {
    console.log('Prisma client not found at:', prismaClientPath);
  }
} catch (error) {
  console.error('Error during Prisma generation or patching:', error);
  process.exit(1);
}
