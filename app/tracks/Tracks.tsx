// "use client";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import "./Tracks.css";

// type Track = {
//   id: number;
//   name: string;
//   genre: string | null;
//   artist: string;
//   played_at: string;
//   spotify_id: string;
//   track_length: number;
// };

// type TracksProps = {
//   token: string;
// };

// function Tracks({ token }: TracksProps) {
//   const [tracks, setTracks] = useState<Track[]>([]);
//   const [isLoading, setIsLoading] = useState(false);

//   const fetchTracksFromBackend = async () => {
//     setIsLoading(true);
//     try {
//       const response = await axios.get(
//         "http://localhost:5000/api/tracks/recently-played",
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//           withCredentials: true,
//         }
//       );
//       setTracks(response.data.tracks);
//     } catch (error) {
//       console.error("Failed to fetch tracks:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       fetchTracksFromBackend();
//     }
//   }, [token]);

//   return (
//     <div>
//       {isLoading ? (
//         <p> Loading...</p>
//       ) : (
//         <>
//           {tracks.length > 0 ? (
//             <div>
//               <ul>
//                 {tracks.map((track) => (
//                   <li key={track.id}>
//                     <p>
//                       {track.name} by {track.artist}
//                     </p>
//                     <p>
//                       {track.genre
//                         ? `Genre: ${track.genre}`
//                         : "No genre available"}
//                     </p>
//                     <p>
//                       Played at: {new Date(track.played_at).toLocaleString()}
//                     </p>
//                     <p>
//                       Track length: {Math.floor(track.track_length / 60000)}:
//                       {Math.floor((track.track_length % 60000) / 1000)
//                         .toString()
//                         .padStart(2, "0")}{" "}
//                       minutes
//                     </p>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ) : (
//             <p>No tracks found. Please try again later.</p>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// export default Tracks;

// const [tracks, setTracks] = React.useState([]);

// React.useEffect(() => {
//   fetch("/api/recently-played")
//     .then((res) => res.json())
//     .then((data) => setTracks(data));
// }, []);

// return (
//   <div>
//     {tracks.map((track) => (
//       <div key={track.id}>
//         <h2>{track.name}</h2>
//         <p>Artist: {track.artist}</p>
//         <p>Played At: {track.playedAt}</p>
//       </div>
//     ))}
//   </div>
// );

// import axios from "axios";
// import { useState, useEffect } from "react";
// import "./Tracks.css";

// type Track = {
//   id: string;
//   name: string;
//   artists: { name: string }[];
//   duration_ms: number;
// };

// type TracksProps = {
//   token: string;
// };

// function Tracks({ token }: TracksProps) {
//   const [tracks, setTracks] = useState<Track[]>([]);
//   const [genres, setGenres] = useState<[string, number][]>([]);
//   const [isLoading, setIsLoading] = useState(false);

//   const displayTracksLimit = 10;
//   const calculateGenresLimit = 50;

//   const fetchData = async (
//     type: "tracks" | "artists",
//     timeRange: string,
//     limit: number
//   ) => {
//     if (!token) return;

//     const url = `https://api.spotify.com/v1/me/top/${type}?time_range=${timeRange}&limit=${limit}&offset=0`;

//     try {
//       const response = await axios.get(url, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (type === "tracks") {
//         setTracks(response.data.items as Track[]);
//       } else if (type === "artists") {
//         const allGenres = response.data.items.flatMap(
//           (artist: { genres: string[] }) => artist.genres
//         );

//         const genreCounts: Record<string, number> = {};

//         allGenres.forEach((genre: string) => {
//           const words = genre.toLowerCase().split(" ");
//           words.forEach((word: string) => {
//             genreCounts[word] = (genreCounts[word] || 0) + 1;
//           });
//         });

//         const sortedGenres = Object.entries(genreCounts).sort(
//           (a, b) => b[1] - a[1]
//         );
//         setGenres(sortedGenres);
//       }
//     } catch (error) {
//       console.error("Error fetching top tracks:", error);
//     }
//   };

//   const fetchAll = async (timeRange: string) => {
//     setIsLoading(true);
//     try {
//       await Promise.all([
//         fetchData("tracks", timeRange, displayTracksLimit),
//         fetchData("artists", timeRange, calculateGenresLimit),
//       ]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const calculateTotalTime = () => {
//     const totalMilliseconds = tracks.reduce(
//       (acc, track) => acc + track.duration_ms,
//       0
//     );
//     const totalSeconds = Math.floor(totalMilliseconds / 1000);
//     const totalMinutes = Math.floor(totalSeconds / 60);
//     const totalHours = Math.floor(totalMinutes / 60);
//     const minutesRemaining = totalMinutes % 60;

//     return `${totalHours} hrs ${minutesRemaining} min`;
//   };

//   return (
//     <div>
//       {!isLoading && (
//         <div>
//           <button onClick={() => fetchAll("short_term")}>
//             Hent data fra de siste 4 ukene
//           </button>
//           <button onClick={() => fetchAll("medium_term")}>
//             Hent data fra de siste 6 månedene
//           </button>
//           <button onClick={() => fetchAll("long_term")}>
//             Hent data fra det siste året
//           </button>
//         </div>
//       )}

//       {tracks.length > 0 && (
//         <div>
//           <ol>
//             {tracks.map((track) => (
//               <li key={track.id}>
//                 {track.name} by {track.artists[0].name}
//               </li>
//             ))}
//           </ol>
//           <div>
//             <strong>Total time: </strong>
//             {calculateTotalTime()}
//           </div>
//         </div>
//       )}

//       {genres.length > 0 && (
//         <ol>
//           {genres.slice(0, 5).map(([word, count]) => (
//             <li key={word}>
//               {word}: {count}
//             </li>
//           ))}
//         </ol>
//       )}

//       {isLoading && (
//         <button onClick={() => setIsLoading(false)}> Reset </button>
//       )}
//     </div>
//   );
// }

// export default Tracks;
