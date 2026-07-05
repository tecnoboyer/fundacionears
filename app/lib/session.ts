 // app/lib/session.ts

import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

interface SessionPayload {
  username: string;
  platform: string;
}

/**
 * Retrieves the user ID from cookies
 */
export async function getUserIdFromSession(): Promise<string | null> {
  try {
    const cookieStore = await cookies();

    const userId = cookieStore.get('userId')?.value;

    return userId ?? null;
  } catch (error) {
    console.error('Failed to retrieve userId from session:', error);

    return null;
  }
}

/**
 * Retrieves and decodes the session token
 */
export async function getSessionFromCookie(): Promise<SessionPayload | null> {
  try {
    const cookieStore = await cookies();

    const sessionToken =
      cookieStore.get('session_token')?.value;

    if (!sessionToken) {
      return null;
    }

    const decoded = JSON.parse(
      Buffer.from(sessionToken, 'base64').toString('utf-8')
    ) as SessionPayload;

    return {
      username: decoded.username,
      platform: decoded.platform,
    };
  } catch (error) {
    console.error(
      'Failed to decode session token:',
      error
    );

    return null;
  }
}

/**
 * Standardized unauthorized response
 */
export function createUnauthorizedResponse(
  message: string = 'Unauthorized. Please log in.'
) {
  return NextResponse.json(
    { message },
    { status: 401 }
  );
}