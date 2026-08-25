import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // VS Code false positive: this file isn't covered by tsconfig.json's `include`,
    // and TS 7.0 ships no tsserver.js yet, so the editor can't fully resolve it.
    // Verified correct via `tsc -p tsconfig.config.json` and `prisma db pull`.
    // biome-ignore lint/suspicious/noTsIgnore: see explanation above
    // @ts-ignore
    url: process.env.DATABASE_URL,
  },
});
