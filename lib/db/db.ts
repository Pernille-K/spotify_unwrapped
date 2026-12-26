import knex, { Knex } from "knex";
import * as config from "../../knexfile";
import dotenv from "dotenv";
dotenv.config()

const globalForKnex = globalThis as unknown as { db?: Knex };
const env = (process.env.NODE_ENV || "development") as keyof typeof config;

export const db =
  globalForKnex.db ?? knex(config[env] ?? config.development);

if (process.env.NODE_ENV !== "production") {
  globalForKnex.db = db;
}