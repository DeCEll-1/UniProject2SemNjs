"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function Navbar() {
    const { user, basket, favorites, logout } = useStore();
    const totalItems = basket.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <nav className="border-b bg-white px-6 py-4 flex items-center justify-between sticky top-0 z-10">
            <Link href="/" className="text-xl font-bold text-orange-600">
                GourmetBox
            </Link>
            <div className="flex gap-6 items-center font-medium">
                <Link href="/recipes" className="hover:text-orange-600">
                    Recipes
                </Link>
                <Link href="/favorites" className="hover:text-orange-600">
                    Favorites ({favorites.length})
                </Link>
                <Link
                    href="/basket"
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
                >
                    Basket ({totalItems})
                </Link>

                {user ? (
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">Hi, {user.name}</span>
                        <button
                            onClick={logout}
                            className="text-sm border px-3 py-1.5 rounded-lg hover:bg-gray-50"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <Link
                        href="/login"
                        className="text-sm border px-3 py-1.5 rounded-lg hover:bg-gray-50"
                    >
                        Login
                    </Link>
                )}
            </div>
        </nav>
    );
}