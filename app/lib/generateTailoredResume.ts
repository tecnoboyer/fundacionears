import { OpenAI } from 'openai';
import { connectToDB } from './mongodb';
import { ObjectId } from 'mongodb';
import fs from 'fs/promises';
import path from 'path';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateTailoredResume(userId: string) {
  console.log ('entering generateTailoredResume');
  const db = (await connectToDB()).db('prayfeed');

  const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });
  if (!user) throw new Error('User not found');

  const resume = await db.collection('resume').findOne({ user_id: userId });
  if (!resume || !resume.extracted_data) throw new Error('Extracted resume data not found');

  const extracted = resume.extracted_data;
  const job = resume.job_description || {}; // Optional job-specific fields

  const { job_title, job_description, location, company, skills, discipline } = job;

  const fullText = resume.original_text || 'No resume text available'; // Assuming you stored the raw resume text

  const prompt = `
You are a Canadian HR specialist in '${discipline}'. Create a tailored resume using the candidate's resume:

"${fullText}"

Target Job:
- Title: ${job_title}
- Company: ${company}
- Location: ${location}
- Description: ${job_description}

Follow these rules:
1. Prioritize Canadian experience (state if missing).
2. Include relevant last-10-year roles.
3. Tailor to ${job_title} role at ${company}.
4. In "summary", align with company vision and emphasize relevant skills.
5. In Education, include Canadian validation if present.
6. In Skills, categorize as "matching_skills" and "not_matching_skills".
7. Output must be valid JSON:
{
  "Name": "John",
  "Location": "City",
  "Contact": {
    "Phone": "...",
    "Email": "...",
    "LinkedIn": "..."
  },
  "Skills": [...],
  "summary": "...",
  "Experience": [...],
  "Education": {...},
  "Certifications": [...],
  "TargetPosition": {
    "Position": "...",
    "Company": "...",
    "Location": "...",
    "matching_skills": [...],
    "not_matching_skills": [...],
    "AdherenceToVision": "..."
  }
}
`;
console.log (' prompt to analyze :',prompt);

  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.4
  });

  let content = completion.choices[0].message.content || '';
  content = content.trim().replace(/^```json/, '').replace(/```$/, '');

  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch (err) {
    throw new Error(`JSON parsing failed: ${err}. Raw content: ${content}`);
  }

  // Optional: Add contact data from DB
  parsed.Contact = {
    ...parsed.Contact,
    Email: user.email,
    Website: user.website || ''
  };

  // Persist tailored resume
  await db.collection('resume').updateOne(
    { user_id: userId },
    { $set: { tailored_resume: parsed } },
    { upsert: true }
  );

  return parsed;
}
