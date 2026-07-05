// pages/api/user/index.js
import clientPromise from '@/lib/mongodb';

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db(); // Default DB from URI
    const users = await db.collection('users').find({}).toArray();
    res.status(200).json(users);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Database error' });
  }
}
