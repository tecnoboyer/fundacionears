// app/api/user/route.js
import { NextResponse } from 'next/server';
import { serialize } from 'cookie';
import clientPromise from '../../lib/mongodb';


export async function POST(request) {
  try {
    const { username, password } = await request.json();
    const client = await clientPromise;
    const db = client.db('prayfeed'); // or db('your-db-name') if not specified in URI

    // Find user in MongoDB
    const user = await db.collection('users').findOne({ username });

    if (user && user.password === password) {
      // If user exists and password matches
      const tokenPayload = {
        username: user.username,
        platform: user.platform,
      };

      const token = Buffer.from(JSON.stringify(tokenPayload)).toString('base64');

      const cookie = serialize('session_token', token, {
        httpOnly: true,
        secure: false, // change to true in production
        sameSite: 'lax',
        maxAge: 60 * 60 * 24,
        path: '/',
      });

      const response = NextResponse.json({ message: 'Login successful', user: tokenPayload }, { status: 200 });
      response.headers.set('Set-Cookie', cookie);
      return response;
    }

    return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
