// The code Prisma generated from your schema
import { PrismaClient } from "../generated/prisma/client";
// Lets Prisma talk to Neon
import { PrismaNeon } from "@prisma/adapter-neon";

// Uses the pooled address from .env
const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL,
});

// "export" lets other files use this, a bit like your DbContext
export const prisma = new PrismaClient({ adapter });