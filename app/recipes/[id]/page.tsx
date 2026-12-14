import { Recipe } from "@/types/recipe";
import RecipeActions from "./RecipeActions"; // Client component for buttons

async function getRecipe(id: string): Promise<Recipe> {
    const res = await fetch(`http://localhost:3001/recipes/${id}`, {
        cache: "no-store",
    });
    return res.json();
}

export default async function RecipeDetailPage({
    params,
}: {
    params: Promise<{ id: string; }>;
}) {
    const { id } = await params;
    const recipe = await getRecipe(id);

    return (
        <div className="bg-white rounded-2xl p-8 shadow-sm space-y-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-80 object-cover rounded-xl"
                />
                <div className="space-y-4">
                    <div className="flex gap-2">
                        {recipe.tags.map((tag) => (
                            <span
                                key={tag}
                                className="bg-orange-100 text-orange-800 text-xs px-2.5 py-1 rounded-full font-medium"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                    <h1 className="text-3xl font-bold">{recipe.name}</h1>
                    <p className="text-gray-600">
                        ⭐ {recipe.rating} ({recipe.reviewCount} reviews) • {recipe.cuisine}
                    </p>
                    <div className="grid grid-cols-3 gap-4 border-y py-3 text-sm">
                        <div>
                            <span className="text-gray-500 block">Prep + Cook</span>
                            <strong>{recipe.prepTimeMinutes + recipe.cookTimeMinutes}m</strong>
                        </div>
                        <div>
                            <span className="text-gray-500 block">Servings</span>
                            <strong>{recipe.servings} people</strong>
                        </div>
                        <div>
                            <span className="text-gray-500 block">Calories</span>
                            <strong>{recipe.caloriesPerServing} kcal</strong>
                        </div>
                    </div>
                    <div className="text-2xl font-bold">${recipe.price}</div>
                    <RecipeActions recipe={recipe} />
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 pt-6 border-t">
                <div>
                    <h2 className="text-xl font-bold mb-4">Ingredients</h2>
                    <ul className="list-disc pl-5 space-y-2 text-gray-700">
                        {recipe.ingredients.map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                    </ul>
                </div>
                <div className="md:col-span-2">
                    <h2 className="text-xl font-bold mb-4">Instructions</h2>
                    <ol className="list-decimal pl-5 space-y-3 text-gray-700">
                        {recipe.instructions.map((step, idx) => (
                            <li key={idx}>{step}</li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    );
}