import { pool } from "./index";

export const addGenreIfNotExist = async (name: string) => {
  const existingGenre = await pool.query(
    "SELECT id FROM genre WHERE name = $1",
    [name]
  );

  if (existingGenre.rows.length === 0) {
    const result = await pool.query(
      "INSERT INTO genre (name) VALUES ($1) RETURNING id",
      [name]
    );
    return result.rows[0].id;
  }

  return existingGenre.rows[0].id;
};

export const getIdByGenre = async (name: string) => {
  const result = await pool.query("SELECT id FROM genre WHERE name = $1", [
    name,
  ]);
  return result.rows[0]?.id;
};

export const addGenresFromSpotify = async (genres: string[]) => {
  if (!genres || genres.length === 0) {
    return [];
  }

  const values = genres
    .map((genre) => `('${genre.replace(/'/g, "''")}')`)
    .join(", ");

  const result = await pool.query(
    `INSERT INTO genre (name)
     VALUES ${values}
     ON CONFLICT (name) DO NOTHING
     RETURNING id`
  );

  const existingGenres = await pool.query(
    `SELECT id FROM genre WHERE name = ANY($1::text[])`,
    [genres]
  );

  return [
    ...result.rows.map((row: { id: string }) => row.id),
    ...existingGenres.rows.map((row: { id: string }) => row.id),
  ];
};
