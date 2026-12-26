import {pool} from "./index";

//top 15 tracks monthly
export const topTracksMonth = async (month: string, year: number) => {
  const client = await pool.connect();
  try {
    const result = await pool.query(
      `
      SELECT track.name, COUNT(*) AS play_count
      FROM track
      WHERE DATE_PART('month', played_at) = $1
      AND DATE_PART('year', played_at) = $2
      GROUP BY track.name
      ORDER BY play_count DESC
      LIMIT 15;
    `,
      [month, year]
    );
    return result.rows;
  } catch (error) {
    console.log("Error fetching top tracks from database", error);
  } finally {
    client.release();
  }
};

//top 15 artists monthly
export const topArtistsMonth = async (month: string, year: number) => {
  const client = await pool.connect();
  try {
    const result = await pool.query(
      `
      SELECT artist.name, COUNT(*) AS play_count
      FROM track
      JOIN artist ON track.fk_artist = artist.id
      WHERE DATE_PART('month', played_at) = $1
      AND DATE_PART('year', played_at) = $2
      GROUP BY artist.name
      ORDER BY play_count DESC
      LIMIT 15;
      `,
      [month, year]
    );
    return result.rows;
  } catch (error) {
    console.log("Error fetching top artists from database", error);
  } finally {
    client.release();
  }
};

//top 15 tracks all year
export const topTracks = async () => {
  const client = await pool.connect();
  try {
    const result = await pool.query(`
      SELECT track.name, COUNT(*) AS play_count
      FROM track
      GROUP BY track.name
      ORDER BY play_count DESC
      LIMIT 15;
    `);
    return result.rows;
  } catch (error) {
    console.log("Error fetching top tracks from database", error);
  } finally {
    client.release();
  }
};

//top 5 genres
export const topGenres = async (year: number) => {
  const client = await pool.connect();
  try {
    const result = await pool.query(
      `
      SELECT genre.name, COUNT(*) AS play_count
      FROM track
      JOIN genre ON track.fk_genre = genre.id
      WHERE DATE_PART('year', played_at) = $1
      GROUP BY genre.name
      ORDER BY play_count DESC
      LIMIT 5;
      `,
      [year]
    );
    return result.rows;
  } catch (error) {
    console.log("Error fetching top genres from database", error);
  } finally {
    client.release();
  }
};
