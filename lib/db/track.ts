import { addArtist } from "./artist";
import { addGenresFromSpotify } from "./genre";
import { pool } from "./index";

export const trackExists = async (trackId: string, playedAt: string) => {
  const result = await pool.query(
    `SELECT play.id
     FROM play
     JOIN track ON play.fk_track = track.id
     WHERE track.spotify_id = $1 AND play.played_at = $2
     LIMIT 1`,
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

  const existingTrack = await pool.query(
    `SELECT id FROM track WHERE spotify_id = $1 LIMIT 1`,
    [trackId]
  );

  let dbTrackId: number;

  if (existingTrack.rows.length > 0) {
    dbTrackId = existingTrack.rows[0].id;
  } else {
    const artistId = await addArtist(artistSpotifyId, artistName);
    const genreIds = genres.length > 0 ? await addGenresFromSpotify(genres) : [];
    const genreId = genreIds.length > 0 ? genreIds[0] : null;

    const insertTrackQuery = `
      INSERT INTO track (name, fk_genre, fk_artist, spotify_id, track_length)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id;
    `;

    const trackResult = await pool.query(insertTrackQuery, [
      name,
      genreId,
      artistId,
      trackId,
      trackLength,
    ]);

    dbTrackId = trackResult.rows[0].id;
  }

  await pool.query(
    `INSERT INTO play (played_at, fk_track) VALUES ($1, $2);`,
    [playedAt, dbTrackId]
  );
};

export const getAllTracks = async () => {
  const result = await pool.query(
    `SELECT track.id, track.name, genre.name AS genre_name, artist.name AS artist_name, play.played_at, track.spotify_id, track.track_length
     FROM play
     JOIN track ON play.fk_track = track.id
     JOIN artist ON track.fk_artist = artist.id
     LEFT JOIN genre ON track.fk_genre = genre.id
     ORDER BY play.played_at DESC`
  );
  return result.rows;
};