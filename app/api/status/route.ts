import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Reports whether the server-side environment variable is set.
// It never returns the value itself.
export async function GET() {
  return NextResponse.json({
    app: "Circle",
    ownerConfigured: Boolean(process.env.CIRCLE_OWNER_NAME),
    nodeEnv: process.env.NODE_ENV,
    time: new Date().toISOString(),
  });
}
