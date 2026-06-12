import { NextRequest, NextResponse } from "next/server";

const VERIFY_TOKEN = "brightbrain123";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;

  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }

  return NextResponse.json(
    { error: "Verification failed" },
    { status: 403 }
  );
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  console.log("Webhook Event:", JSON.stringify(body, null, 2));

  return NextResponse.json(
    { status: "received" },
    { status: 200 }
  );
}