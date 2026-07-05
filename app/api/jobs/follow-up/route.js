// app/api/jobs/follow-up/route.js
import { NextResponse } from 'next/server';
import clientPromise from '../../../lib/mongodb';

// GET - Fetch all job applications
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('prayfeed'); // Correctly access the .db() method on the client
    const jobs = await db.collection('job_applications').find({}).toArray();

    return NextResponse.json({
      success: true,
      message: 'Job applications retrieved successfully',
      jobs: jobs
    });
  } catch (error) {
    console.error('Error fetching job applications:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch job applications',
        error: error.message
      },
      { status: 500 }
    );
  }
}

// POST - Create new job application
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      requisitionId,
      title,
      link,
      date,
      area,
      department,
      contract,
      status = 'submitted'
    } = body;

    // Validation
    if (!requisitionId || !title || !link || !date || !area) {
      return NextResponse.json(
        {
          success: false,
          message: 'Missing required fields: requisitionId, title, link, date, area'
        },
        { status: 400 }
      );
    }

    const newJob = {
      requisitionId,
      title,
      link,
      date,
      area,
      department: department || area,
      contract: contract || null,
      status,
      submitted: true,
      followUp: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const client = await connectToDB();
    const db = client.db('prayfeed'); // ⚠️ Replace with your actual database name
    const result = await db.collection('job_applications').insertOne(newJob);

    return NextResponse.json({
      success: true,
      message: 'Job application created successfully',
      job: newJob
    });
  } catch (error) {
    console.error('Error creating job application:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to create job application',
        error: error.message
      },
      { status: 500 }
    );
  }
}


// PUT - Update job application (mainly for follow-ups)
export async function PUT(request) {
  try {
    const body = await request.json();
    const { jobId, followUpData, status } = body;

    if (!jobId) {
      return NextResponse.json(
        {
          success: false,
          message: 'Job ID is required'
        },
        { status: 400 }
      );
    }
    
    // Connect to the database
    const client = await clientPromise;
    const db = client.db('prayfeed');
    
    // This is the correct and only declaration of 'job'
    const job = await db.collection('job_applications').findOne({ requisitionId: jobId });

    if (!job) {
      return NextResponse.json(
        {
          success: false,
          message: 'Job application not found'
        },
        { status: 404 }
      );
    }

    // Update follow-up data if provided
    if (followUpData) {
      const followUpEntry = {
        date: followUpData.date || new Date().toISOString(),
        note: followUpData.note,
        status: followUpData.status || 'followed_up',
        createdAt: new Date().toISOString()
      };
      
      job.followUp = job.followUp || [];
      job.followUp.push(followUpEntry);
    }

    // Update status if provided
    if (status) {
      job.status = status;
    }

    job.updatedAt = new Date().toISOString();

    const result = await db.collection('job_applications').updateOne(
      { requisitionId: jobId },
      { 
        $set: { 
          followUp: job.followUp, 
          status: job.status, 
          updatedAt: job.updatedAt 
        } 
      }
    );

    return NextResponse.json({
      success: true,
      message: 'Job application updated successfully',
      job: job
    });
  } catch (error) {
    console.error('Error updating job application:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to update job application',
        error: error.message
      },
      { status: 500 }
    );
  }
}

// DELETE - Delete job application
export async function DELETE(request) {
  try {
    const url = new URL(request.url);
    const jobId = url.searchParams.get('jobId');

    if (!jobId) {
      return NextResponse.json(
        {
          success: false,
          message: 'Job ID is required'
        },
        { status: 400 }
      );
    }
    
    const client = await connectToDB();
    const db = client.db('prayfeed'); // ⚠️ Replace with your actual database name

    const result = await db.collection('job_applications').deleteOne({ requisitionId: jobId });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Job application not found'
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Job application deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting job application:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to delete job application',
        error: error.message
      },
      { status: 500 }
    );
  }
}