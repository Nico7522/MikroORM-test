import { Migration } from '@mikro-orm/migrations';

export class Migration20260107142938 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table "user" add column "social" jsonb null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "user" drop column "social";`);
  }

}
