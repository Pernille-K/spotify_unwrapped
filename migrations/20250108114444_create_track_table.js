/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  const exists = await knex.schema.hasTable("track");
  if (!exists) {
    return knex.schema.createTable("track", (table) => {
      table.increments("id").primary();
      table.string("name").notNullable();
      table
        .integer("fk_genre")
        .references("id")
        .inTable("genre")
        .onDelete("CASCADE")
        .notNullable();
      table
        .integer("fk_artist")
        .references("id")
        .inTable("artist")
        .onDelete("CASCADE")
        .notNullable();
      table.timestamp("played_at").notNullable();
      table.string("spotify_id").unique().notNullable();
      table.integer("track_length").notNullable();
    });
  }
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
  return knex.schema.dropTableIfExists("track");
}
