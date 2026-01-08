import {
  EntityManager,
  EntityRepository,
  MikroORM,
  Options,
} from "@mikro-orm/core";
import { Article } from "./modules/articles/article.entity.js";
import { Tag } from "./modules/articles/tag.entity.js";
import { User } from "./modules/users/user.entity.js";
import { Comment } from "./modules/articles/comment.entity.js";
import { UserRepository } from "./modules/users/user.repository.js";
import { ArticleRepository } from "./modules/articles/article.repository.js";

export interface Services {
  orm: MikroORM;
  em: EntityManager;
  article: ArticleRepository;
  user: UserRepository;
  tag: EntityRepository<Tag>;
  comment: EntityRepository<Comment>;
}

let cache: Services;

export async function initORM(options?: Options): Promise<Services> {
  if (cache) {
    return cache;
  }

  const orm = await MikroORM.init(options);

  // save to cache before returning
  return (cache = {
    orm,
    em: orm.em,
    article: orm.em.getRepository(Article),
    user: orm.em.getRepository(User),
    tag: orm.em.getRepository(Tag),
    comment: orm.em.getRepository(Comment),
  });
}
