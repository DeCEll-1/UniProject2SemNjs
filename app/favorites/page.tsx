"use client";

import { useStore } from "@/context/StoreContext";
import RecipeCard from "@/components/RecipeCard";
import Link from "next/link";

export default function FavoritesPage() {
    const { favorites } = useStore();

    if (favorites.length === 0) {
        return (
            <div className="text-center py-20 space-y-4">
                <h1 className="text-2xl font-bold">No favorite recipes yet</h1>
                <Link
                    href="/recipes"
                    className="inline-block bg-orange-600 text-white px-5 py-2.5 rounded-lg"
                >
                    Discover Recipes
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Your Favorites</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {favorites.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </div>
        </div>
    );
}