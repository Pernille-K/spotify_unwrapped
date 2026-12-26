module.exports=[(()=>{"use strict";return["[project]/app/api/tracks/top-songs/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db/track.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
async function GET() {
    try {
        const songs = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2f$track$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getTopSongs"])(15);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(songs);
    } catch (error) {
        console.error("Error fetching top songs:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to fetch top songs"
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
} catch(e) { __turbopack_async_result__(e); } }, false);})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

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
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1nffqolfpreiq._.js.map