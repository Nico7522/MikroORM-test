import { Migration } from '@mikro-orm/migrations';

export class Migration20260107110919 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "comment" ("uuid" uuid not null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "text" varchar(1000) not null, "article_uuid" uuid not null, "author_uuid" uuid not null, constraint "comment_pkey" primary key ("uuid"));`);

    this.addSql(`alter table "comment" add constraint "comment_article_uuid_foreign" foreign key ("article_uuid") references "article" ("uuid") on update cascade;`);
    this.addSql(`alter table "comment" add constraint "comment_author_uuid_foreign" foreign key ("author_uuid") references "user" ("uuid") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "comment" cascade;`);
  }

}
