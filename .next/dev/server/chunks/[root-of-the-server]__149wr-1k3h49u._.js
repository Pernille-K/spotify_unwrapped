module.exports=[(()=>{"use strict";return["[project]/app/api/tracks/recently-played/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/track.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$getValidAccessToken$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/getValidAccessToken.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$trackUtils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/trackUtils.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$getValidAccessToken$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$trackUtils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$getValidAccessToken$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$trackUtils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
async function GET() {
    try {
        const accessToken = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$getValidAccessToken$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getValidAccessToken"])();
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$trackUtils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])(accessToken);
        const tracks = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAllTracks"])();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            tracks
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        if (message === "MISSING_REFRESH_TOKEN" || message.startsWith("No tokens found")) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Not authenticated with Spotify. Please log in again."
            }, {
                status: 401
            });
        }
        console.error("Error in /api/tracks/recently-played:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to fetch recently played tracks"
        }, {
            status: 500
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/lib/db/artist.ts [app-route] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "addArtist",
    ()=>addArtist
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/index.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const addArtist = async (spotifyId, name)=>{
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
const getArtistBySpotifyId = async (spotifyId)=>{
    try {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query("SELECT id FROM artist WHERE spotify_id = $1", [
            spotifyId
        ]);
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
const insertArtist = async (spotifyId, name)=>{
    try {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query("INSERT INTO artist (spotify_id, name) VALUES ($1, $2) RETURNING id", [
            spotifyId,
            name
        ]);
        return result.rows[0].id;
    } catch (err) {
        console.error("Error inserting new artist:", err);
        throw new Error("Database error while inserting new artist.");
    }
}; // import { pool } from "./index";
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
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/lib/db/genre.ts [app-route] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "addGenreIfNotExist",
    ()=>addGenreIfNotExist,
    "addGenresFromSpotify",
    ()=>addGenresFromSpotify,
    "getIdByGenre",
    ()=>getIdByGenre
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/index.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const addGenreIfNotExist = async (name)=>{
    const existingGenre = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query("SELECT id FROM genre WHERE name = $1", [
        name
    ]);
    if (existingGenre.rows.length === 0) {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query("INSERT INTO genre (name) VALUES ($1) RETURNING id", [
            name
        ]);
        return result.rows[0].id;
    }
    return existingGenre.rows[0].id;
};
const getIdByGenre = async (name)=>{
    const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query("SELECT id FROM genre WHERE name = $1", [
        name
    ]);
    return result.rows[0]?.id;
};
const addGenresFromSpotify = async (genres)=>{
    if (!genres || genres.length === 0) {
        return [];
    }
    const values = genres.map((genre)=>`('${genre.replace(/'/g, "''")}')`).join(", ");
    const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query(`INSERT INTO genre (name)
     VALUES ${values}
     ON CONFLICT (name) DO NOTHING
     RETURNING id`);
    const existingGenres = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query(`SELECT id FROM genre WHERE name = ANY($1::text[])`, [
        genres
    ]);
    return [
        ...result.rows.map((row)=>row.id),
        ...existingGenres.rows.map((row)=>row.id)
    ];
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/lib/db/index.ts [app-route] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "pool",
    ()=>pool
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__ = __turbopack_context__.i("[externals]/pg [external] (pg, esm_import, [project]/node_modules/pg)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
//tar en connectionstring (credentials til databasen)
//pool er komplisert. typ kan gjøre flere queries samtidig, og pool er der vi har de, ish
const globalForPg = globalThis;
function createPool() {
    const newPool = new __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["Pool"]({
        connectionString: process.env.DATABASE_URL,
        ssl: {
            rejectUnauthorized: false
        },
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: parseInt(process.env.DB_PORT || "5432")
    });
    newPool.on("error", (err)=>{
        console.error("Unexpected error on idle client", err);
    });
    return newPool;
}
const pool = globalForPg.pool ?? createPool();
if ("TURBOPACK compile-time truthy", 1) {
    globalForPg.pool = pool;
}
const __TURBOPACK__default__export__ = pool;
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
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/lib/db/tokens.ts [app-route] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "fetchTokensFromDb",
    ()=>fetchTokensFromDb,
    "saveTokensToDb",
    ()=>saveTokensToDb
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/index.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const saveTokensToDb = async (userId, accessToken, refreshToken, expiresAt)=>{
    const query = `
    INSERT INTO user_tokens (user_id, access_token, refresh_token, expires_at)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (user_id) DO UPDATE
    SET access_token = $2, refresh_token = $3, expires_at = $4, updated_at = CURRENT_TIMESTAMP;
  `;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query(query, [
        userId,
        accessToken,
        refreshToken,
        expiresAt
    ]);
};
const fetchTokensFromDb = async (userId)=>{
    const query = `
    SELECT access_token, refresh_token, expires_at 
    FROM user_tokens 
    WHERE user_id = $1;
  `;
    const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query(query, [
        userId
    ]);
    if (result.rows.length === 0) {
        throw new Error(`No tokens found for user: ${userId}`);
    }
    return result.rows[0];
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/lib/db/track.ts [app-route] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "addTrack",
    ()=>addTrack,
    "getAllTracks",
    ()=>getAllTracks,
    "getTopSongs",
    ()=>getTopSongs
]);
// lib/db/track.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$artist$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/artist.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$genre$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/genre.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/index.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$artist$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$genre$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$artist$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$genre$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const addTrack = async (name, genres, artistName, artistSpotifyId, trackId, trackLength, playedAt)=>{
    // Skip if this exact play was already synced earlier
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query(`SELECT id FROM track WHERE spotify_id = $1 AND played_at = $2 LIMIT 1`, [
        trackId,
        playedAt
    ]);
    if (existing.rows.length > 0) return;
    const artistId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$artist$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addArtist"])(artistSpotifyId, artistName);
    const genreIds = genres.length > 0 ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$genre$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addGenresFromSpotify"])(genres) : [];
    const genreId = genreIds.length > 0 ? genreIds[0] : null;
    const query = `
    INSERT INTO track (name, fk_genre, fk_artist, played_at, spotify_id, track_length)
    VALUES ($1, $2, $3, $4, $5, $6);
  `;
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query(query, [
        name,
        genreId,
        artistId,
        playedAt,
        trackId,
        trackLength
    ]);
};
const getAllTracks = async ()=>{
    const client = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].connect();
    try {
        const result = await client.query(`SELECT track.id, track.name, genre.name AS genre_name, artist.name as artist_name, track.played_at, track.spotify_id, track.track_length
       FROM track 
       JOIN artist ON track.fk_artist = artist.id 
       LEFT JOIN genre ON track.fk_genre = genre.id
       ORDER BY track.played_at DESC`);
        return result.rows;
    } catch (error) {
        console.error("Error fetching tracks from database", error);
        throw error;
    } finally{
        client.release();
    }
};
const getTopSongs = async (limit = 15)=>{
    const query = `
    SELECT name, COUNT(*)::int AS play_count
    FROM track
    GROUP BY spotify_id, name
    ORDER BY play_count DESC
    LIMIT $1;
  `;
    const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pool"].query(query, [
        limit
    ]);
    return result.rows;
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/lib/utils/getValidAccessToken.ts [app-route] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "getValidAccessToken",
    ()=>getValidAccessToken
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$tokens$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/tokens.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$refreshAccessToken$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/refreshAccessToken.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$tokens$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$refreshAccessToken$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$tokens$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$refreshAccessToken$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
async function getValidAccessToken() {
    const userId = process.env.SPOTIFY_CLIENT_ID;
    if (!userId) {
        throw new Error("SPOTIFY_CLIENT_ID is missing");
    }
    let { access_token, refresh_token, expires_at } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$tokens$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchTokensFromDb"])(userId);
    if (!refresh_token) {
        throw new Error("MISSING_REFRESH_TOKEN");
    }
    // Only refresh if actually expired
    if (!access_token || !expires_at || Date.now() > Number(expires_at)) {
        console.log("Access token expired. Refreshing...");
        access_token = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$refreshAccessToken$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])(userId, refresh_token);
        const newExpiresAt = Date.now() + 3600 * 1000;
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$tokens$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["saveTokensToDb"])(userId, access_token, refresh_token, newExpiresAt);
    }
    return access_token;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/lib/utils/refreshAccessToken.ts [app-route] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
//migrations db 
// lar meg endre databasen i en fil i prosjektet mitt sånn at hvis ny db så kjøre kommando som python manage migrate og så kjører den hver av disse filene en etter ne og lagrer ting
//kjører når man har endret og lagt til en ny fil
//egentlig bare gjøre dette hele tiden
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$tokens$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/tokens.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$tokens$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$tokens$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const refreshAccessToken = async (userId, refreshToken)=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].post("https://accounts.spotify.com/api/token", new URLSearchParams({
            grant_type: "refresh_token",
            refresh_token: refreshToken,
            client_id: process.env.SPOTIFY_CLIENT_ID,
            client_secret: process.env.SPOTIFY_CLIENT_SECRET
        }), {
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            }
        });
        const { access_token, expires_in } = response.data;
        const expiresAt = Date.now() + expires_in * 1000;
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$tokens$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["saveTokensToDb"])(userId, access_token, refreshToken, expiresAt);
        return access_token;
    } catch (error) {
        console.error("Failed to refresh access token:", error);
        throw new Error("Failed to refresh access token");
    }
};
const __TURBOPACK__default__export__ = refreshAccessToken;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[project]/lib/utils/spotify.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchArtistGenres",
    ()=>fetchArtistGenres,
    "fetchRecentlyPlayedTracks",
    ()=>fetchRecentlyPlayedTracks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-route] (ecmascript)");
