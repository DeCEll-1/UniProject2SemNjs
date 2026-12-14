import { NextResponse } from "next/server";
import { User } from "@/types/recipe";
import { setSessionUserId } from "@/lib/session";

const API_URL = "http://localhost:3001";

export async function POST(request: Request) {
    const { email, password } = await request.json();

    if (!email || !password) {
        return NextResponse.json(
            { error: "Email and password are required." },
            { status: 400 }
        );
    }

    const res = await fetch(`${API_URL}/users`, { cache: "no-store" });
    const users: User[] = await res.json();

    const matchedUser = users.find(
        (u) =>
            u.email.toLowerCase() === String(email).toLowerCase() &&
            u.password === password
    );

    if (!matchedUser) {
        return NextResponse.json(
            { error: "Invalid email or password." },
            { status: 401 }
        );
    }

    await setSessionUserId(matchedUser.id);

    const { password: _, ...publicUser } = matchedUser;
    return NextResponse.json({ user: publicUser });
}