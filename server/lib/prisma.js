import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

// prisma.ts
import { PrismaClient } from "../node_modules/@prisma/xxx-client/index.js";
import dotenv from "dotenv";

dotenv.config();

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 5,
  allowPublicKeyRetrieval: true,
});
const prisma = new PrismaClient({ adapter });

export { prisma };
