import { pool } from './index'

type StatsFilter = {
  month?: number
  year?: number
  limit?: number
}

//Top = most played

// Top songs
export const getTopSongs = async ({ month, year, limit = 15 }: StatsFilter = {}) => {
  const result = await pool.query(
    `
   SELECT track.name, artist.name AS artist_name, COUNT(*)::int AS play_count, track.image_url
    FROM play
    JOIN track ON play.fk_track = track.id
    JOIN artist ON track.fk_artist = artist.id
    WHERE ($1::int IS NULL OR DATE_PART('month', play.played_at) = $1)
      AND ($2::int IS NULL OR DATE_PART('year', play.played_at) = $2)
    GROUP BY track.id, track.spotify_id, track.name, artist.name
    ORDER BY play_count DESC
    LIMIT $3;
  `,
    [month ?? null, year ?? null, limit]
  )
  return result.rows
}

// Top artists
export const getTopArtists = async ({ month, year, limit = 10 }: StatsFilter = {}) => {
  const result = await pool.query(
    `
      SELECT artist.name, COUNT(*)::int AS play_count
      FROM play
      JOIN track ON play.fk_track = track.id
      JOIN artist ON track.fk_artist = artist.id
      WHERE ($1::int IS NULL OR DATE_PART('month', play.played_at) = $1)
        AND ($2::int IS NULL OR DATE_PART('year', play.played_at) = $2)
      GROUP BY artist.id, artist.name
      ORDER BY play_count DESC
      LIMIT $3;
      `,
    [month ?? null, year ?? null, limit]
  )
  return result.rows
}

// Top genres
export const getTopGenres = async ({ month, year, limit = 5 }: StatsFilter = {}) => {
  const result = await pool.query(
    `
      SELECT genre.name, COUNT(*)::int AS play_count
      FROM play
      JOIN track ON play.fk_track = track.id
      JOIN genre ON track.fk_genre = genre.id
      WHERE ($1::int IS NULL OR DATE_PART('month', play.played_at) = $1)
        AND ($2::int IS NULL OR DATE_PART('year', play.played_at) = $2)
      GROUP BY genre.id,genre.name
      ORDER BY play_count DESC
      LIMIT $3;
      `,
    [month ?? null, year ?? null, limit]
  )
  return result.rows
}

// Total songs
export const getTotalSongs = async () => {
  const result = await pool.query(
    `
   SELECT COUNT(*) AS total
   FROM play
  `
  )
  return Number(result.rows[0]?.total ?? 0)
}

// Total individual songs
export const getTotalIndividualSongs = async () => {
  const result = await pool.query(
    `
   SELECT COUNT(*) AS total
   FROM track
  `
  )
  return Number(result.rows[0]?.total ?? 0)
}

// Total listening time
export const getTotalListeningTime = async () => {
  const result = await pool.query(
    `
    SELECT COALESCE(SUM(t.track_length), 0) AS total
    FROM play p
    JOIN track t ON p.fk_track = t.id
  `
  )
  return Number(result.rows[0]?.total ?? 0)
}

// Listening over time
export const getListeningOverTime = async ({ month, year }: StatsFilter = {}) => {
  const result = await pool.query(
    `
      SELECT
        DATE_TRUNC('day', play.played_at) AS date,
        COUNT(*)::int AS play_count,
        SUM(track.track_length) AS total_length
      FROM play
      JOIN track ON play.fk_track = track.id
      WHERE ($1::int IS NULL OR DATE_PART('month', play.played_at) = $1)
        AND ($2::int IS NULL OR DATE_PART('year', play.played_at) = $2)
      GROUP BY date
      ORDER BY date ASC;
      `,
    [month ?? null, year ?? null]
  )
  return result.rows
}

// Listening by hour
export const getListeningByHour = async ({ month, year }: StatsFilter = {}) => {
  const result = await pool.query(
    `
      SELECT
        EXTRACT(HOUR FROM play.played_at)::int AS hour,
        COUNT(*)::int AS play_count,
        SUM(track.track_length) AS total_length
      FROM play
      JOIN track ON play.fk_track = track.id
      WHERE ($1::int IS NULL OR DATE_PART('month', play.played_at) = $1)
        AND ($2::int IS NULL OR DATE_PART('year', play.played_at) = $2)
      GROUP BY hour
      ORDER BY hour ASC;
      `,
    [month ?? null, year ?? null]
  )
  return result.rows
}
