import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactPayload = {
  name: string;
  email: string;
  message: string;
  interests?: string[];
};

function validate(payload: unknown): payload is ContactPayload {
  if (typeof payload !== "object" || payload === null) return false;
  const rec = payload as Record<string, unknown>;
  const name = rec.name;
  const email = rec.email;
  const message = rec.message;
  if (typeof name !== "string" || name.length === 0) return false;
  if (typeof email !== "string" || !email.includes("@")) return false;
  if (typeof message !== "string" || message.length === 0) return false;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!validate(body)) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    const db = await getDb();
    const doc = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      message: body.message.trim(),
      interests: Array.isArray(body.interests) ? body.interests.slice(0, 10) : [],
      createdAt: new Date(),
      userAgent: req.headers.get("user-agent") || "",
      referer: req.headers.get("referer") || "",
    };
    await db.collection("messages").insertOne(doc);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
