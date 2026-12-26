import { Pool } from "pg";
//tar en connectionstring (credentials til databasen)
//pool er komplisert. typ kan gjøre flere queries samtidig, og pool er der vi har de, ish

const globalForPg = globalThis as unknown as { pool?: Pool};

function createPool() {
  const newPool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || "5432"),
});

newPool.on("error", (err) => {
  console.error("Unexpected error on idle client", err);
});

return newPool;
}

export const pool = globalForPg.pool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalForPg.pool = pool;
}

export default pool;

// export const connectToDatabase = async () => {
//   const client = new Client({
//     connectionString: process.env.DATABASE_URL,
//     ssl: {
//       rejectUnauthorized: false,
//     },
//   });

//   try {
//     await client.connect();
//     console.log("Successfully connected to the database");
//     return client;
//   } catch (err) {
//     console.error("Failed to connect to the database", err);
//     throw err;
//   }
// };
