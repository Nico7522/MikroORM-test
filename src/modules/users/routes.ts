import { FastifyInstance } from "fastify";
import { initORM } from "../../db.js";
import { EntityData, RequiredEntityData, wrap } from "@mikro-orm/postgresql";
import { Social, User } from "./user.entity.js";
import { getUserFromToken, ValidationError } from "../common/utils.js";
import { loginSchema } from "./schemas.js";

export async function registerUserRoutes(app: FastifyInstance) {
  const db = await initORM();

  app.post("/sign-up", async (request) => {
    const dto = loginSchema.safeParse(request.body);

    if (dto.error) throw new ValidationError(dto.error.issues);

    if (await db.user.exists(dto.data.email))
      throw new Error(
        "This email is already registered, maybe you want to sign in?"
      );

    const user = db.user.create(dto.data);
    await db.em.flush();

    user.token = app.jwt.sign({ id: user.uuid });

    return user;
  });

  // login existing user
  app.post("/sign-in", async (request) => {
    const { email, password } = request.body as {
      email: string;
      password: string;
    };
    const user = await db.user.login(email, password);
    user.token = app.jwt.sign({ id: user.uuid });

    return user;
  });

  app.get("/profile", async (request) => {
    const user = getUserFromToken(request);
    return user;
  });

  app.patch("/profile", async (request) => {
    const user = getUserFromToken(request);
    wrap(user).assign(request.body as User);
    await db.em.flush();
    return user;
  });
}
