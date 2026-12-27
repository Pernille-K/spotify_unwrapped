/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
  return knex.schema.hasTable("user_tokens").then((exists) => {
    if (!exists) {
      return knex.schema.createTable("user_tokens", (table) => {
        table.increments("id").primary();
        table.string("user_id").unique().notNullable();
        table.text("access_token").notNullable();
        table.text("refresh_token").notNullable();
        table.bigint("expires_at").notNullable();
        table.timestamp("updated_at").defaultTo(knex.fn.now());
      });
    }
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
  return knex.schema.dropTableIfExists("user_tokens");
}
