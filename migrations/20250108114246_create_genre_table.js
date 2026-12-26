/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.hasTable("genre").then((exists) => {
    if (!exists) {
      return knex.schema.createTable("genre", (table) => {
        table.increments("id").primary();
        table.string("name").unique().notNullable();
      });
    }
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTableIfExists("artist");
};
