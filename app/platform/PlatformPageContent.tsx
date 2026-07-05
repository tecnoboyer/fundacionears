// app/platform/PlatformPageContent.tsx
'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function PlatformPageContent() {
  return (
    <div className="bg-white min-h-screen">
      {/* Navigation */}
      <nav className="bg-gray-100 fixed w-full z-50 top-0 shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/">
            <span className="text-xl font-bold text-gray-800">SmartApplying</span>
          </Link>
          <div className="space-x-4">
            <Link href="/login" className="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">Login</Link>
            <Link href="/register" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Sign Up</Link>
          </div>
        </div>
      </nav>

      <div className="flex pt-20">
        {/* Sidebar */}
        <aside className="w-64 p-6 bg-gray-50 border-r min-h-screen">
          <h4 className="text-lg font-semibold mb-4">Recent Articles</h4>
          <ul className="text-sm space-y-2">
            <li><a href="#article1" className="text-blue-700 hover:underline">..next articles</a></li>
            <li><a href="#article2" className="text-blue-700 hover:underline">Where ATS are looking for skills</a></li>
            <li><a href="#article3" className="text-blue-700 hover:underline">Important Metadata</a></li>
            <li><a href="#article4" className="text-blue-700 hover:underline">What if you don't have a Skill</a></li>
          </ul>

          <h4 className="text-lg font-semibold mt-6 mb-4">Categories</h4>
          <ul className="text-sm space-y-2">
            <li><a href="#resume" className="text-blue-700 hover:underline">Resume Writing</a></li>
            <li><a href="#jobsearch" className="text-blue-700 hover:underline">Cover Writing</a></li>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <article className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-ark-blue">Tips to Beat the ATS</h2>
            <p className="text-sm text-gray-500 mb-4">Published on March 15, 2025</p>

            <div className="text-center my-6">
              <Image
                src="/assets/ResumeIntheATS.png"
                alt="ATS Resume Sample"
                width={600}
                height={400}
                className="rounded shadow-md mx-auto"
              />
              <p className="text-xs italic text-gray-500 mt-2">How ATS systems evaluate resumes</p>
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
