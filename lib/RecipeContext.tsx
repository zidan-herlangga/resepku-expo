import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  loadFavorites,
  loadHistory,
  loadShopping,
  saveFavorites,
  saveHistory,
  saveShopping,
  type ShoppingItem,
} from "./storage";

type RecipeContextType = {
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  history: string[];
  addHistory: (id: string) => void;
  shopping: ShoppingItem[];
  addToShopping: (
    recipeId: string,
    recipeTitle: string,
    items: string[],
  ) => void;
  toggleShoppingItem: (recipeId: string, index: number) => void;
  removeShoppingRecipe: (recipeId: string) => void;
  clearShopping: () => void;
};

const RecipeContext = createContext<RecipeContextType | null>(null);

export function RecipeProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [shopping, setShopping] = useState<ShoppingItem[]>([]);

  useEffect(() => {
    let mounted = true;
    Promise.all([loadFavorites(), loadHistory(), loadShopping()]).then(
      ([f, h, s]) => {
        if (mounted) {
          setFavorites(f);
          setHistory(h);
          setShopping(s);
        }
      },
    );
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  useEffect(() => {
    saveShopping(shopping);
  }, [shopping]);

  const isFavorite = (id: string) => favorites.includes(id);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev],
    );
  };

  const addHistory = (id: string) => {
    setHistory((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 12));
  };

  const addToShopping = (
    recipeId: string,
    recipeTitle: string,
    items: string[],
  ) => {
    const list = items.map((text) => ({ text, done: false }));
    setShopping((prev) => {
      const exists = prev.some((s) => s.recipeId === recipeId);
      if (exists) {
        return prev.map((s) =>
          s.recipeId === recipeId ? { ...s, recipeTitle, items: list } : s,
        );
      }
      return [...prev, { recipeId, recipeTitle, items: list }];
    });
  };

  const toggleShoppingItem = (recipeId: string, index: number) => {
    setShopping((prev) =>
      prev.map((s) =>
        s.recipeId === recipeId
          ? {
              ...s,
              items: s.items.map((it, i) =>
                i === index ? { ...it, done: !it.done } : it,
              ),
            }
          : s,
      ),
    );
  };

  const removeShoppingRecipe = (recipeId: string) => {
    setShopping((prev) => prev.filter((s) => s.recipeId !== recipeId));
  };

  const clearShopping = () => setShopping([]);

  return (
    <RecipeContext.Provider
      value={{
        favorites,
        isFavorite,
        toggleFavorite,
        history,
        addHistory,
        shopping,
        addToShopping,
        toggleShoppingItem,
        removeShoppingRecipe,
        clearShopping,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipeContext() {
  const ctx = useContext(RecipeContext);
  if (!ctx) {
    throw new Error("useRecipeContext must be used within RecipeProvider");
  }
  return ctx;
}
