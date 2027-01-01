import { pool } from './index'

type StatsFilter = {
  from?: string
  to?: string
  limit?: number
}

//Top = most played

// Top songs
export const getTopSongs = async ({ from, to, limit = 15 }: StatsFilter = {}) => {
  const result = await pool.query(
    `
   SELECT track.name, artist.name AS artist_name, COUNT(*)::int AS play_count, track.image_url
    FROM play
    JOIN track ON play.fk_track = track.id
    JOIN artist ON track.fk_artist = artist.id
    WHERE ($1::date IS NULL OR play.played_at >= $1::date)
      AND ($2::date IS NULL OR play.played_at < ($2::date + INTERVAL '1 day'))
    GROUP BY track.id, track.spotify_id, track.name, artist.name
    ORDER BY play_count DESC
    LIMIT $3;
  `,
    [from ?? null, to ?? null, limit]
  )
  return result.rows
}

// Top artists
export const getTopArtists = async ({ from, to, limit = 10 }: StatsFilter = {}) => {
  const result = await pool.query(
    `
      SELECT artist.name, COUNT(*)::int AS play_count
      FROM play
      JOIN track ON play.fk_track = track.id
      JOIN artist ON track.fk_artist = artist.id
      WHERE ($1::date IS NULL OR play.played_at >= $1::date)
        AND ($2::date IS NULL OR play.played_at < ($2::date + INTERVAL '1 day'))
      GROUP BY artist.id, artist.name
      ORDER BY play_count DESC
      LIMIT $3;
      `,
    [from ?? null, to ?? null, limit]
  )
  return result.rows
}

// Top genres
export const getTopGenres = async ({ from, to, limit = 5 }: StatsFilter = {}) => {
  const result = await pool.query(
    `
      SELECT genre.name, COUNT(*)::int AS play_count
      FROM play
      JOIN track ON play.fk_track = track.id
      JOIN genre ON track.fk_genre = genre.id
      WHERE ($1::date IS NULL OR play.played_at >= $1::date)
        AND ($2::date IS NULL OR play.played_at < ($2::date + INTERVAL '1 day'))
      GROUP BY genre.id,genre.name
      ORDER BY play_count DESC
      LIMIT $3;
      `,
    [from ?? null, to ?? null, limit]
  )
  return result.rows
}

// Total songs
export const getTotalSongs = async ({ from, to }: StatsFilter = {}) => {
  const result = await pool.query(
    `
   SELECT COUNT(*) AS total
   FROM play
   WHERE ($1::date IS NULL OR play.played_at >= $1::date)
      AND ($2::date IS NULL OR play.played_at < ($2::date + INTERVAL '1 day'))
  `,
    [from ?? null, to ?? null]
  )
  return Number(result.rows[0]?.total ?? 0)
}

// Total individual songs
export const getTotalIndividualSongs = async ({ from, to }: StatsFilter = {}) => {
  const result = await pool.query(
    `
    SELECT COUNT(DISTINCT play.fk_track) AS total
    FROM play
    WHERE ($1::date IS NULL OR play.played_at >= $1::date)
      AND ($2::date IS NULL OR play.played_at < ($2::date + INTERVAL '1 day'))
  `,
    [from ?? null, to ?? null]
  )
  return Number(result.rows[0]?.total ?? 0)
}

// Total listening time
export const getTotalListeningTime = async ({ from, to }: StatsFilter = {}) => {
  const result = await pool.query(
    `
    SELECT COALESCE(SUM(track.track_length), 0) AS total
    FROM play
    JOIN track ON play.fk_track = track.id
    WHERE ($1::date IS NULL OR play.played_at >= $1::date)
      AND ($2::date IS NULL OR play.played_at < ($2::date + INTERVAL '1 day'))
  `,
    [from ?? null, to ?? null]
  )
  return Number(result.rows[0]?.total ?? 0)
}

// Listening over time
export const getListeningOverTime = async ({ from, to }: StatsFilter = {}) => {
  const result = await pool.query(
    `
      SELECT
        DATE_TRUNC('day', play.played_at) AS date,
        COUNT(*)::int AS play_count,
        SUM(track.track_length) AS total_length
      FROM play
      JOIN track ON play.fk_track = track.id
      WHERE ($1::date IS NULL OR play.played_at >= $1::date)
        AND ($2::date IS NULL OR play.played_at < ($2::date + INTERVAL '1 day'))
      GROUP BY date
      ORDER BY date ASC;
      `,
    [from ?? null, to ?? null]
  )
  return result.rows
}

// Listening by hour
export const getListeningByHour = async ({ from, to }: StatsFilter = {}) => {
  const result = await pool.query(
    `
      SELECT
        EXTRACT(HOUR FROM play.played_at)::int AS hour,
        COUNT(*)::int AS play_count,
        SUM(track.track_length) AS total_length
      FROM play
      JOIN track ON play.fk_track = track.id
      WHERE ($1::date IS NULL OR play.played_at >= $1::date)
        AND ($2::date IS NULL OR play.played_at < ($2::date + INTERVAL '1 day'))
      GROUP BY hour
      ORDER BY hour ASC;
      `,
    [from ?? null, to ?? null]
  )
  return result.rows
}
