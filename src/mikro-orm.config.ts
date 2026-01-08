import {
  defineConfig,
  GeneratedCacheAdapter,
  Options,
  PostgreSqlDriver,
} from "@mikro-orm/postgresql";
import { SeedManager } from "@mikro-orm/seeder";
import { Migrator } from "@mikro-orm/migrations";
import { existsSync, readFileSync } from "node:fs";

const options = {} as Options;

if (
  process.env.NODE_ENV === "production" &&
  existsSync("./temp/metadata.json")
) {
  options.metadataCache = {
    enabled: true,
    adapter: GeneratedCacheAdapter,
    // temp/metadata.json can be generated via `npx mikro-orm-esm cache:generate --combine`
    options: {
      data: JSON.parse(
        readFileSync("./temp/metadata.json", { encoding: "utf8" })
      ),
    },
  };
} else {
  options.metadataProvider = (
    await import("@mikro-orm/reflection")
  ).TsMorphMetadataProvider;
}

export default defineConfig({
  ...options,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? "5432"),
  driver: PostgreSqlDriver,
  entities: ["dist/**/*.entity.js"],
  entitiesTs: ["src/**/*.entity.ts"],
  debug: true,
  dbName: "blog",
  dynamicImportProvider: (id) => import(id),
  extensions: [SeedManager, Migrator],
});
