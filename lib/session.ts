import { cookies } from "next/headers";

const COOKIE_NAME = "gourmetbox_user_id";

export async function getSessionUserId(): Promise<string | null> {
    const cookieStore = await cookies();
    return cookieStore.get(COOKIE_NAME)?.value ?? null;
}

export async function setSessionUserId(userId: string): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, userId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
    });
}

export async function clearSessionUserId(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
}