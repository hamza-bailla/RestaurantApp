import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  // On utilise directement la variable d'environnement ici
  datasource: {
    url: process.env.DATABASE_URL!,
  },
});