import { NextResponse } from "next/server";
import { siteData } from "@/lib/site";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const service = typeof body.service === "string" ? body.service.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!fullName || !email || !service || !message) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields before submitting." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      demo: true,
      referenceId: `DEMO-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toISOString(),
      message: siteData.contact.successMessage,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
