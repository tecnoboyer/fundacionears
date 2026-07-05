// lib/resumeUtils.ts
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

export async function extractTextFromFile(filename: string, buffer: Buffer): Promise<string> {
  const ext = filename.split('.').pop()?.toLowerCase();

  if (ext === 'pdf') return (await pdfParse(buffer)).text;
  if (ext === 'docx') return (await mammoth.extractRawText({ buffer })).value;

  throw new Error(`Unsupported file type: ${ext}`);
}
