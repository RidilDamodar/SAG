import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";

    if (!name || !email || !phone) {
      return NextResponse.json(
        {
          error:
            "Architect/Client name, corporate email, and phone/WhatsApp number are required.",
        },
        { status: 400 }
      );
    }

    const referenceId = `SAG-REF-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        status: "received",
        referenceId,
        submittedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
