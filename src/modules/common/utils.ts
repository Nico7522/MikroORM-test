import { FastifyRequest } from "fastify";
import { User } from "../users/user.entity.js";
import { Article } from "../articles/article.entity.js";
import { z } from "zod";

export class AuthError extends Error {}
export class ValidationError extends Error {
  errorsMessage: string[] = [];
  constructor(public issues: z.core.$ZodIssue[]) {
    super();
    this.errorsMessage = issues.map((issue) => issue.message);
  }
}
export function getUserFromToken(req: FastifyRequest): User {
  if (!req.user) {
    throw new Error("Please provide your token via Authorization header");
  }

  return req.user as User;
}

export function verifyArticlePermissions(user: User, article: Article): void {
  if (article.author.uuid !== user.uuid) {
    throw new Error("You are not the author of this article!");
  }
}
