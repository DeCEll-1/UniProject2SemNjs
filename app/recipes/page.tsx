import { Recipe } from "@/types/recipe";
import RecipeCard from "@/components/RecipeCard";

async function getRecipes(): Promise<Recipe[]> {
    const res = await fetch("http://localhost:3001/recipes", {
        cache: "no-store",
    });
    return res.json();
}

export default async function RecipesPage() {
    const recipes = await getRecipes();

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">All Recipes</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {recipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </div>
        </div>
    );
}