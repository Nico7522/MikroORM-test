import { FastifyInstance } from "fastify";
import { afterAll, beforeAll, expect, test } from "vitest";
import { initTestApp } from "../../utils.js";

let app: FastifyInstance;

beforeAll(async () => {
  // we use different ports to allow parallel testing
  app = await initTestApp(30002);
});

afterAll(async () => {
  // we close only the fastify app - it will close the database connection via onClose hook automatically
  await app.close();
});

test("login", async () => {
  const res1 = await app.inject({
    method: "post",
    url: "/user/sign-in",
    payload: {
      email: "foo@bar.com",
      password: "password123",
    },
  });

  expect(res1.statusCode).toBe(200);
  expect(res1.json()).toMatchObject({
    fullName: "Foo Bar",
  });

  const res2 = await app.inject({
    method: "post",
    url: "/user/sign-in",
    payload: {
      email: "foo@bar.com",
      password: "password456",
    },
  });

  expect(res2.statusCode).toBe(401);
  expect(res2.json()).toMatchObject({
    error: "Invalid combination of email and password",
  });
});

test("get profile", async () => {
  // First, login to get a token
  const loginRes = await app.inject({
    method: "post",
    url: "/user/sign-in",
    payload: {
      email: "foo@bar.com",
      password: "password123",
    },
  });

  expect(loginRes.statusCode).toBe(200);
  const { token } = loginRes.json();
  expect(token).toBeDefined();

  // Get profile with token
  const profileRes = await app.inject({
    method: "get",
    url: "/user/profile",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  expect(profileRes.statusCode).toBe(200);
  const profile = profileRes.json();
  expect(profile).toMatchObject({
    fullName: "Foo Bar",
    email: "foo@bar.com",
    uuid: expect.any(String),
    bio: "",
  });
  // Password should not be in the response
  expect(profile.password).toBeUndefined();
});
test("patch profile", async () => {
  // First, login to get a token
  const loginRes = await app.inject({
    method: "post",
    url: "/user/sign-in",
    payload: {
      email: "foo@bar.com",
      password: "password123",
    },
  });

  expect(loginRes.statusCode).toBe(200);
  const { token } = loginRes.json();

  // Update profile
  const updateRes = await app.inject({
    method: "patch",
    url: "/user/profile",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    payload: {
      fullName: "Updated Name",
      bio: "This is my updated bio",
    },
  });

  expect(updateRes.statusCode).toBe(200);
  const updatedProfile = updateRes.json();
  expect(updatedProfile).toMatchObject({
    fullName: "Updated Name",
    bio: "This is my updated bio",
    email: "foo@bar.com", // email should remain unchanged
    uuid: expect.any(String),
  });

  // Verify the update persisted by getting the profile again
  const verifyRes = await app.inject({
    method: "get",
    url: "/user/profile",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  expect(verifyRes.statusCode).toBe(200);
  const verifiedProfile = verifyRes.json();
  expect(verifiedProfile).toMatchObject({
    fullName: "Updated Name",
    bio: "This is my updated bio",
  });
});
