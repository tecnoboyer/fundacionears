import { NextRequest, NextResponse } from 'next/server';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const body = await req.json();
  console.log(`Schedule ID ${id} updated with demand:`, body.product_demand);

  // Simulate database update here (non-persistent for now)
  return NextResponse.json({ success: true });
}