import axios from "axios";

export const fetchRecentlyPlayedTracks = async (accessToken: string) => {
  const response = await axios.get(
    "https://api.spotify.com/v1/me/player/recently-played?limit=50",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  return response.data.items;
};

export const fetchArtistGenres = async (
  accessToken: string,
  artistId: string
) => {
  const response = await axios.get(
    `https://api.spotify.com/v1/artists/${artistId}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  return response.data.genres;
};