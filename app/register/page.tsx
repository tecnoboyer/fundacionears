'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

// 1. Define the shape of your form fields
interface SignupFormData {
  first_name: string;
  surname: string;
  email: string;
  password?: string; // Included since it's mapped in your input loop
  slogan: string;
  linkedin_link: string;
  website: string;
  phone_number: string;
  resume: File | null;
}

export default function SignupPage() {
  const [formData, setFormData] = useState<SignupFormData>({
    first_name: '',
    surname: '',
    email: '',
    password: '', // Added so the mapping loop safely binds its value
    slogan: '',
    linkedin_link: '',
    website: '',
    phone_number: '',
    resume: null,
  });

  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  // 2. Safely capture the change event with explicit element typing
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    
    if (name === 'resume') {
      if (files && files[0]) {
        setFormData((prev) => ({ ...prev, resume: files[0] }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // 3. Prevent default forms using the FormEvent type wrapper
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      const formPayload = new FormData();
      
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== '') {
          // If it's a File, append the File instance directly, otherwise convert to string
          if (value instanceof File) {
            formPayload.append(key, value);
          } else {
            formPayload.append(key, String(value));
          }
        }
      });

      const response = await fetch('/api/register', {
        method: 'POST',
        body: formPayload,
      });

      const contentType = response.headers.get('content-type');
      const data = contentType?.includes('application/json')
        ? await response.json()
        : { message: await response.text() };

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          try {
            router.push('/login');
          } catch {
            window.location.href = '/login';
          }
        }, 3000);
      } else {
        setError(data.message || `Registration failed. Status: ${response.status}`);
      }
    } catch (err) {
      console.error('Signup error:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-ark-blue to-new-earth flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-ark-blue mb-6">Sign Up</h1>

        {success ? (
          <div className="text-center">
            <p className="text-green-600 text-lg font-medium mb-4">🎉 Registration successful!</p>
            <p className="text-sm text-gray-600">Redirecting you to the login page in 3 seconds...</p>
            <p className="text-xs text-gray-500 mt-2">
              If it doesn't work, <a href="/login" className="text-ark-blue hover:underline">click here</a>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                ['first_name', 'First Name'],
                ['password', 'Password', 'password'],
                ['surname', 'Surname'],
                ['email', 'Email', 'email'],
                ['phone_number', 'Phone Number', 'tel'],
                ['website', 'Website', 'url'],
                ['linkedin_link', 'LinkedIn Profile', 'url'],
                ['slogan', 'Your personal slogan'],
              ].map(([name, placeholder, type = 'text']) => (
                <input
                  key={name}
                  name={name}
                  type={type}
                  placeholder={placeholder}
                  // Force index signature key lookup recognition via keyof assignment
                  value={(formData[name as keyof SignupFormData] as string) || ''}
                  onChange={handleChange}
                  required={name !== 'phone_number' && name !== 'password' && name !== 'website' && name !== 'linkedin_link'}
                  disabled={loading}
                  className="border border-gray-300 rounded px-3 py-2 w-full text-black"
                />
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload Resume (PDF or DOCX)</label>
              <input
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleChange}
                required
                disabled={loading}
                className="block w-full border border-gray-300 rounded-lg px-3 py-2 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-white file:bg-ark-blue hover:file:bg-new-earth"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-ark-blue text-white py-3 rounded-lg font-semibold hover:bg-olive-branch transition disabled:opacity-50"
            >
              {loading ? 'Registering...' : "Let's AI your job hunt"}
            </button>
          </form>
        )}

        {!success && (
          <p className="mt-6 text-sm text-gray-600 text-center">
            Already have an account?{' '}
            <a href="/login" className="text-ark-blue hover:underline">Log in here</a>
          </p>
        )}
      </div>
    </div>
  );
}