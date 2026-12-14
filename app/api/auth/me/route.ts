import { NextResponse } from "next/server";
import { User } from "@/types/recipe";
import { getSessionUserId } from "@/lib/session";

const API_URL = "http://localhost:3001";

export async function GET() {
    const userId = await getSessionUserId();
    if (!userId) {
        return NextResponse.json({ user: null });
    }

    const res = await fetch(`${API_URL}/users/${userId}`, { cache: "no-store" });
    if (!res.ok) {
        return NextResponse.json({ user: null });
    }

    const user: User = await res.json();
    const { password: _, ...publicUser } = user;
    return NextResponse.json({ user: publicUser });
}