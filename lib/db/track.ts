// lib/db/track.ts
import { addArtist } from "./artist";
import { addGenresFromSpotify } from "./genre";
import { pool } from "./index";

  export const trackExists = async (trackId: string, playedAt: string) => {
  const result = await pool.query(
  `SELECT id FROM track WHERE spotify_id = $1 AND played_at = $2 LIMIT 1`,
    [trackId, playedAt]
  );
  return result.rows.length > 0;
  };

export const addTrack = async (
  name: string,
  genres: string[],
  artistName: string,
  artistSpotifyId: string,
  trackId: string,
  trackLength: number,
  playedAt: string
) => {

  if (await trackExists(trackId, playedAt)) return; // Skip if this exact play of song was already synced earlier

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
    const result = await pool.query(
      `SELECT track.id, track.name, genre.name AS genre_name, artist.name as artist_name, track.played_at, track.spotify_id, track.track_length
       FROM track 
       JOIN artist ON track.fk_artist = artist.id 
       LEFT JOIN genre ON track.fk_genre = genre.id
       ORDER BY track.played_at DESC`
    );
    return result.rows;

};