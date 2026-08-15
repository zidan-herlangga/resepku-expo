import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RecipeCard } from "../../components/RecipeCard";
import { colors, radius } from "../../constants/theme";
import { getRecipeById, type Recipe } from "../../data/recipes";
import { useRecipeContext } from "../../lib/RecipeContext";

export default function FavoritesScreen() {
  const router = useRouter();
  const { favorites, toggleFavorite } = useRecipeContext();

  const items = favorites
    .map((id) => getRecipeById(id))
    .filter((r): r is Recipe => r !== undefined);

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.header}>
          <Text style={styles.title}>Favorit</Text>
          <Text style={styles.subtitle}>Resep yang kamu simpan</Text>
        </View>
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="heart-outline" size={40} color={colors.primary} />
          </View>
          <Text style={styles.emptyTitle}>Belum ada favorit</Text>
          <Text style={styles.emptyText}>
            Ketuk ikon hati di halaman resep untuk menyimpannya di sini.
          </Text>
          <TouchableOpacity
            style={styles.ctaBtn}
            activeOpacity={0.85}
            onPress={() => router.push("/recipe")}
          >
            <Text style={styles.ctaText}>Jelajahi Resep</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Favorit</Text>
        <Text style={styles.subtitle}>
          {items.length} resep tersimpan
        </Text>
      </View>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            showFavorite
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 20, marginTop: 8, marginBottom: 14 },
  title: { fontSize: 26, fontWeight: "800", color: colors.textPrimary },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  row: { justifyContent: "space-between" },
  listContainer: { paddingHorizontal: 20, paddingBottom: 24 },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8, paddingHorizontal: 40 },
  emptyIcon: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  emptyTitle: { fontSize: 17, fontWeight: "700", color: colors.textPrimary },
  emptyText: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 19,
  },
  ctaBtn: {
    marginTop: 12,
    backgroundColor: colors.primary,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: radius.full,
  },
  ctaText: { color: colors.white, fontWeight: "700", fontSize: 14 },
});
