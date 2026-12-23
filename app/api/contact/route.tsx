import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // 1. Check karein koi field khali na ho
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "fill the field" },
        { status: 400 }
      );
    }

    // 2. Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "smoething wrong ,try again" },
        { status: 400 }
      );
    }

    // Valid data console mein show karein
    console.log("Valid Contact Form Submission:", { name, email, message });

    return NextResponse.json(
      { success: true, message: "Message successfully send." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { error: "Server error, try agian" },
      { status: 500 }
    );
  }
}
