import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { cardShadow, colors, radius } from "../constants/theme";
import type { Recipe } from "../data/recipes";

export function RecipeCard({
  recipe,
  showFavorite = false,
  onToggleFavorite,
}: {
  recipe: Recipe;
  showFavorite?: boolean;
  onToggleFavorite?: () => void;
}) {
  const router = useRouter();

  return (
    <View style={styles.wrap}>
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.85}
        onPress={() => router.push(`/recipe/${recipe.id}`)}
      >
        <Image
          source={{ uri: recipe.image }}
          style={styles.image}
          contentFit="cover"
          transition={200}
        />
        <View style={styles.ratingPill}>
          <Ionicons name="star" size={11} color="#FFD166" />
          <Text style={styles.ratingPillText}>{recipe.rating}</Text>
        </View>
        <View style={styles.body}>
          <Text style={styles.title} numberOfLines={2}>
            {recipe.title}
          </Text>
          <View style={styles.meta}>
            <Text style={styles.categoryTag}>{recipe.category}</Text>
            <View style={styles.metaRight}>
              <Ionicons
                name="time-outline"
                size={12}
                color={colors.textSecondary}
              />
              <Text style={styles.metaText}>{recipe.time}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
      {showFavorite && (
        <TouchableOpacity
          style={styles.heartBtn}
          activeOpacity={0.7}
          onPress={onToggleFavorite}
          hitSlop={8}
        >
          <Ionicons name="heart" size={16} color="#FF5A5F" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: "48.5%", position: "relative", marginBottom: 16 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: "hidden",
    ...cardShadow,
  },
  image: { width: "100%", height: 120, backgroundColor: colors.border },
  ratingPill: {
    position: "absolute",
    top: 8,
    right: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  ratingPillText: { color: colors.white, fontSize: 11, fontWeight: "700" },
  body: { padding: 12 },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.textPrimary,
    minHeight: 36,
  },
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  categoryTag: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: "hidden",
  },
  metaRight: { flexDirection: "row", alignItems: "center", gap: 3 },
  metaText: { fontSize: 11, color: colors.textSecondary },
  heartBtn: {
    position: "absolute",
    top: 8,
    left: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.9)",
    justifyContent: "center",
    alignItems: "center",
    ...cardShadow,
  },
});
