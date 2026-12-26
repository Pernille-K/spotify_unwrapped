import { pool } from "./index";

export const saveTokensToDb = async (
  userId: string,
  accessToken: string,
  refreshToken: string,
  expiresAt: number
) => {
  const query = `
    INSERT INTO user_tokens (user_id, access_token, refresh_token, expires_at)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (user_id) DO UPDATE
    SET access_token = $2, refresh_token = $3, expires_at = $4, updated_at = CURRENT_TIMESTAMP;
  `;

  await pool.query(query, [userId, accessToken, refreshToken, expiresAt]);
};

export const fetchTokensFromDb = async (userId: string) => {
  const query = `
    SELECT access_token, refresh_token, expires_at 
    FROM user_tokens 
    WHERE user_id = $1;
  `;

  const result = await pool.query(query, [userId]);

  if (result.rows.length === 0) {
    throw new Error(`No tokens found for user: ${userId}`);
  }

  return result.rows[0];
};
