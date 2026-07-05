import { log } from 'console';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function extractJobInfo(jobPost: string) {
  const prompt = `Extract the following fields from this job posting and return them as a valid JSON object with double quotes:

{
  "job_title": "",
  "discipline": "",
  "company": "",
  "vision": "",
  "location": "",
  "job_type": "",
  "job_description": "",
  "skills": [],
  "qualifications": "",
  "desired_qualifications": "",
  "contact_email": "",
  "contact_email_subject": ""
}

Here is the job post:
""" 
${jobPost}
"""`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
  });
  console.log (" aqui :"+completion.choices[0].message.content );

  return JSON.parse(completion.choices[0].message.content || '{}');
}

export async function generateTailoredResume(resume: any, jobData: any) {
  const prompt = `
You are a resume tailoring agent. Here's the resume: ${JSON.stringify(resume)}
Here's the job data: ${JSON.stringify(jobData)}

Generate a tailored resume and cover letter that aligns with the job.
`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
  });

  return completion.choices[0].message.content;
}
