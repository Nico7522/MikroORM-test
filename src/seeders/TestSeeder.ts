import type { EntityManager } from "@mikro-orm/core";
import { Seeder } from "@mikro-orm/seeder";
import { User } from "../modules/users/user.entity.js";
import { v4 as uuidv4 } from "uuid";
export class TestSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const author = em.create(User, {
      fullName: "Foo Bar",
      email: "foo@bar.com",
      password: "password123",
      articles: [
        {
          title: "title 1/3",
          description: "desc 1/3",
          text: "text text text 1/3",
          tags: [
            { uuid: uuidv4(), name: "foo1" },
            { uuid: uuidv4(), name: "foo2" },
          ],
        },
        {
          title: "title 2/3",
          description: "desc 2/3",
          text: "text text text 2/3",
          tags: [{ uuid: uuidv4(), name: "foo2" }],
        },
        {
          title: "title 3/3",
          description: "desc 3/3",
          text: "text text text 3/3",
          tags: [
            { uuid: uuidv4(), name: "foo2" },
            { uuid: uuidv4(), name: "foo3" },
          ],
        },
      ],
    });

    em.assign(author.articles[0], {
      comments: [
        { author, text: `random comment ${Math.random()}` },
        { author, text: `random comment ${Math.random()}` },
      ],
    });
    em.assign(author.articles[1], {
      comments: [{ author, text: `random comment ${Math.random()}` }],
    });
    em.assign(author.articles[2], {
      comments: [
        { author, text: `random comment ${Math.random()}` },
        { author, text: `random comment ${Math.random()}` },
        { author, text: `random comment ${Math.random()}` },
      ],
    });
  }
}
