import { cookies } from "next/headers";
import { NextResponse, NextRequest } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/utils/getAuthenticatedUser';

// This route logs the user out by deleting the session cookie and redirecting them to the home page
export async function GET(req: NextRequest) {
     const cookieStore = await cookies()
cookieStore.delete(SESSION_COOKIE_NAME);

return NextResponse.redirect(new URL('/', req.url))
}
