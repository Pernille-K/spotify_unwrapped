import { addTrack, trackExists } from "../db/track";
import { fetchArtistGenres, fetchRecentlyPlayedTracks } from "./spotify";

const fetchAndSaveRecentlyPlayedTracks = async (accessToken: string) => {
  const tracks = await fetchRecentlyPlayedTracks(accessToken);

  for (const item of tracks) {
    try {
       const trackId = item.track.id;
      const playedAt = item.played_at; // Spotify's exact timestamp
      if (!trackId || !playedAt) continue; // Skip if essential data is missing
      if (await trackExists(trackId, playedAt)) continue; // Skip if this exact play of song was already synced earlier

      const name = item.track.name;
      const artistName = item.track.artists[0]?.name;
      const artistId = item.track.artists[0]?.id;
      const trackLength = item.track.duration_ms;
     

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