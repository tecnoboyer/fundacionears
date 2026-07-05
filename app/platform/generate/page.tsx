'use client'; 

import { useState } from 'react';
import { useRouter } from 'next/navigation';

// Define the shape of your expected API results to clear internal 'any' issues
interface TargetPosition {
  Position?: string;
  Company?: string;
  HiringManager?: string;
  Location?: string;
  matching_skills?: string[];
  not_matching_skills?: string[];
}

interface ContactInfo {
  Email?: string;
  Phone?: string;
  LinkedIn?: string;
}

interface ApiResponseData {
  message: string;
  data?: {
    resume?: {
      Name?: string;
      Location?: string;
      summary?: string;
      Contact?: ContactInfo;
      TargetPosition?: TargetPosition;
    };
    coverLetter?: {
      Name?: string;
      CoverText?: string;
      Contact?: ContactInfo;
      TargetPosition?: TargetPosition;
    };
  };
}

export default function GeneratePage() {
  const [jobPost, setJobPost] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ApiResponseData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('resume');
  const router = useRouter();

  const handleSubmit = async () => {
    if (!jobPost.trim()) {
      setError('Please paste a job posting');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/ai/generate-materials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobPost }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to generate materials');
      }

      setResult(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const downloadJSON = (data: Record<string, unknown> | undefined, filename: string) => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">AI Resume & Cover Letter Generator</h1>
        <button
          onClick={() => router.push('/platform')}
          className="mb-8 bg-gray-700 text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors duration-200"
        >
          ← Back to Platform
        </button>
        {/* Job Post Input */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Paste Job Posting</h2>
          <textarea
            className="w-full h-80 p-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            value={jobPost}
            onChange={(e) => setJobPost(e.target.value)}
            placeholder="Paste the complete job posting here... Include job title, company, requirements, responsibilities, etc."
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !jobPost.trim()}
            className="mt-4 bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 font-medium"
          >
            {loading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </span>
            ) : (
              'Generate Resume & Cover Letter'
            )}
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-700 font-semibold">Error:</p>
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {result && !error && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-green-700 font-semibold">✅ {result.message}</p>
          </div>
        )}

        {/* Results Display */}
        {result && result.data && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Tab Navigation */}
            <div className="border-b border-gray-200">
              <nav className="flex">
                <button
                  onClick={() => setActiveTab('resume')}
                  className={`px-6 py-3 font-medium text-sm ${
                    activeTab === 'resume'
                      ? 'border-b-2 border-blue-500 text-blue-600 bg-blue-50'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Tailored Resume
                </button>
                <button
                  onClick={() => setActiveTab('cover')}
                  className={`px-6 py-3 font-medium text-sm ${
                    activeTab === 'cover'
                      ? 'border-b-2 border-blue-500 text-blue-600 bg-blue-50'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Cover Letter
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'resume' && result.data.resume && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Tailored Resume</h3>
                    <button
                      onClick={() => downloadJSON(result.data?.resume as unknown as Record<string, unknown>, 'tailored-resume.json')}
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors duration-200"
                    >
                      Download JSON
                    </button>
                  </div>
                  
                  {/* Resume Preview */}
                  <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                    <div>
                      <h4 className="font-semibold text-lg">{result.data.resume.Name}</h4>
                      <p className="text-gray-600">{result.data.resume.Location}</p>
                      <div className="text-sm text-gray-600 mt-1">
                        {result.data.resume.Contact?.Email && <span>{result.data.resume.Contact.Email} • </span>}
                        {result.data.resume.Contact?.Phone && <span>{result.data.resume.Contact.Phone}</span>}
                      </div>
                    </div>

                    {result.data.resume.summary && (
                      <div>
                        <h5 className="font-semibold">Summary</h5>
                        <p className="text-sm text-gray-700">{result.data.resume.summary}</p>
                      </div>
                    )}

                    {result.data.resume.TargetPosition && (
                      <div>
                        <h5 className="font-semibold">Target Position</h5>
                        <p className="text-sm"><strong>Position:</strong> {result.data.resume.TargetPosition.Position}</p>
                        <p className="text-sm"><strong>Company:</strong> {result.data.resume.TargetPosition.Company}</p>
                        <div className="mt-2">
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded mr-2">
                            Matching Skills: {result.data.resume.TargetPosition.matching_skills?.length || 0}
                          </span>
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                            Skills to Develop: {result.data.resume.TargetPosition.not_matching_skills?.length || 0}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'cover' && result.data.coverLetter && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Cover Letter</h3>
                    <button
                      onClick={() => downloadJSON(result.data?.coverLetter as unknown as Record<string, unknown>, 'cover-letter.json')}
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors duration-200"
                    >
                      Download JSON
                    </button>
                  </div>

                  {/* Cover Letter Preview */}
                  <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                    <div className="text-right text-sm text-gray-600">
                      <div>{result.data.coverLetter.Contact?.Email}</div>
                      {result.data.coverLetter.Contact?.Phone && <div>{result.data.coverLetter.Contact.Phone}</div>}
                      {result.data.coverLetter.Contact?.LinkedIn && <div>{result.data.coverLetter.Contact.LinkedIn}</div>}
                    </div>

                    <div>
                      <p className="text-sm text-gray-600">
                        {result.data.coverLetter.TargetPosition?.HiringManager || 'Hiring Manager'}<br />
                        {result.data.coverLetter.TargetPosition?.Company}<br />
                        {result.data.coverLetter.TargetPosition?.Location}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium">
                        Re: {result.data.coverLetter.TargetPosition?.Position} Position
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                        {result.data.coverLetter.CoverText}
                      </p>
                    </div>

                    <div className="text-sm">
                      <p>Sincerely,</p>
                      <p className="font-medium">{result.data.coverLetter.Name}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}