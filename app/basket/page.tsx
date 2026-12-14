"use client";

import { useStore } from "@/context/StoreContext";
import Link from "next/link";

export default function BasketPage() {
    const { basket, updateQuantity, removeFromBasket, clearBasket, basketTotal } =
        useStore();

    if (basket.length === 0) {
        return (
            <div className="text-center py-20 space-y-4">
                <h1 className="text-2xl font-bold">Your basket is empty</h1>
                <Link
                    href="/recipes"
                    className="inline-block bg-orange-600 text-white px-5 py-2.5 rounded-lg"
                >
                    Browse Recipes
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold">Your Basket</h1>
            <div className="bg-white rounded-xl shadow-sm divide-y">
                {basket.map(({ recipe, quantity }) => (
                    <div key={recipe.id} className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <img
                                src={recipe.image}
                                alt={recipe.name}
                                className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div>
                                <h3 className="font-bold">{recipe.name}</h3>
                                <p className="text-sm text-gray-500">${recipe.price} each</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => updateQuantity(recipe.id, quantity - 1)}
                                className="w-8 h-8 border rounded"
                            >
                                -
                            </button>
                            <span className="font-medium w-6 text-center">{quantity}</span>
                            <button
                                onClick={() => updateQuantity(recipe.id, quantity + 1)}
                                className="w-8 h-8 border rounded"
                            >
                                +
                            </button>
                            <button
                                onClick={() => removeFromBasket(recipe.id)}
                                className="text-red-500 text-sm ml-4 hover:underline"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm flex justify-between items-center">
                <div>
                    <span className="text-gray-500 block">Total Amount</span>
                    <span className="text-2xl font-bold">${basketTotal.toFixed(2)}</span>
                </div>
                <button
                    onClick={() => {
                        alert("Order placed!");
                        clearBasket();
                    }}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
                >
                    Checkout
                </button>
            </div>
        </div>
    );
}