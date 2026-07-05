import { NextResponse } from "next/server";
import { connectToDB } from "../../../lib/mongodb";

export async function POST(req: Request) {
  try {
    
    const body = await req.json();
    console.log("Form Data received :", body);
    const { db } = await connectToDB();

    const collection = db.collection("webinar_registrations");
    const result = await collection.insertOne({
      ...body,
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true, id: result.insertedId });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ success: false, error: "Database error" }, { status: 500 });
  }
}
