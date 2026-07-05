// app/api/session/route.ts
import { NextResponse } from 'next/server';
import { connectToDB } from '@/app/lib/mongodb';
import { getSessionFromCookie } from '@/app/lib/session';

export async function GET() {
  try {
    console.log( "I am in the router session");
    const session = await getSessionFromCookie();
    if (!session?.username) {
      return NextResponse.json({ message: 'Not logged in' }, { status: 401 });
    }

    const db = (await connectToDB()).db('prayfeed');
    const user = await db.collection('customer').findOne({ email: session.username });

    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      first_name: user.first_name,
      surname: user.surname,
      email: user.email,
    });
  } catch (err) {
    console.error('Session route error:', err);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
