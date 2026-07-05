'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface LoginResponse {
  user?: {
    platform?: string;
  };
  message?: string;
}

export default function LoginPage() {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const router = useRouter();

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data: LoginResponse = await response.json();

      if (response.ok) {
        const platform = data.user?.platform;

        console.log(
          `✅ Login successful for ${username}. Redirecting to: /${platform}`
        );

        setTimeout(() => {
          switch (platform) {
            case 'dashboard':
              router.push('/dashboard');
              break;

            case 'platform':
              router.push('/platform');
              break;

            default:
              router.push('/');
          }
        }, 100);
      } else {
        console.warn(
          '⚠️ Login failed:',
          data.message
        );

        setError(
          data.message ||
            'Login failed. Please check your credentials.'
        );
      }
    } catch (err: unknown) {
      console.error('❌ Login error:', err);

      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-ark-blue to-new-earth flex items-center justify-center">
      <div className="p-8 bg-white rounded-lg shadow-xl text-center w-full max-w-md">
        <h1 className="text-3xl font-bold text-ark-blue mb-6">
          Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-4"
        >
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(
              e: ChangeEvent<HTMLInputElement>
            ) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ark-blue"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(
              e: ChangeEvent<HTMLInputElement>
            ) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ark-blue"
            required
          />

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-ark-blue text-white px-8 py-3 rounded-lg font-medium hover:bg-olive-branch transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? 'Logging in...'
              : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-600">
          Don&apos;t have an account?{' '}
          <Link
            href="/register"
            className="text-ark-blue hover:underline"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}