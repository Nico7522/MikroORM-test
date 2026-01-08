import { LoadStrategy, MikroORM } from "@mikro-orm/postgresql"; // or any other driver package
import { User } from "./modules/users/user.entity.js";
import { Article } from "./modules/articles/article.entity.js";
import { Tag } from "./modules/articles/tag.entity.js";
import { bootstrap } from "./app.js";

try {
  const { url } = await bootstrap();
  console.log(`server started at ${url}`);
} catch (e) {
  console.error(e);
}

// // initialize the ORM, loading the config file dynamically
// const orm = await MikroORM.init();

// // recreate the database schema
// await orm.schema.refreshDatabase();

// // create new user entity instance via constructor
// const user = new User("Foo Bar", "foo@bar.com", "123456");

// // fork first to have a separate context
// const em = orm.em.fork();

// // first mark the entity with `persist()`, then `flush()`
// await em.persist(user).flush();
