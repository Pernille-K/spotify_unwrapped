/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.hasTable("play").then(async (exists) => {
    if (!exists) {
      await knex.schema.createTable("play", (table) => {
        table.increments("id").primary();
        table.timestamp("played_at").notNullable();
        table.integer("fk_track").references("id").inTable("track").onDelete("CASCADE");
      });
    }
  });

  await knex.schema.alterTable("track", (table) => {
    table.dropColumn("played_at");
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists("play");
  await knex.schema.alterTable("track", (table) => {
    table.timestamp("played_at").notNullable().defaultTo(knex.fn.now());
  });
};
