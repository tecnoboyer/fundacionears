import { NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import path from 'path';

export async function GET() {
  const filePath = path.join(process.cwd(), 'app/api/data/database.json');
  const file = await readFile(filePath, 'utf-8');
  const data = JSON.parse(file);

  return NextResponse.json(data);
}
