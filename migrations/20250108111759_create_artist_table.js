/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  const exists = await knex.schema.hasTable("artist");
  if (!exists) {
    return knex.schema.createTable("artist", (table) => {
      table.increments("id").primary();
      table.string("name").notNullable();
      table.string("spotify_id").unique().notNullable();
    });
  }
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
  return knex.schema.dropTableIfExists("artist");
}
