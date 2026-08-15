import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  favorites: "@resepku/favorites",
  history: "@resepku/history",
  shopping: "@resepku/shopping",
};

export type ShoppingItem = {
  recipeId: string;
  recipeTitle: string;
  items: { text: string; done: boolean }[];
};

export async function loadFavorites(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.favorites);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export async function saveFavorites(ids: string[]) {
  try {
    await AsyncStorage.setItem(KEYS.favorites, JSON.stringify(ids));
  } catch {}
}

export async function loadHistory(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.history);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export async function saveHistory(ids: string[]) {
  try {
    await AsyncStorage.setItem(KEYS.history, JSON.stringify(ids));
  } catch {}
}

export async function loadShopping(): Promise<ShoppingItem[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.shopping);
    return raw ? (JSON.parse(raw) as ShoppingItem[]) : [];
  } catch {
    return [];
  }
}

export async function saveShopping(items: ShoppingItem[]) {
  try {
    await AsyncStorage.setItem(KEYS.shopping, JSON.stringify(items));
  } catch {}
}
