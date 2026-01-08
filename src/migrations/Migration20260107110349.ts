import { Migration } from '@mikro-orm/migrations';

export class Migration20260107110349 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "tag" ("uuid" uuid not null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "name" varchar(20) not null, constraint "tag_pkey" primary key ("uuid"));`);

    this.addSql(`create table "user" ("uuid" uuid not null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "full_name" varchar(255) not null, "email" varchar(255) not null, "password" varchar(255) not null, "bio" text not null default '', constraint "user_pkey" primary key ("uuid"));`);

    this.addSql(`create table "article" ("uuid" uuid not null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "slug" varchar(255) not null, "title" varchar(255) not null, "description" varchar(1000) not null, "text" text not null, "author_uuid" uuid not null, constraint "article_pkey" primary key ("uuid"));`);
    this.addSql(`alter table "article" add constraint "article_slug_unique" unique ("slug");`);
    this.addSql(`create index "article_title_index" on "article" ("title");`);

    this.addSql(`create table "article_tags" ("article_uuid" uuid not null, "tag_uuid" uuid not null, constraint "article_tags_pkey" primary key ("article_uuid", "tag_uuid"));`);

    this.addSql(`alter table "article" add constraint "article_author_uuid_foreign" foreign key ("author_uuid") references "user" ("uuid") on update cascade;`);

    this.addSql(`alter table "article_tags" add constraint "article_tags_article_uuid_foreign" foreign key ("article_uuid") references "article" ("uuid") on update cascade on delete cascade;`);
    this.addSql(`alter table "article_tags" add constraint "article_tags_tag_uuid_foreign" foreign key ("tag_uuid") references "tag" ("uuid") on update cascade on delete cascade;`);
  }

}
