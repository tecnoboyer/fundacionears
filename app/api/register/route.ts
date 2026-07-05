import { NextResponse } from 'next/server';
import { connectToDB } from '../../lib/mongodb';
import { writeFile, readFile } from 'fs/promises';
import { mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { IncomingForm } from 'formidable';
import { extractTextFromFile } from '../../lib/resumeParser';
import { extractStructuredResume } from '../../lib/resumeExtractor';
import { nextRequestToNode } from '../../lib/nextRequestToNode';
import { mkdir } from 'fs/promises';

const uploadDir = join(process.cwd(), 'uploads');

// Ensure the directory exists
if (!existsSync(uploadDir)) {
  await mkdir(uploadDir, { recursive: true });
}

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req: Request) {
  try {
    const nodeReq = nextRequestToNode(req);

    const form = new IncomingForm({ keepExtensions: true, multiples: false });

    const data = await new Promise<{ fields: any; files: any }>((resolve, reject) => {
      form.parse(nodeReq, (err, fields, files) => {
        if (err) reject(err);
        else resolve({ fields, files });
      });
    });

    const { fields, files } = data;

    // Helper function to extract string value from formidable field
    const getFieldValue = (field: any): string => {
      if (Array.isArray(field)) {
        return field[0] || '';
      }
      return field || '';
    };

    // Extract and clean form fields
    const first_name = getFieldValue(fields.first_name);
    const surname = getFieldValue(fields.surname);
    const email = getFieldValue(fields.email);
    const slogan = getFieldValue(fields.slogan);
    const linkedin_link = getFieldValue(fields.linkedin_link);
    const website = getFieldValue(fields.website);
    const phone_number = getFieldValue(fields.phone_number);

    // Validate required fields
    if (!first_name || !surname || !email) {
      return NextResponse.json(
        { message: 'First name, surname, and email are required' }, 
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Please provide a valid email address' }, 
        { status: 400 }
      );
    }

    const file = files.resume;
    const uploadedFile = Array.isArray(file) ? file[0] : file;
    const tempFilePath = uploadedFile.filepath;

    if (!tempFilePath) {
      throw new Error('Uploaded file has no path. Check formidable config.');
    }

    // Add validation for originalFilename
    if (!uploadedFile.originalFilename) {
      throw new Error('Uploaded file has no original filename.');
    }

    const fileName = `${uuidv4()}-${uploadedFile.originalFilename}`;
    const filePath = join(uploadDir, fileName);

    await writeFile(filePath, await readFile(tempFilePath));
    const fileBuffer = await readFile(filePath);

    // Fix: Use uploadedFile.originalFilename instead of file.originalFilename
    const resumeText = await extractTextFromFile(uploadedFile.originalFilename, fileBuffer);
    const extractedResume = await extractStructuredResume(resumeText);

    const db = (await connectToDB()).db('prayfeed');

    const existingUser = await db.collection('users').findOne({ username: email });
    if (existingUser) {
      return NextResponse.json({ message: 'User already exists' }, { status: 400 });
    }

    const userResult = await db.collection('users').insertOne({
      username: email,
      password: 'default123', // Consider hashing this password
      platform: 'platform',
      created_at: new Date(),
    });

    const user_id = userResult.insertedId.toString();

    await db.collection('customer').insertOne({
      user_id,
      first_name: first_name.trim(),
      surname: surname.trim(),
      email: email.trim().toLowerCase(),
      slogan: slogan.trim(),
      linkedin_link: linkedin_link.trim(),
      website: website.trim(),
      phone_number: phone_number.trim(),
      resume_data_path: filePath.replace(process.cwd(), ''), // Store relative path
      credit: 0,
      created_at: new Date(),
      updated_at: new Date(),
    });

    await db.collection('resume').insertOne({
      user_id,
      extracted_data: extractedResume,
      raw_text: resumeText,
      original_filename: uploadedFile.originalFilename, // Fix: Use uploadedFile.originalFilename
      created_at: new Date(),
    });

    return NextResponse.json({ 
      message: 'User and resume saved successfully.',
      user_id: user_id,
      customer_data: {
        first_name,
        surname,
        email: email.toLowerCase(),
      }
    }, { status: 201 });
  } catch (err) {
    console.error('❌ Registration error:', err);
    return NextResponse.json({ message: 'Registration failed.', error: String(err) }, { status: 500 });
  }
}