// lib/db/track.ts
import { addArtist } from "./artist";
import { addGenresFromSpotify } from "./genre";
import { pool } from "./index";

export const addTrack = async (
  name: string,
  genres: string[],
  artistName: string,
  artistSpotifyId: string,
  trackId: string,
  trackLength: number,
  playedAt: string
) => {
  // Skip if this exact play was already synced earlier
  const existing = await pool.query(
    `SELECT id FROM track WHERE spotify_id = $1 AND played_at = $2 LIMIT 1`,
    [trackId, playedAt]
  );
  if (existing.rows.length > 0) return;

  const artistId = await addArtist(artistSpotifyId, artistName);
  const genreIds = genres.length > 0 ? await addGenresFromSpotify(genres) : [];
  const genreId = genreIds.length > 0 ? genreIds[0] : null;

  const query = `
    INSERT INTO track (name, fk_genre, fk_artist, played_at, spotify_id, track_length)
    VALUES ($1, $2, $3, $4, $5, $6);
  `;

  await pool.query(query, [
    name,
    genreId,
    artistId,
    playedAt,
    trackId,
    trackLength,
  ]);
};

export const getAllTracks = async () => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `SELECT track.id, track.name, genre.name AS genre_name, artist.name as artist_name, track.played_at, track.spotify_id, track.track_length
       FROM track 
       JOIN artist ON track.fk_artist = artist.id 
       LEFT JOIN genre ON track.fk_genre = genre.id
       ORDER BY track.played_at DESC`
    );
    return result.rows;
  } catch (error) {
    console.error("Error fetching tracks from database", error);
    throw error;
  } finally {
    client.release();
  }
};

// Gives the top songs based on play count, limited to the specified number of songs
export const getTopSongs = async (limit = 15) => {
  const query = `
   SELECT track.name, artist.name AS artist_name, COUNT(*)::int AS play_count
    FROM track
    JOIN artist ON track.fk_artist = artist.id
    GROUP BY track.spotify_id, track.name, artist.name
    ORDER BY play_count DESC
    LIMIT $1;
  `;

  const result = await pool.query(query, [limit]);
  return result.rows;
};