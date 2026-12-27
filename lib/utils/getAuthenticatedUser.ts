
import { cookies } from "next/headers";
import crypto from "crypto";

export const SESSION_COOKIE_NAME = "spotify_unwrapped_session";

// Create a signature using HMAC with SHA256 by using a secret key. The resulting data will be a hexadecimal string.
// Attaches the signature to a value and returns it as a string in the format: value.signature
function sign(value: string) {
const secretKey = process.env.SESSION_SECRET || "default-secret-key";
    const signature = crypto.createHmac("sha256", secretKey).update(value).digest("hex");
    return `${value}.${signature}`;
}

export function verify(signedValue: string): string | null {
      const dotIndex = signedValue.lastIndexOf('.');
  if (dotIndex === -1) return null;

const value = signedValue.slice(0, dotIndex);
  const signature = signedValue.slice(dotIndex + 1);
     if (!value || !signature) return null;
   
    const expectedSignature = sign(value);
    const receivedBuf = Buffer.from(signedValue);
    const expectedBuf = Buffer.from(expectedSignature);

    // Check lengths first because timingSafeEqual requires buffers of the same length
    if (receivedBuf.length !== expectedBuf.length) return null;
    return crypto.timingSafeEqual(receivedBuf, expectedBuf) ? value : null;
}

export function createSessionToken(spotifyUserId: string) {
    const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days from now
    return sign(`${spotifyUserId}.${expiresAt}`);
}

export async function getAuthenticatedUser(): Promise<string | null> {
    const cookieStore = await cookies()
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value
    if (!token) return null;

 
    const payload = verify(token)
if (!payload) return null;

const [userId, expiresAt] = payload.split('.');
if (Date.now() > Number(expiresAt)) return null; // Token has expired
return userId;
}