//migrations db 
// lar meg endre databasen i en fil i prosjektet mitt sånn at hvis ny db så kjøre kommando som python manage migrate og så kjører den hver av disse filene en etter ne og lagrer ting
//kjører når man har endret og lagt til en ny fil
//egentlig bare gjøre dette hele tiden

import axios from "axios";
import { saveTokensToDb } from "../db/tokens";

const refreshAccessToken = async (
  userId: string,
  refreshToken: string
): Promise<string> => {
  try {
    const response = await axios.post(
      "https://accounts.spotify.com/api/token",
      new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
        client_id: process.env.SPOTIFY_CLIENT_ID!,
        client_secret: process.env.SPOTIFY_CLIENT_SECRET!,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const { access_token, expires_in } = response.data;
    const expiresAt = Date.now() + expires_in * 1000;

    await saveTokensToDb(userId, access_token, refreshToken, expiresAt);

    return access_token;
  } catch (error) {
    console.error("Failed to refresh access token:", error);
    throw new Error("Failed to refresh access token");
  }
};

export default refreshAccessToken;
