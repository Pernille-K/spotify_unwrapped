import { pool } from './index'

//Top songs = most played

// Top songs all-time
export const getTopSongs = async (limit = 15) => {
  const result = await pool.query(
    `
   SELECT track.name, artist.name AS artist_name, COUNT(*)::int AS play_count, track.image_url
    FROM play
    JOIN track ON play.fk_track = track.id
    JOIN artist ON track.fk_artist = artist.id
    GROUP BY track.id, track.spotify_id, track.name, artist.name
    ORDER BY play_count DESC
    LIMIT $1;
  `,
    [limit]
  )
  return result.rows
}

// Top 15 tracks for a given month and year
export const topTracksMonth = async (month: number, year: number) => {
  const result = await pool.query(
    `
    SELECT track.name, artist.name AS artist_name, COUNT(*)::int AS play_count, track.image_url
    FROM play
    JOIN track ON play.fk_track = track.id
    JOIN artist ON track.fk_artist = artist.id
    WHERE DATE_PART('month', play.played_at) = $1
      AND DATE_PART('year', play.played_at) = $2
    GROUP BY track.id, track.spotify_id, track.name, artist.name
    ORDER BY play_count DESC
    LIMIT 15;
    `,
    [month, year]
  )
  return result.rows
}

// Top 15 artists for a given month and year
export const topArtistsMonth = async (month: number, year: number) => {
  const result = await pool.query(
    `
      SELECT artist.name, COUNT(*)::int AS play_count
      FROM play
      JOIN track ON play.fk_track = track.id
      JOIN artist ON track.fk_artist = artist.id
      WHERE DATE_PART('month', play.played_at) = $1
        AND DATE_PART('year', play.played_at) = $2
      GROUP BY artist.id, artist.name
      ORDER BY play_count DESC
      LIMIT 15;
      `,
    [month, year]
  )
  return result.rows
}

// Top 5 genres for a given month and year
export const topGenres = async (month: number, year: number) => {
  const result = await pool.query(
    `
      SELECT genre.name, COUNT(*)::int AS play_count
      FROM play
      JOIN track ON play.fk_track = track.id
      JOIN genre ON track.fk_genre = genre.id
      WHERE DATE_PART('month', play.played_at) = $1
        AND DATE_PART('year', play.played_at) = $2
      GROUP BY genre.id,genre.name
      ORDER BY play_count DESC
      LIMIT 5;
      `,
    [month, year]
  )
  return result.rows
}

export const getTotalSongs = async () => {
  const result = await pool.query(
    `
   SELECT COUNT(*) AS total
   FROM play
  `  )
  return Number(result.rows[0]?.total ?? 0)
}

export const getTotalIndividualSongs = async () => {
  const result = await pool.query(
    `
   SELECT COUNT(*) AS total
   FROM track
  `  )
  return Number(result.rows[0]?.total ?? 0);
}

export const getTotalListeningTime = async () => {
  const result = await pool.query(
    `
    SELECT COALESCE(SUM(t.track_length), 0) AS total
    FROM play p
    JOIN track t ON p.fk_track = t.id
  `  )
  return Number(result.rows[0]?.total ?? 0);
}


