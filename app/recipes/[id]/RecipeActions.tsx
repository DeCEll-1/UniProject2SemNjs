"use client";

import { Recipe } from "@/types/recipe";
import { useStore } from "@/context/StoreContext";

export default function RecipeActions({ recipe }: { recipe: Recipe; }) {
    const { addToBasket, toggleFavorite, isFavorite } = useStore();

    return (
        <div className="flex gap-4">
            <button
                onClick={() => addToBasket(recipe)}
                className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700"
            >
                Add Meal Kit to Basket
            </button>
            <button
                onClick={() => toggleFavorite(recipe)}
                className="border px-4 py-3 rounded-lg font-semibold hover:bg-gray-50"
            >
                {isFavorite(recipe.id) ? "❤️ Saved" : "🤍 Save"}
            </button>
        </div>
    );
}