;
const fetchRecentlyPlayedTracks = async (accessToken)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].get("https://api.spotify.com/v1/me/player/recently-played?limit=50", {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });
    return response.data.items;
};
const fetchArtistGenres = async (accessToken, artistId)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].get(`https://api.spotify.com/v1/artists/${artistId}`, {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });
    return response.data.genres;
};
}),"[project]/lib/utils/trackUtils.ts [app-route] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/track.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$spotify$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/spotify.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const fetchAndSaveRecentlyPlayedTracks = async (accessToken)=>{
    const tracks = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$spotify$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchRecentlyPlayedTracks"])(accessToken);
    for (const item of tracks){
        try {
            const name = item.track.name;
            const artistName = item.track.artists[0]?.name;
            const artistId = item.track.artists[0]?.id;
            const trackLength = item.track.duration_ms;
            const trackId = item.track.id;
            const playedAt = item.played_at; // Spotify's exact timestamp
            const genres = artistId ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$spotify$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchArtistGenres"])(accessToken, artistId) : [];
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addTrack"])(name, genres, artistName, artistId, trackId, trackLength, playedAt);
        } catch (error) {
            console.error(`Failed to save track ${item.track.name}: `, error);
        }
    }
};
const __TURBOPACK__default__export__ = fetchAndSaveRecentlyPlayedTracks;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);})]})(),"[externals]/assert [external] (assert, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/events [external] (events, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),"[externals]/fs [external] (fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),"[externals]/http [external] (http, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),"[externals]/http2 [external] (http2, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),"[externals]/https [external] (https, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),"[externals]/net [external] (net, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),"[externals]/stream [external] (stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),"[externals]/tls [external] (tls, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),"[externals]/tty [external] (tty, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tty", () => require("tty"));

module.exports = mod;
}),"[externals]/url [external] (url, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),"[externals]/util [external] (util, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),"[externals]/zlib [external] (zlib, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__149wr-1k3h49u._.js.map