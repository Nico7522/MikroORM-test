import { afterAll, beforeAll, expect, test } from "vitest";
import { FastifyInstance } from "fastify";
import { initTestApp } from "../../utils.js";

let app: FastifyInstance;

beforeAll(async () => {
  // we use different ports to allow parallel testing
  app = await initTestApp(30001);
});

afterAll(async () => {
  // we close only the fastify app - it will close the database connection via onClose hook automatically
  await app.close();
});

test("list all articles", async () => {
  // mimic the http request via `app.inject()`
  const res = await app.inject({
    method: "get",
    url: "/article",
  });

  // assert it was successful response
  expect(res.statusCode).toBe(200);

  const data = res.json();

  // verify structure
  expect(data).toHaveProperty("items");
  expect(data).toHaveProperty("total", 3);
  expect(data.items).toHaveLength(3);

  // verify each article has the expected properties

  expect(data.total).toBe(3);
  expect(data.items).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        slug: "title-13",
        title: "title 1/3",
        uuid: expect.any(String),
        author: expect.any(String), // UUID of the author
        totalComments: 2,
      }),
      expect.objectContaining({
        slug: "title-23",
        title: "title 2/3",
        uuid: expect.any(String),
        author: expect.any(String),
        totalComments: 1,
      }),
      expect.objectContaining({
        slug: "title-33",
        title: "title 3/3",
        uuid: expect.any(String),
        author: expect.any(String),
        totalComments: 3,
      }),
    ])
  );

  // verify all authors are the same UUID (same user created all articles)
  const authorIds = data.items.map((item: any) => item.author);
  expect(new Set(authorIds).size).toBe(1); // all same author

  // verify UUID format (optional but recommended)
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  data.items.forEach((item: any) => {
    expect(item.uuid).toMatch(uuidRegex);
    expect(item.author).toMatch(uuidRegex);
  });
});
