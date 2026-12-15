// Loads the values in .env
import "dotenv/config";
// Prisma's helpers for writing this config
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  // Where the table definitions are
  schema: "prisma/schema.prisma",
  // Direct connection, used by Prisma's commands
  datasource: {
    url: env("DIRECT_URL"),
  },
});