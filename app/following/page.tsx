'use client';

import { useState, useEffect } from 'react';

interface FollowUp {
  note: string;
  date: string;
  status?: string;
}

interface Job {
  requisitionId: string;
  title: string;
  area: string;
  status?: string;
  date: string;
  department?: string;
  contract?: string;
  link?: string;
  followUp?: FollowUp[];
}

interface FollowUpData {
  note: string;
  date: string;
  status: string;
}

export default function JobFollowUpPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [followUpNote, setFollowUpNote] = useState<string>('');
  const [filterArea, setFilterArea] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('date');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async (): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/jobs/follow-up', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch job applications');
      }

      setJobs(data.jobs || []);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred'
      );
    } finally {
      setLoading(false);
    }
  };

  const updateFollowUp = async (
    jobId: string,
    followUpData: FollowUpData
  ): Promise<void> => {
    try {
      const response = await fetch('/api/jobs/follow-up', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobId,
          followUpData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update follow-up');
      }

      await fetchJobs();

      setSelectedJob(null);
      setFollowUpNote('');
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to update follow-up'
      );

      throw err;
    }
  };

  const handleFollowUpSubmit = async (): Promise<void> => {
    if (!selectedJob || !followUpNote.trim()) {
      setError('Please select a job and enter a follow-up note');
      return;
    }

    try {
      await updateFollowUp(selectedJob.requisitionId, {
        note: followUpNote,
        date: new Date().toISOString(),
        status: 'followed_up',
      });
    } catch {
      // Error already handled
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'submitted':
        return 'bg-blue-100 text-blue-800';

      case 'followed_up':
        return 'bg-green-100 text-green-800';

      case 'interview':
        return 'bg-purple-100 text-purple-800';

      case 'rejected':
        return 'bg-red-100 text-red-800';

      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDaysSinceApplication = (dateString: string): number => {
    const applicationDate = new Date(dateString);
    const today = new Date();

    const diffTime = Math.abs(
      today.getTime() - applicationDate.getTime()
    );

    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  // rest of component...
}