import { NextResponse } from "next/server";
import { clearSessionUserId } from "@/lib/session";

export async function POST() {
    await clearSessionUserId();
    return NextResponse.json({ ok: true });
}