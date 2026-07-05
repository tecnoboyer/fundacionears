// app/api/ai/generate-materials/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { OpenAI } from 'openai';
import { connectToDB } from '../../../lib/mongodb';
import { getSessionFromCookie } from '../../../lib/session';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ─── Types ────────────────────────────────────────────────────────────────────

interface JobInfo {
  job_title: string;
  company: string;
  location: string;
  discipline: string;
  skills: string[];
  job_description: string;
}

interface ResumeDoc {
  extracted_data: Record<string, any>;
  original_text?: string;
  raw_text?: string;
}

interface UserDoc {
  _id: { toString(): string };
  username: string;
  email?: string;
  first_name?: string;
  surname?: string;
  last_name?: string;
  linkedin_link?: string;
  website?: string;
  phone_number?: string;
  slogan?: string;
}

// ─── Route Handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionFromCookie();
    if (!session?.username) {
      return NextResponse.json({ message: 'Unauthorized. Please log in.' }, { status: 401 });
    }

    const { jobPost } = await req.json();
    if (!jobPost) {
      return NextResponse.json({ message: 'Job post is required.' }, { status: 400 });
    }

    const db = (await connectToDB()).db('prayfeed');

    const user = await db.collection('users').findOne({ username: session.username }) as UserDoc | null;
    if (!user) {
      return NextResponse.json({ message: 'User not found.' }, { status: 404 });
    }

    const resume = await db.collection('resume').findOne({ user_id: user._id.toString() }) as ResumeDoc | null;
    if (!resume) {
      return NextResponse.json(
        { message: 'Resume not found. Please upload a resume first.' },
        { status: 404 }
      );
    }

    const jobInfo = await extractJobInformation(jobPost);
    const tailoredResume = await generateTailoredResume(user, resume, jobInfo);

    const generatedMaterials = {
      user_id: user._id.toString(),
      job_post: jobPost,
      job_extraction: jobInfo,
      tailored_resume: tailoredResume,
      created_at: new Date(),
      updated_at: new Date(),
    };

    await db.collection('generated_materials').updateOne(
      { user_id: user._id.toString() },
      { $set: generatedMaterials },
      { upsert: true }
    );

    return NextResponse.json({
      message: 'Resume generated successfully!',
      data: { resume: tailoredResume },
    });

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error generating materials:', message);
    return NextResponse.json(
      { message: 'Failed to generate materials.', error: message },
      { status: 500 }
    );
  }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function stripJsonFences(raw: string): string {
  return raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
}

