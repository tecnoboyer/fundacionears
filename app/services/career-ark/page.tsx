'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function CareerArkPage() {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-gradient-to-b from-ark-blue to-new-earth text-white py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Career Ark</h1>
        <p className="text-xl max-w-3xl mx-auto">
          Navigate the flood of job market uncertainty with AI-enhanced career strategies.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
          <a
            href="/login"
            className="inline-block bg-ark-blue text-white px-6 py-2 rounded-lg hover:bg-new-earth transition"
          >
            Log In
          </a>

        <Link
          href="/register"
          className="inline-block bg-white text-ark-blue border border-ark-blue px-6 py-2 rounded-lg hover:bg-gray-100 transition"
        >
          Let's AI your job hunt
        </Link>

        </div>


      </div>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="md:w-64 bg-gray-100 p-6 border-r">
          <h2 className="font-bold text-lg mb-4">Recent Articles</h2>
          <ul className="space-y-2 text-sm text-ark-blue">
            <li><a href="#article1" className="hover:underline">..next articles</a></li>
            <li><a href="#article2" className="hover:underline">Where ATS are looking for skills</a></li>
            <li><a href="#article3" className="hover:underline">Important Metadata</a></li>
            <li><a href="#article4" className="hover:underline">What if you don't have a Skill</a></li>
          </ul>
          <h2 className="font-bold text-lg mt-6 mb-4">Categories</h2>
          <ul className="space-y-2 text-sm text-ark-blue">
            <li><a href="#resume" className="hover:underline">Resume Writing</a></li>
            <li><a href="#jobsearch" className="hover:underline">Cover Writing</a></li>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <article className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-ark-blue">Tips to Beat the ATS</h2>
            <p className="text-sm text-gray-600 mb-6">Published on March 15, 2025</p>
            <div className="text-center mb-6">
              <Image
                src="/ResumeIntheATS.png"
                alt="ATS Resume Sample"
                width={600}
                height={400}
                className="rounded shadow-md mx-auto"
              />
              <p className="text-xs italic text-gray-500 mt-2">
                How ATS systems evaluate resumes
              </p>
            </div>

            <p className="mb-6">
              Applicant Tracking Systems (ATS) scan resumes for relevant keywords, skills, and qualifications.
              Optimizing your resume for ATS ensures it reaches hiring managers. Here's how:
            </p>

            <section className="bg-gray-50 p-6 rounded-lg space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-2">1. Tailor Your Resume for Each Job</h3>
                <ul className="list-disc list-inside">
                  <li><strong>Use Keywords:</strong> Reflect job description language.</li>
                  <li><strong>Match Skills:</strong> Highlight required qualifications.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">2. Keep It Simple and Clean</h3>
                <ul className="list-disc list-inside">
                  <li><strong>Avoid Graphics and Tables:</strong> Use clean formatting and bullet points.</li>
                  <li><strong>Use Standard Headings:</strong> E.g., 'Experience', 'Education'.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">3. Optimize Your Cover Letter</h3>
                <ul className="list-disc list-inside">
                  <li><strong>Customize It:</strong> Mention specific company and role.</li>
                  <li><strong>Include Keywords:</strong> Reflect terminology from the posting.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">4. Focus on Achievements</h3>
                <ul className="list-disc list-inside">
                  <li><strong>Quantify Your Impact:</strong> E.g., 'Increased sales by 25%'.</li>
                  <li><strong>Be Specific:</strong> Detail how you added value.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">5. Leverage Technology</h3>
                <ul className="list-disc list-inside">
                  <li><strong>Use AI Tools:</strong> Extract keywords and auto-tailor resumes.</li>
                  <li><strong>Test Your Resume:</strong> Try free ATS checkers.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">6. Avoid Common Mistakes</h3>
                <ul className="list-disc list-inside">
                  <li><strong>Typos:</strong> Proofread everything carefully.</li>
                  <li><strong>Generic Applications:</strong> Personalization matters.</li>
                </ul>
              </div>
            </section>
          </article>
        </main>
      </div>
    </div>
  );
}
