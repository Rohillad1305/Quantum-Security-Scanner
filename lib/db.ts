import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

if (!process.env.DATABASE_URL) {
  // Provide clear instructions if DATABASE_URL is missing
  console.warn(
    "[QUANTUM SCANNER WARNING]: DATABASE_URL environment variable is missing. Please configure PostgreSQL in .env or run docker-compose up."
  );
}

export const prisma =
  globalThis.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = prisma;
}

export default prisma;