async function extractJobInformation(jobPost: string): Promise<JobInfo> {
  const prompt = `
Extract the following information from this job posting and return ONLY valid JSON with no extra text.

Job Posting:
${jobPost}

Return this exact JSON shape:
{
  "job_title": "extracted job title",
  "company": "company name",
  "location": "job location",
  "discipline": "field/discipline (e.g., Software Development, Marketing, etc.)",
  "skills": ["skill1", "skill2", "skill3"],
  "job_description": "full job description text"
}`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: 'You extract job information and return only valid JSON.' },
      { role: 'user', content: prompt },
    ],
    temperature: 0.3,
  });

  const raw = stripJsonFences(completion.choices[0].message.content ?? '');

  try {
    return JSON.parse(raw) as JobInfo;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to parse job extraction JSON: ${msg}`);
  }
}

async function generateTailoredResume(
  user: UserDoc,
  resume: ResumeDoc,
  jobInfo: JobInfo
): Promise<Record<string, unknown>> {
  const { extracted_data } = resume;
  const { job_title, job_description, location, company, skills, discipline } = jobInfo;

  const prompt = `
You are a human resource talent acquisition specialist in '${discipline}' based in Canada.
Provide a tailored resume based on my resume data: '${JSON.stringify(extracted_data)}'.
Target this job description: '${job_description}'.

Guidelines:
1. Include at least one Canadian work experience from my resume.
2. Include relevant work experience from the last 10 years that aligns with the job description.
3. The position is '${job_title}' at '${company}' in '${location}'. Do not include the job description as experience.
4. The summary must reflect the company's vision and highlight relevant skills and accomplishments.
5. In Education, include the Canada validator (e.g., "World Education Services validation #XXXXXX").
6. In Skills, include all that match with ${JSON.stringify(skills)} literally.
7. Separate matching_skills from not_matching_skills.
8. Return ONLY valid JSON matching this exact schema:

{
  "Name": "${extracted_data.Name ?? ''}",
  "Location": "${extracted_data.Location ?? ''}",
  "Contact": {
    "Phone": "${user.phone_number ?? ''}",
    "Email": "${user.email ?? user.username}",
    "LinkedIn": "${user.linkedin_link ?? ''}"
  },
  "Skills": ["Skill1", "Skill2"],
  "summary": "Experienced professional with strong background...",
  "Experience": [
    {
      "Position": "Senior Software Engineer",
      "Company": "Warner Brothers",
      "Location": "Georgia Atlanta USA - remote",
      "Dates": "Start Date - End Date",
      "Responsibilities": ["Responsibility1", "Responsibility2"]
    }
  ],
  "Education": {
    "Degree": "Bachelor's degree in Electrical Engineering",
    "University": "Universidad Central de Venezuela",
    "Canada validator": "World Education Services validation #4666941IMM"
  },
  "Certifications": ["Certification1", "Certification2"],
  "TargetPosition": {
    "Position": "${job_title}",
    "Company": "${company}",
    "Location": "${location}",
    "matching_skills": ["SkillThatMatches1"],
    "not_matching_skills": ["SkillThatDoesntMatch1"],
    "AdherenceToVision": "Passion for developing innovative solutions..."
  }
}`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: 'You are a helpful assistant. Return only valid JSON.' },
      { role: 'user', content: prompt },
    ],
    temperature: 0.4,
  });

  const raw = stripJsonFences(completion.choices[0].message.content ?? '');

  try {
    const parsed = JSON.parse(raw);

    // Overwrite contact with verified user data
    parsed.Contact = {
      ...parsed.Contact,
      Email: user.email ?? user.username,
      LinkedIn: user.linkedin_link ?? parsed.Contact?.LinkedIn ?? '',
      Phone: user.phone_number ?? parsed.Contact?.Phone ?? '',
      Website: user.website ?? '',
    };

    return parsed;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to parse resume JSON: ${msg}. Raw content: ${raw}`);
  }
}

async function generateCoverLetter(
  user: UserDoc,
  resume: ResumeDoc,
  jobInfo: JobInfo
): Promise<Record<string, unknown>> {
  const { job_title, job_description, location, company, skills } = jobInfo;
  const fullText = resume.original_text ?? resume.extracted_data?.raw_text ?? 'No resume text available';

  const first_name = user.first_name ?? user.username.split('@')[0];
  const surname    = user.surname ?? user.last_name ?? '';
  const email      = user.email ?? user.username;

  const prompt = `
Act as a human resource recruiter based in Canada. Write a cover letter using:
- My resume: ${fullText}
- Job description: ${job_description}
- Matching skills: ${JSON.stringify(skills)}
- Job location: ${location}
- Company: ${company} (research the company's vision for best matching)
- Position: ${job_title}

Use simple English. Highlight relevant skills and accomplishments. Return ONLY valid JSON:

{
  "Name": "${first_name} ${surname}",
  "Location": "${location}",
  "Contact": {
    "Phone": "${user.phone_number ?? ''}",
    "Email": "${email}",
    "LinkedIn": "${user.linkedin_link ?? ''}",
    "slogan": "${user.slogan ?? ''}",
    "website": "${user.website ?? ''}"
  },
  "TargetPosition": {
    "Position": "${job_title}",
    "HiringManager": "Hiring Manager",
    "Company": "${company}",
    "Location": "${location}",
    "AdherenceToVision": "Professional with 10+ years of experience..."
  },
  "CoverText": "Your tailored cover letter body here."
}`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: 'You are a helpful assistant. Return only valid JSON.' },
      { role: 'user', content: prompt },
    ],
    temperature: 0.4,
  });

  const raw = stripJsonFences(completion.choices[0].message.content ?? '');

  try {
    return JSON.parse(raw);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to parse cover letter JSON: ${msg}. Raw content: ${raw}`);
  }
}