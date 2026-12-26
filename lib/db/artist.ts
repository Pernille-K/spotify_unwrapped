import { pool } from "./index";

// Funksjon for å legge til en ny artist i databasen eller hente eksisterende artist basert på Spotify ID.
export const addArtist = async (
  spotifyId: string,
  name: string
): Promise<number> => {
  // Sjekk om artisten allerede finnes i databasen
  const artistId = await getArtistBySpotifyId(spotifyId);

  if (artistId) {
    // Hvis artisten finnes, returner ID-en deres
    console.log(`Artist found. Returning existing artist ID: ${artistId}`);
    return artistId;
  } else {
    // Hvis artisten ikke finnes, legg til en ny rad med artisten og returner den genererte ID-en
    const newArtistId = await insertArtist(spotifyId, name);
    console.log(`Artist not found. Added new artist with ID: ${newArtistId}`);
    return newArtistId;
  }
};

// Funksjon for å hente artistens ID basert på Spotify ID
const getArtistBySpotifyId = async (
  spotifyId: string
): Promise<number | null> => {
  try {
    const result = await pool.query(
      "SELECT id FROM artist WHERE spotify_id = $1",
      [spotifyId]
    );

    if (result.rows.length === 0) {
      return null; // Ingen artist med denne Spotify ID-en
    }

    return result.rows[0].id; // Returner eksisterende artist-ID
  } catch (err) {
    console.error("Error retrieving artist by Spotify ID:", err);
    throw new Error("Database error while retrieving artist.");
  }
};

// Funksjon for å sette inn en ny artist i databasen
const insertArtist = async (
  spotifyId: string,
  name: string
): Promise<number> => {
  try {
    const result = await pool.query(
      "INSERT INTO artist (spotify_id, name) VALUES ($1, $2) RETURNING id",
      [spotifyId, name]
    );

    return result.rows[0].id;
  } catch (err) {
    console.error("Error inserting new artist:", err);
    throw new Error("Database error while inserting new artist.");
  }
};

// import { pool } from "./index";

// export const addArtist = async (spotifyId: string, name: string) => {
//   console.log(
//     `Attempting to add or retrieve artist: Spotify ID: ${spotifyId}, Name: ${name}`
//   );
//   const result = await pool.query(
//     "INSERT INTO artist (spotify_id, name) VALUES ($1, $2) ON CONFLICT (spotify_id) DO NOTHING RETURNING id",
//     [spotifyId, name]
//   );

//   if (result.rows.length > 0) {
//     console.log(`Added new artist with ID: ${result.rows[0].id}`);
//     return result.rows[0].id;
//   }
//   const existingArtistId = await getArtistBySpotifyId(spotifyId);
//   if (!existingArtistId) {
//     throw new Error(
//       `Failed to retrieve artist ID for Spotify ID: ${spotifyId}`
//     );
//   }
//   console.log(`Retrieved existing artist with ID: ${existingArtistId}`);
//   return existingArtistId;
// };

// export const getArtistBySpotifyId = async (spotifyId: string) => {
//   const result = await pool.query(
//     "SELECT id FROM artist WHERE spotify_id = $1",
//     [spotifyId]
//   );
//   return result.rows[0]?.id;
// };
