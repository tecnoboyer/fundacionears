// app/api/resume/route.ts
import { connectToDB } from '../../lib/mongodb';
import { NextResponse } from 'next/server';
import { getSessionFromCookie } from '../../lib/session';

export async function GET(req: Request) {
  try {
    const session = await getSessionFromCookie();
    if (!session || !session.username) {
      return NextResponse.json({ message: 'Unauthorized. Please log in.' }, { status: 401 });
    }

    const email = session.username;

    const db = (await connectToDB()).db('prayfeed');

    const user = await db.collection('users').findOne({ username: email });
    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const resume = await db.collection('resume').findOne({ user_id: user._id.toString() });
    if (!resume) {
      return NextResponse.json({ message: 'Resume not found' }, { status: 404 });
    }

    return NextResponse.json({ resume });
  } catch (err) {
    console.error('Error fetching resume:', err);
    return NextResponse.json({ message: 'Failed to fetch resume', error: String(err) }, { status: 500 });
  }
}


// Add at the bottom of app/api/resume/route.ts

export async function PUT(req: Request) {
  try {
    const db = (await connectToDB()).db('prayfeed');
    const body = await req.json();
    const session = await getSessionFromCookie();

    console.log ('session_cavirable : ', session);

    if (!session?.username) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const user = await db.collection('users').findOne({ username: session.username });
    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const updated = await db.collection('resume').updateOne(
      { user_id: user._id.toString() },
      { $set: { extracted_data: body } },
      { upsert: true }
    );

    return NextResponse.json({ message: 'Resume updated', updated });
  } catch (err) {
    console.error('Error updating resume:', err);
    return NextResponse.json({ message: 'Update failed', error: String(err) }, { status: 500 });
  }
}

