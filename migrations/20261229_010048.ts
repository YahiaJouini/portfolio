import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-sqlite"

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
   await db.run(
      sql`ALTER TABLE \`users\` ADD \`reset_password_requested_at\` text;`,
   )
   await db.run(
      sql`CREATE INDEX \`projects_images_locales_parent_id_idx\` ON \`projects_images_locales\` (\`_parent_id\`);`,
   )
   await db.run(
      sql`CREATE INDEX \`projects_locales_parent_id_idx\` ON \`projects_locales\` (\`_parent_id\`);`,
   )
   await db.run(
      sql`CREATE INDEX \`blog_sections_locales_parent_id_idx\` ON \`blog_sections_locales\` (\`_parent_id\`);`,
   )
   await db.run(
      sql`CREATE INDEX \`blog_locales_parent_id_idx\` ON \`blog_locales\` (\`_parent_id\`);`,
   )
}

export async function down({
   db,
   payload,
   req,
}: MigrateDownArgs): Promise<void> {
   await db.run(sql`DROP INDEX \`projects_images_locales_parent_id_idx\`;`)
   await db.run(sql`DROP INDEX \`projects_locales_parent_id_idx\`;`)
   await db.run(sql`DROP INDEX \`blog_sections_locales_parent_id_idx\`;`)
   await db.run(sql`DROP INDEX \`blog_locales_parent_id_idx\`;`)
   await db.run(
      sql`ALTER TABLE \`users\` DROP COLUMN \`reset_password_requested_at\`;`,
   )
}
