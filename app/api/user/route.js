// app/api/user/route.js
import { NextResponse } from 'next/server';

export async function GET(request) {
  const cookie = request.headers.get("cookie");
  const sessionToken = cookie?.match(/session_token=([^;]+)/)?.[1];

  if (!sessionToken) {
    return NextResponse.json({ message: "No session" }, { status: 401 });
  }

  try {
    const decoded = Buffer.from(sessionToken, 'base64').toString('utf-8');
    const user = JSON.parse(decoded);
    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ message: "Invalid session token" }, { status: 401 });
  }
}
