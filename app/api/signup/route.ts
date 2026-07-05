// app/api/signup/route.ts

import { NextResponse } from 'next/server';
import { connectToDB } from '../../lib/mongodb';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { mkdirSync, existsSync, readFileSync } from 'fs';
import { extractStructuredResume } from '../../lib/resumeExtractor';
import { v4 as uuidv4 } from 'uuid';
import pdfParse from 'pdf-parse';

// No need for config export in App Router — it's Pages Router only

export async function POST(req: Request) {
  try {
    const db = (await connectToDB()).db('prayfeed');

    // ✅ Use native formData() instead of formidable (App Router compatible)
    const formData = await req.formData();

    const first_name   = formData.get('first_name') as string;
    const password     = formData.get('password') as string;   // ✅ fixed — no more self-reference
    const surname      = formData.get('surname') as string;
    const email        = formData.get('email') as string;
    const slogan       = formData.get('slogan') as string;
    const linkedin_link = formData.get('linkedin_link') as string;
    const website      = formData.get('website') as string;
    const phone_number = formData.get('phone_number') as string;
    const file         = formData.get('resume') as File;

    if (!file) {
      return NextResponse.json({ message: 'No resume file provided.' }, { status: 400 });
    }

    // Save uploaded file
    const uploadDir = './public/uploads';
    if (!existsSync(uploadDir)) mkdirSync(uploadDir, { recursive: true });

    const fileName = `${uuidv4()}-${file.name}`;
    const filePath = join(uploadDir, fileName);

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    await writeFile(filePath, fileBuffer);

    // Parse PDF text
    const parsedPdf = await pdfParse(fileBuffer);  // ✅ reuse buffer, no double-read
    const resumeText = parsedPdf.text;

    // Extract structured resume data
    const extractedResume = await extractStructuredResume(resumeText);

    // Insert into `users` collection
    const username = email;                         // ✅ password already declared above
    const platform = 'platform';

    const existingUser = await db.collection('users').findOne({ username });
    if (existingUser) {
      return NextResponse.json({ message: 'User already exists' }, { status: 400 });
    }

    const userResult = await db.collection('users').insertOne({ username, password, platform });
    const user_id = userResult.insertedId.toString();

    // Insert into `customer`
    await db.collection('customer').insertOne({
      user_id,
      first_name,
      surname,
      email,
      slogan,
      linkedin_link,
      website,
      phone_number,
      resume_data_path: filePath.replace('public', ''),
      credit: 0,
      created_at: new Date(),
      updated_at: new Date(),
    });

    // Store extracted resume
    await db.collection('resume').insertOne({
      user_id,
      extracted_data: extractedResume,
      raw_text: resumeText,
      created_at: new Date(),
    });

    return NextResponse.json({ message: 'User and resume saved successfully.' }, { status: 201 });

  } catch (err) {
    console.error('Registration error:', err);
    return NextResponse.json({ message: 'Registration failed. Internal error.' }, { status: 500 });
  }
}