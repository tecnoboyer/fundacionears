// app/api/jobs/init/route.js
import { NextResponse } from 'next/server';
import clientPromise from '../../../lib/mongodb';

// Initial data to seed the collection
const initialJobs = [
  {
    requisitionId: '232789',
    title: 'Software Developer (React)',
    link: 'https://jobs.scotiabank.com/job/Toronto-Software-Developer-%28React%29-ON-M5A3X5/594674917/?feedId=354060&utm_source=LinkedInJobPostings&utm_campaign=ScotiaBank_Linkedin',
    date: '2025-08-07',
    area: 'Technology',
    submitted: true,
    department: 'Technology',
    contract: null,
    status: 'submitted',
    followUp: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    requisitionId: '229598',
    title: 'Lead Software Engineer (Capital Markets Technology)',
    link: 'https://jobs.scotiabank.com/job/Toronto-Lead-Software-Engineer-%28Capital-Markets-Technology%29-ON-M5H4A6/593796617/',
    date: '2025-08-05',
    area: 'Technology',
    submitted: true,
    department: 'Technology',
    contract: null,
    status: 'submitted',
    followUp: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    requisitionId: '229599',
    title: 'FULL STACK SOFTWARE ENGINEER',
    link: 'https://jobs.scotiabank.com/job/Toronto-Full-Stack-Software-Engineer-ON-M5H4A6/593794817/',
    date: '2025-08-05',
    area: 'Technology',
    submitted: true,
    department: 'Technology',
    contract: null,
    status: 'submitted',
    followUp: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    requisitionId: '230407',
    title: 'Manager, Model Quality – Retail & Small Business (21-Month Contract)',
    link: 'https://jobs.scotiabank.com/job/Toronto-Manager%2C-Model-Quality-Retail-&-Small-Business-%2821-Month-Contract%29-ON-M5H-1H1/593814017/#:~:text=21M%20Contract',
    date: '2025-08-06',
    area: 'Retail & Small Business',
    submitted: '2025-08-18',
    department: 'Retail & Small Business Model Operations',
    contract: '21 month',
    status: 'submitted',
    followUp: [
      {
        date: '2025-08-20',
        note: 'This role is part of Scotiabank\'s Retail & Small Business model operations team, ensuring the quality and testing of hundreds of predictive models (including AI/ML models) used in risk management. The position requires technical skills (Python, R, SQL, etc.) and a deep understanding of model testing and data processes. 6 months.',
        status: 'research_completed',
        createdAt: new Date().toISOString()
      }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// POST - Force initialize the job applications collection
export async function POST() {
  try {
    console.log('Force initialization request received');
    const client = await clientPromise;
    console.log('Connected to MongoDB client');
    const db = client.db('prayfeed');
    console.log('Connected to prayfeed database');
    
    const collection = db.collection('job_applications');
    
    // Get current count
    const currentCount = await collection.countDocuments();
    console.log(`Current documents in collection: ${currentCount}`);
    
    // Clear existing data if any (optional - remove this if you want to keep existing data)
    if (currentCount > 0) {
      console.log('Clearing existing documents...');
      await collection.deleteMany({});
    }
    
    // Insert the initial data
    console.log('Inserting initial job data...');
    const result = await collection.insertMany(initialJobs);
    
    console.log(`Successfully inserted ${result.insertedCount} documents`);
    console.log('Inserted IDs:', Object.values(result.insertedIds));
    
    // Verify insertion
    const finalCount = await collection.countDocuments();
    const allJobs = await collection.find({}).toArray();
    
    return NextResponse.json({
      success: true,
      message: `Successfully initialized job_applications collection`,
      details: {
        documentsInserted: result.insertedCount,
        totalDocuments: finalCount,
        insertedIds: Object.values(result.insertedIds)
      },
      jobs: allJobs
    });
    
  } catch (error) {
    console.error('Error during force initialization:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to initialize job applications collection',
        error: error.message,
        stack: error.stack
      },
      { status: 500 }
    );
  }
}

// GET - Check collection status
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('prayfeed');
    const collection = db.collection('job_applications');
    
    const count = await collection.countDocuments();
    const jobs = await collection.find({}).limit(5).toArray(); // Get first 5 for preview
    
    return NextResponse.json({
      success: true,
      message: 'Collection status retrieved',
      status: {
        collectionExists: count > 0,
        documentCount: count,
        sampleJobs: jobs
      }
    });
  } catch (error) {
    console.error('Error checking collection status:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to check collection status',
        error: error.message
      },
      { status: 500 }
    );
  }
}