import knex, { Knex } from "knex";
import { development } from "../../knexfile";

const globalForKnex = globalThis as unknown as { db?: Knex };

export const db =
  globalForKnex.db ??
  knex(development[process.env.NODE_ENV || "development"] ?? development);

if (process.env.NODE_ENV !== "production") {
  globalForKnex.db = db;
}