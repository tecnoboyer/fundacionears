'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function PlatformPage() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);

useEffect(() => {
  const hasSession = document.cookie.includes('session_token');
  setIsLoggedIn(hasSession);

  const fetchUserName = async () => {
    try {
      console.log("before fetching api/session");
      const res = await fetch('/api/session', { credentials: 'include' }); // ✅ include cookies
      if (res.ok) {
        const data = await res.json();
        console.log("Session response:", data); // ✅ helpful debug
        setUserName(`${data.first_name} (${data.email})`);
        console.log ('username in UI', userName);
      } else {
        console.error("Session fetch failed:", res.status);
      }
    } catch (err) {
      console.error('Error fetching user name:', err);
    }
  };

  if (hasSession) {
    fetchUserName();
  }
}, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
      window.location.href = '/'; 
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-gray-100 fixed w-full z-50 top-0 shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Brand Logo */}
          <Link href="/" className="flex flex-col">
            <span className="text-xl font-bold text-gray-800">Redainess</span>
            <span className="text-sm text-gray-500">A place that uses AI to assist your career thrive</span>
          </Link>

          {/* Right Side Navigation */}
          <div className="flex items-center space-x-4">
            {/* Dropdown Menu */}
            <div className="relative">
              <button 
                onClick={toggleDropdown}
                className="flex items-center gap-1 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300 transition-colors"
                aria-haspopup="true"
                aria-expanded={isDropdownOpen}
              >
                {userName || 'Account'}
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-4 w-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} 
                  viewBox="0 0 20 20" 
                  fill="currentColor"
                >
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>

              {/* Dropdown Content */}
              {isDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 bg-white shadow-lg rounded-md w-48 z-50 border border-gray-200 divide-y divide-gray-100"
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <Link 
                    href="/platform/profile" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Profile
                  </Link>
                  <Link 
                    href="/platform/resume" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Edit Resume
                  </Link>
                  <Link 
                    href="/platform/settings" 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Settings
                  </Link>
                </div>
              )}
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors flex items-center gap-1"
            >
              Sign Out
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex pt-20">
        {/* Sidebar */}
        <aside className="w-64 p-6 bg-gray-50 border-r min-h-screen">
          <h4 className="text-lg font-semibold mb-4">Recent Articles</h4>
          <ul className="text-sm space-y-2">
            <li><a href="#article-beat-ats" className="text-blue-700 hover:underline">Tips to Beat the ATS</a></li>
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
        
        {/* Main Content Area */}
        <main className="flex-1 p-8">
          <div className="flex justify-end space-x-4 mb-6">
            <button
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
              onClick={() => router.push('/platform/generate')}
            >
              Generate
            </button>
            <button
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded transition-colors"
              onClick={() => router.push('/platform/follow-up')}
            >
              Follow Up
            </button>
          </div>

          <section className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Welcome to Your Career Toolkit</h1>
            <p className="text-lg text-gray-700">
              This section empowers you to use AI for tailoring job applications intelligently.
            </p>

            <div>
              <h2 className="text-xl font-semibold text-green-700">Generate</h2>
              <p className="text-gray-600">
                Paste your job posting into a form (revealed when clicking "Generate"). Our AI will analyze it and create a
                customized resume and cover letter aligned with the role's requirements.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-indigo-700">Follow Up</h2>
              <p className="text-gray-600">
                This feature will help you craft follow-up emails and reminders to maximize your chances of getting noticed.
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
