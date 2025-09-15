// prisma/seed.ts

import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');
  
  // Hash the default password
  const password = await hash('password', 10);

  // Create Tenant: Acme and its users
  const acme = await prisma.tenant.create({
    data: {
      name: 'Acme',
      slug: 'acme',
      users: {
        create: [
          {
            email: 'admin@acme.test',
            password: password,
            role: 'ADMIN',
          },
          {
            email: 'user@acme.test',
            password: password,
            role: 'MEMBER',
          },
        ],
      },
    },
  });

  // Create Tenant: Globex and its users
  const globex = await prisma.tenant.create({
    data: {
      name: 'Globex',
      slug: 'globex',
      users: {
        create: [
          {
            email: 'admin@globex.test',
            password: password,
            role: 'ADMIN',
          },
          {
            email: 'user@globex.test',
            password: password,
            role: 'MEMBER',
          },
        ],
      },
    },
  });

  console.log('Seeding finished.');
  console.log({ acme, globex });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });