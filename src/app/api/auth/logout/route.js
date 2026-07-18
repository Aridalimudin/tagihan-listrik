import { NextResponse } from "next/server";
import { hapusCookieSesi } from "@/lib/auth";

export async function POST() {
  await hapusCookieSesi();
  return NextResponse.json({ success: true });
}
