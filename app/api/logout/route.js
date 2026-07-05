// app/api/logout/route.js
import { NextResponse } from 'next/server';
import { serialize } from 'cookie';

export async function POST(request) {
  const cookie = serialize('session_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0, // Setting maxAge to 0 immediately expires the cookie
    path: '/',
  });

  const response = NextResponse.json({ message: 'Logged out successfully' }, { status: 200 });
  response.headers.set('Set-Cookie', cookie);
  return response;
}