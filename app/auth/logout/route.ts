import { cookies } from "next/headers";
import { NextResponse, NextRequest } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/utils/getAuthenticatedUser';

export async function GET(req: NextRequest) {
     const cookieStore = await cookies()
cookieStore.delete(SESSION_COOKIE_NAME);

NextResponse.redirect(new URL('/', req.url))
}
