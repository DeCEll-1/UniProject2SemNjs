import { NextResponse } from "next/server";
import { User } from "@/types/recipe";
import { getSessionUserId } from "@/lib/session";

const API_URL = "http://localhost:3001";

export async function PATCH(request: Request) {
    const userId = await getSessionUserId();
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const patchPayload: Partial<Pick<User, "basket" | "favorites">> = {};

    if (Array.isArray(body.basket)) {
        patchPayload.basket = body.basket;
    }
    if (Array.isArray(body.favorites)) {
        patchPayload.favorites = body.favorites;
    }

    const res = await fetch(`${API_URL}/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patchPayload),
    });

    if (!res.ok) {
        return NextResponse.json(
            { error: "Failed to update user data in database." },
            { status: 500 }
        );
    }

    const updatedUser: User = await res.json();
    const { password: _, ...publicUser } = updatedUser;
    return NextResponse.json({ user: publicUser });
}