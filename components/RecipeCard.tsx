"use client";

import Link from "next/link";
import { Recipe } from "@/types/recipe";
import { useStore } from "@/context/StoreContext";

export default function RecipeCard({ recipe }: { recipe: Recipe; }) {
    const { addToBasket, toggleFavorite, isFavorite } = useStore();
    const fav = isFavorite(recipe.id);

    return (
        <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col bg-white">
            <Link href={`/recipes/${recipe.id}`}>
                <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-48 object-cover"
                />
            </Link>
            <div className="p-4 flex flex-col flex-grow justify-between">
                <div>
                    <div className="flex justify-between items-start gap-2">
                        <Link
                            href={`/recipes/${recipe.id}`}
                            className="font-bold text-lg hover:text-orange-600"
                        >
                            {recipe.name}
                        </Link>
                        <button
                            onClick={() => toggleFavorite(recipe)}
                            className="text-xl"
                            title="Toggle Favorite"
                        >
                            {fav ? "❤️" : "🤍"}
                        </button>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                        {recipe.cuisine} • {recipe.difficulty} •{" "}
                        {recipe.prepTimeMinutes + recipe.cookTimeMinutes} mins
                    </p>
                </div>

                <div className="mt-4 pt-3 border-t flex items-center justify-between">
                    <span className="font-bold text-lg">${recipe.price}</span>
                    <button
                        onClick={() => addToBasket(recipe)}
                        className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg hover:bg-orange-600 transition"
                    >
                        Add to Basket
                    </button>
                </div>
            </div>
        </div>
    );
}