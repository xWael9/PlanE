import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';

export async function seedDatabase(dataSource: DataSource) {
  const queryRunner = dataSource.createQueryRunner();

  // Create admin user
  const hashedPassword = await bcrypt.hash('Admin123!', 10);
  await queryRunner.query(`
    INSERT INTO "users" ("email", "passwordHash", "firstName", "lastName", "role", "emailVerified")
    VALUES ('admin@plane.com', '${hashedPassword}', 'Admin', 'User', 'admin', true)
    ON CONFLICT ("email") DO NOTHING
  `);

  // Seed popular destinations
  const destinations = [
    { code: 'PAR', name: 'Paris', country: 'France', safetyScore: 85 },
    { code: 'NYC', name: 'New York', country: 'USA', safetyScore: 80 },
    { code: 'TYO', name: 'Tokyo', country: 'Japan', safetyScore: 95 },
    { code: 'LON', name: 'London', country: 'UK', safetyScore: 82 },
    { code: 'DXB', name: 'Dubai', country: 'UAE', safetyScore: 90 },
    { code: 'SYD', name: 'Sydney', country: 'Australia', safetyScore: 88 },
    { code: 'ROM', name: 'Rome', country: 'Italy', safetyScore: 78 },
    { code: 'BCN', name: 'Barcelona', country: 'Spain', safetyScore: 75 },
    { code: 'BKK', name: 'Bangkok', country: 'Thailand', safetyScore: 72 },
    { code: 'SIN', name: 'Singapore', country: 'Singapore', safetyScore: 97 },
  ];

  for (const dest of destinations) {
    await queryRunner.query(`
      INSERT INTO "destinations" ("code", "name", "country", "safetyScore")
      VALUES ('${dest.code}', '${dest.name}', '${dest.country}', ${dest.safetyScore})
      ON CONFLICT ("code") DO NOTHING
    `);
  }

  console.log('Database seeded successfully!');
}
