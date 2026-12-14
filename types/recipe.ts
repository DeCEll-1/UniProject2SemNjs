export interface Recipe {
    id: string;
    name: string;
    ingredients: string[];
    instructions: string[];
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    servings: number;
    difficulty: string;
    cuisine: string;
    caloriesPerServing: number;
    tags: string[];
    image: string;
    rating: number;
    reviewCount: number;
    mealType: string[];
    price: number;
}

export interface BasketItem {
    recipe: Recipe;
    quantity: number;
}

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    basket: BasketItem[];
    favorites: Recipe[];
}

export type PublicUser = Omit<User, "password">;