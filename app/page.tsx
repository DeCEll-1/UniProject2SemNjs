import Link from "next/link";
import { Recipe } from "@/types/recipe";
import RecipeCard from "@/components/RecipeCard";

async function getFeaturedRecipes(): Promise<Recipe[]> {
  try {
    const res = await fetch("http://localhost:3001/recipes", {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("JSON Server status:", res.status, res.statusText);
      return [];
    }

    const data = await res.json();
    // Handles both plain array [...] and json-server v1 paginated { data: [...] }
    const list: Recipe[] = Array.isArray(data) ? data : data?.data ?? [];
    return list.slice(0, 3);
  } catch (err) {
    console.error("Fetch to JSON Server failed:", err);
    return [];
  }
}

export default async function HomePage() {
  const featured = await getFeaturedRecipes();

  return (
    <div className="space-y-12">
      <section className="bg-orange-50 rounded-2xl p-10 text-center space-y-4">
        <h1 className="text-4xl font-extrabold">
          Chef-Curated Meal Kits & Recipes
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Browse authentic global recipes, save your favorites, and order fresh
          pre-portioned ingredients straight to your door.
        </p>
        <Link
          href="/recipes"
          className="inline-block bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700"
        >
          Explore All Recipes
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Featured Recipes</h2>
        {featured.length === 0 ? (
          <p className="text-gray-500">
            No recipes loaded. Check that JSON Server is running on port 3001
            and <code>db.json</code> has a <code>"recipes"</code> array.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((recipe, idx) => (
              <RecipeCard key={recipe.id ?? idx} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}