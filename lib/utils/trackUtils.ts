import { addTrack } from "../db/track";
import { fetchArtistGenres, fetchRecentlyPlayedTracks } from "./spotify";

const fetchAndSaveRecentlyPlayedTracks = async (accessToken: string) => {
  const tracks = await fetchRecentlyPlayedTracks(accessToken);

  for (const item of tracks) {
    try {
      const name = item.track.name;
      const artistName = item.track.artists[0]?.name;
      const artistId = item.track.artists[0]?.id;
      const trackLength = item.track.duration_ms;
      const trackId = item.track.id;
      const playedAt = item.played_at; // Spotify's exact timestamp

      const genres = artistId
        ? await fetchArtistGenres(accessToken, artistId)
        : [];

      await addTrack(
        name,
        genres,
        artistName,
        artistId,
        trackId,
        trackLength,
        playedAt
      );
    } catch (error) {
      console.error(`Failed to save track ${item.track.name}: `, error);
    }
  }
};

export default fetchAndSaveRecentlyPlayedTracks;