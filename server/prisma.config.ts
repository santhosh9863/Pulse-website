import dotenv from 'dotenv';
import path from 'path';
import { defineConfig } from '@prisma/config';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: process.env.DATABASE_URL ?? 'mysql://root:password@localhost:3306/pulse_db',
  },
});
