import { defineConfig } from "@mikro-orm/sqlite";
import { TsMorphMetadataProvider } from "@mikro-orm/reflection";
import { bootstrap } from "./app.js";
import { initORM } from "./db.js";
import { TestSeeder } from "./seeders/TestSeeder.js";

export async function initTestApp(port: number) {
  // this will create all the ORM services and cache them
  const { orm } = await initORM(
    defineConfig({
      // use SQLite for tests with in-memory database
      dbName: ":memory:",
      // no need for debug information, it would only pollute the logs
      debug: false,
      entities: ["dist/**/*.entity.js"],
      entitiesTs: ["src/**/*.entity.ts"],
      metadataProvider: TsMorphMetadataProvider,
      dynamicImportProvider: (id) => import(id),
    })
  );

  // create the schema so we can use the database
  await orm.schema.createSchema();
  await orm.seeder.seed(TestSeeder);

  const { app } = await bootstrap(port, false);

  return app;
}
