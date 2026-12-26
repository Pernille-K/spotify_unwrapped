
// import axios from "axios";
// import { addArtist, getArtistBySpotifyId } from "../db/artist";
// import { addGenreIfNotExist, getIdByGenre } from "../db/genre";
// import { addTrack } from "../db/track";

// const fetchAndSaveRecentlyPlayedTracks = async (accessToken: string) => {
//   try {
//     const response = await axios.get(
//       "https://api.spotify.com/v1/me/player/recently-played?limit=50",
//       {
//         headers: {
//           Authorization: `Bearer ${accessToken}`,
//         },
//       }
//     );

//     const tracks = response.data.items;

//     for (const track of tracks) {
//       const name = track.track.name;
//       const artistName = track.track.artists[0]?.name;
//       const artistId = track.track.artists[0]?.id;
//       const trackLength = track.track.duration_ms;
//       const trackId = track.track.id;

//       let artistDbId = await getArtistBySpotifyId(artistId);

//       if (!artistDbId) {
//         artistDbId = await addArtist(artistId, artistName);
//       }

//       const artistResponse = await axios.get(
//         `https://api.spotify.com/v1/artists/${artistId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${accessToken}`,
//           },
//         }
//       );

//       const genres = artistResponse.data.genres;
//       const genreName = genres.length > 0 ? genres[0] : "Unknown";

//       let genreDbId = await getIdByGenre(genreName);
//       if (!genreDbId) {
//         genreDbId = await addGenreIfNotExist(genreName);
//       }

//       const playedAt = new Date();

//       await addTrack(
//         name,
//         genreDbId,
//         artistDbId,
//         playedAt,
//         trackId,
//         trackLength,
//       );
//     }
//   } catch (error) {
//     console.error("Failed to fetch recently played tracks:", error);
//     throw error;
//   }
// };

// export default fetchAndSaveRecentlyPlayedTracks;
