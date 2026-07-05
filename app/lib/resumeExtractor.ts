import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function extractStructuredResume(resumeText: string): Promise<any> {
  const prompt = `
You are an expert resume parser that extracts detailed information with specific formatting requirements.

Extract ALL available information and return as JSON with this EXACT structure:
{
    "Name": "",
    "Surname": "",
    "Location": "",
    "PostalCode": "",
    "Contact": {
        "Phone": "",
        "Email": "",
        "LinkedIn": ""
    },
    "summary": "",
    "Experience": [
        {
            "position_id": "",
            "Position": "",
            "Company": "",
            "Location": "",
            "Dates": "",
            "Sector": "",
            "Responsibilities": [
                {
                    "activity_id": "position_id.activity_id",
                    "activity": "",
                    "skills": "",
                    "accomplishment": ""
                }
            ]
        }
    ],
    "Education": [{
        "Degree": "",
        "University": "",
        "Canada_validator": ""
}],
    "Certifications": []
}

SPECIAL INSTRUCTIONS:
1. For EACH work experience, include up to 7 key responsibilities with:
   - Specific activity description
   - Technologies/skills used
   - Quantifiable accomplishments
2. For education, include validation if possible
3. Never leave fields empty - use "" if no data
4. Ensure proper JSON formatting

Resume text:
"""
${resumeText}
"""
`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: 'You are a professional resume parser.' },
      { role: 'user', content: prompt },
    ],
    temperature: 0.2,
  });

  const jsonText = response.choices[0].message.content || '';

  try {
    return JSON.parse(jsonText);
  } catch (error) {
    console.error('❌ Failed to parse JSON from OpenAI response:', error);
    console.error('Raw output:', jsonText);
    throw new Error('Failed to parse resume JSON.');
  }
}
