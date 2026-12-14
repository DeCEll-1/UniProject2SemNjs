"use client";

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
} from "react";
import { useRouter } from "next/navigation";
import { Recipe, BasketItem, PublicUser } from "@/types/recipe";

interface StoreContextType {
    user: PublicUser | null;
    isAuthLoading: boolean;
    basket: BasketItem[];
    favorites: Recipe[];
    login: (email: string, password: string) => Promise<{ ok: boolean; error?: string; }>;
    logout: () => Promise<void>;
    addToBasket: (recipe: Recipe) => Promise<void>;
    removeFromBasket: (id: string) => Promise<void>;
    updateQuantity: (id: string, quantity: number) => Promise<void>;
    clearBasket: () => Promise<void>;
    toggleFavorite: (recipe: Recipe) => Promise<void>;
    isFavorite: (id: string) => boolean;
    basketTotal: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode; }) {
    const router = useRouter();
    const [user, setUser] = useState<PublicUser | null>(null);
    const [basket, setBasket] = useState<BasketItem[]>([]);
    const [favorites, setFavorites] = useState<Recipe[]>([]);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    const loadSession = useCallback(async () => {
        setIsAuthLoading(true);
        try {
            const res = await fetch("/api/auth/me", { cache: "no-store" });
            const data = await res.json();
            if (data.user) {
                setUser(data.user);
                setBasket(data.user.basket ?? []);
                setFavorites(data.user.favorites ?? []);
            } else {
                setUser(null);
                setBasket([]);
                setFavorites([]);
            }
        } finally {
            setIsAuthLoading(false);
        }
    }, []);

    useEffect(() => {
        loadSession();
    }, [loadSession]);

    const syncToDb = async (payload: {
        basket?: BasketItem[];
        favorites?: Recipe[];
    }) => {
        const res = await fetch("/api/user-store", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        if (res.ok) {
            const data = await res.json();
            setUser(data.user);
        }
    };

    const requireLogin = () => {
        if (!user) {
            router.push("/login");
            return false;
        }
        return true;
    };

    const login = async (email: string, password: string) => {
        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
            return { ok: false, error: data.error || "Login failed." };
        }
        setUser(data.user);
        setBasket(data.user.basket ?? []);
        setFavorites(data.user.favorites ?? []);
        return { ok: true };
    };

    const logout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        setUser(null);
        setBasket([]);
        setFavorites([]);
        router.push("/login");
    };

    const addToBasket = async (recipe: Recipe) => {
        if (!requireLogin()) return;
        const existing = basket.find((item) => item.recipe.id === recipe.id);
        const nextBasket = existing
            ? basket.map((item) =>
                item.recipe.id === recipe.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
            : [...basket, { recipe, quantity: 1 }];

        setBasket(nextBasket);
        await syncToDb({ basket: nextBasket });
    };

    const removeFromBasket = async (id: string) => {
        if (!requireLogin()) return;
        const nextBasket = basket.filter((item) => item.recipe.id !== id);
        setBasket(nextBasket);
        await syncToDb({ basket: nextBasket });
    };

    const updateQuantity = async (id: string, quantity: number) => {
        if (!requireLogin()) return;
        const nextBasket =
            quantity <= 0
                ? basket.filter((item) => item.recipe.id !== id)
                : basket.map((item) =>
                    item.recipe.id === id ? { ...item, quantity } : item
                );

        setBasket(nextBasket);
        await syncToDb({ basket: nextBasket });
    };

    const clearBasket = async () => {
        if (!requireLogin()) return;
        setBasket([]);
        await syncToDb({ basket: [] });
    };

    const toggleFavorite = async (recipe: Recipe) => {
        if (!requireLogin()) return;
        const exists = favorites.some((fav) => fav.id === recipe.id);
        const nextFavorites = exists
            ? favorites.filter((fav) => fav.id !== recipe.id)
            : [...favorites, recipe];

        setFavorites(nextFavorites);
        await syncToDb({ favorites: nextFavorites });
    };

    const isFavorite = (id: string) => favorites.some((fav) => fav.id === id);

    const basketTotal = basket.reduce(
        (sum, item) => sum + item.recipe.price * item.quantity,
        0
    );

    return (
        <StoreContext.Provider
            value={{
                user,
                isAuthLoading,
                basket,
                favorites,
                login,
                logout,
                addToBasket,
                removeFromBasket,
                updateQuantity,
                clearBasket,
                toggleFavorite,
                isFavorite,
                basketTotal,
            }}
        >
            {children}
        </StoreContext.Provider>
    );
}

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) throw new Error("useStore must be used within a StoreProvider");
    return context;
};