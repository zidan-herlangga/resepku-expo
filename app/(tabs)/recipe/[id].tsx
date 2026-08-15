import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, radius } from "../../../constants/theme";
import { getRecipeById, scaleIngredients } from "../../../data/recipes";
import { useRecipeContext } from "../../../lib/RecipeContext";

export default function RecipeDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { favorites, toggleFavorite, addHistory, addToShopping } =
    useRecipeContext();

  const recipe = useMemo(() => getRecipeById(id), [id]);

  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [servings, setServings] = useState(recipe?.servings ?? 1);

  useEffect(() => {
    if (recipe) {
      addHistory(recipe.id);
    }
    setChecked(new Set());
    setServings(recipe?.servings ?? 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recipe?.id]);

  const favorite = favorites.includes(recipe?.id ?? "");

  const ratio = recipe ? servings / recipe.servings : 1;
  const scaledIngredients = recipe
    ? scaleIngredients(recipe.ingredients, ratio)
    : [];
  const scaledCalories = recipe ? Math.round(recipe.calories * ratio) : 0;

  const toggleIngredient = (idx: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const handleShare = async () => {
    if (!recipe) return;
    const body =
      `🍲 Resep ${recipe.title} (${recipe.category})\n\n` +
      `${recipe.description}\n\n` +
      `🕐 ${recipe.time} • ${servings} porsi • ${scaledCalories} kkal\n\n` +
      "🧺 Bahan:\n" +
      scaledIngredients.map((i) => `• ${i}`).join("\n") +
      "\n\n👨‍🍳 Cara membuat:\n" +
      recipe.steps.map((s, idx) => `${idx + 1}. ${s}`).join("\n") +
      "\n\nDari Resepku";
    try {
      await Share.share({ message: body });
    } catch (e) {
      console.log(e);
    }
  };

  const handleAddToShopping = () => {
    if (!recipe) return;
    const selected = scaledIngredients.filter((_, idx) => checked.has(idx));
    const items = selected.length > 0 ? selected : scaledIngredients;
    addToShopping(recipe.id, recipe.title, items);
    Alert.alert(
      "Ditambahkan ke Belanjaan",
      `${items.length} bahan telah masuk daftar belanja.`,
      [
        { text: "Tutup", style: "cancel" },
        {
          text: "Lihat Daftar",
          onPress: () => router.push("/shopping-list"),
        },
      ],
    );
  };

  if (!recipe) {
    return (
      <View style={styles.notFound}>
        <Ionicons
          name="alert-circle-outline"
          size={48}
          color={colors.textMuted}
        />
        <Text style={styles.notFoundTitle}>Resep tidak ditemukan</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const doneCount = checked.size;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {/* Cover */}
      <View style={[styles.imageContainer, { height: 320 }]}>
        <Image
          source={{ uri: recipe.image }}
          style={styles.coverImage}
          contentFit="cover"
          transition={300}
        />
        <LinearGradient
          colors={[
            "rgba(0,0,0,0.45)",
            "transparent",
            "transparent",
            "rgba(0,0,0,0.55)",
          ]}
          style={StyleSheet.absoluteFill}
        />

        <View style={[styles.topBar, { top: insets.top + 8 }]}>
          <TouchableOpacity
            style={styles.roundBtn}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={22} color={colors.white} />
          </TouchableOpacity>
          <View style={styles.topRight}>
            <TouchableOpacity
              style={styles.roundBtn}
              onPress={() => toggleFavorite(recipe.id)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={favorite ? "heart" : "heart-outline"}
                size={22}
                color={favorite ? "#FF5A5F" : colors.white}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.roundBtn}
              onPress={handleShare}
              activeOpacity={0.7}
            >
              <Ionicons name="share-outline" size={22} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.categoryPill}>
          <Text style={styles.categoryPillText}>{recipe.category}</Text>
        </View>
      </View>

      {/* Body sheet */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.bodySheet,
          { marginTop: 6, paddingBottom: insets.bottom + 100 },
        ]}
      >
        <View style={styles.titleRow}>
          <Text style={styles.title}>{recipe.title}</Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={16} color="#FFB800" />
            <Text style={styles.ratingValue}>{recipe.rating}</Text>
          </View>
        </View>

        <Text style={styles.description}>{recipe.description}</Text>

        {ratio !== 1 && (
          <Text style={styles.scaleHint}>
            <Ionicons name="sync-outline" size={12} color={colors.primary} />
            {"  "}Takaran bahan disesuaikan untuk {servings} porsi
          </Text>
        )}

        {/* Specs */}
        <View style={styles.specGrid}>
          <View style={styles.specBox}>
            <Ionicons name="timer-outline" size={20} color={colors.primary} />
            <Text style={styles.specValue}>{recipe.time}</Text>
            <Text style={styles.specLabel}>Waktu</Text>
          </View>
          <View style={styles.specDivider} />
          <View style={styles.specBox}>
            <Ionicons
              name="speedometer-outline"
              size={20}
              color={colors.primary}
            />
            <Text style={styles.specValue}>{recipe.difficulty}</Text>
            <Text style={styles.specLabel}>Tingkat</Text>
          </View>
          <View style={styles.specDivider} />
          <View style={styles.specBox}>
            <Ionicons name="people-outline" size={20} color={colors.primary} />
            <View style={styles.servingsControl}>
              <TouchableOpacity
                onPress={() => setServings((s) => Math.max(1, s - 1))}
                hitSlop={8}
              >
                <Ionicons
                  name="remove-circle-outline"
                  size={18}
                  color={colors.primary}
                />
              </TouchableOpacity>
              <Text style={styles.specValue}>{servings}</Text>
              <TouchableOpacity
                onPress={() => setServings((s) => s + 1)}
                hitSlop={8}
              >
                <Ionicons
                  name="add-circle-outline"
                  size={18}
                  color={colors.primary}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.specLabel}>Porsi</Text>
          </View>
          <View style={styles.specDivider} />
          <View style={styles.specBox}>
            <Ionicons name="flame-outline" size={20} color={colors.primary} />
            <Text style={styles.specValue}>{scaledCalories} kkal</Text>
            <Text style={styles.specLabel}>Kalori</Text>
          </View>
        </View>

        {/* Ingredients */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeader}>Bahan-Bahan</Text>
          <View style={styles.ingHeaderRight}>
            <Text style={styles.doneText}>
              {doneCount}/{recipe.ingredients.length} siap
            </Text>
            <TouchableOpacity
              style={styles.shopBtn}
              onPress={handleAddToShopping}
              activeOpacity={0.8}
            >
              <Ionicons name="cart-outline" size={14} color={colors.white} />
              <Text style={styles.shopBtnText}>Belanja</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.ingredientsCard}>
          {scaledIngredients.map((item, idx) => {
            const isChecked = checked.has(idx);
            return (
              <TouchableOpacity
                key={idx}
                style={styles.ingredientRow}
                activeOpacity={0.6}
                onPress={() => toggleIngredient(idx)}
              >
                <View
                  style={[
                    styles.checkCircle,
                    isChecked && styles.checkCircleOn,
                  ]}
                >
                  {isChecked && (
                    <Ionicons name="checkmark" size={14} color={colors.white} />
                  )}
                </View>
                <Text
                  style={[
                    styles.ingredientText,
                    isChecked && styles.ingredientTextDone,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Steps */}
        <Text style={[styles.sectionHeader, styles.stepsHeader]}>
          Langkah Pembuatan
        </Text>
        {recipe.steps.map((step, idx) => (
          <View key={idx} style={styles.stepRow}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepNum}>{idx + 1}</Text>
            </View>
            <Text style={styles.stepDesc}>{step}</Text>
          </View>
        ))}

        <Text style={styles.tip}>
          <Ionicons name="bulb-outline" size={13} color={colors.secondary} />
          {"  "}Tips: siapkan semua bahan sebelum mulai memasak agar lebih rapi
          dan cepat.
        </Text>
      </ScrollView>

      {/* Bottom bar */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 10 }]}>
        <TouchableOpacity
          style={styles.favBtn}
          onPress={() => toggleFavorite(recipe.id)}
        >
          <Ionicons
            name={favorite ? "heart" : "heart-outline"}
            size={24}
            color={favorite ? "#FF5A5F" : colors.primary}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cookBtn}
          onPress={() => router.push(`/cook/${recipe.id}`)}
          activeOpacity={0.85}
        >
          <Ionicons name="flame" size={20} color={colors.white} />
          <Text style={styles.cookBtnText}>Mulai Masak</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
    gap: 10,
  },
  notFoundTitle: { fontSize: 16, fontWeight: "700", color: colors.textPrimary },
  backBtn: {
    marginTop: 8,
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: radius.full,
  },
  backBtnText: { color: colors.white, fontWeight: "700" },
  imageContainer: { width: "100%", position: "relative" },
  coverImage: { width: "100%", height: "100%" },
  topBar: {
    position: "absolute",
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  topRight: { flexDirection: "row", gap: 10 },
  roundBtn: {
    backgroundColor: "rgba(0,0,0,0.35)",
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryPill: {
    position: "absolute",
    bottom: 14,
    left: 22,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  categoryPillText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },
  bodySheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    padding: 22,
    paddingBottom: 110,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 23,
    fontWeight: "800",
    color: colors.textPrimary,
    lineHeight: 30,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFF7E6",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  ratingValue: { fontWeight: "800", color: "#B7791F", fontSize: 14 },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 21,
    marginTop: 8,
  },
  scaleHint: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "600",
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.md,
    marginTop: 10,
    overflow: "hidden",
  },
  specGrid: {
    flexDirection: "row",
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    paddingVertical: 16,
    marginTop: 18,
    alignItems: "center",
  },
  specBox: { flex: 1, alignItems: "center", gap: 3 },
  specDivider: { width: 1, height: 36, backgroundColor: colors.border },
  specValue: {
    fontWeight: "700",
    fontSize: 13,
    color: colors.textPrimary,
    marginTop: 3,
  },
  specLabel: { fontSize: 11, color: colors.textSecondary },
  servingsControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 12,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  doneText: { fontSize: 13, color: colors.textSecondary, fontWeight: "600" },
  ingHeaderRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  shopBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: colors.primary,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  shopBtnText: { color: colors.white, fontSize: 12, fontWeight: "700" },
  ingredientsCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  ingredientRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 9,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  checkCircleOn: {
    borderColor: colors.success,
    backgroundColor: colors.success,
  },
  ingredientText: { flex: 1, fontSize: 15, color: colors.textPrimary },
  ingredientTextDone: {
    color: colors.textMuted,
    textDecorationLine: "line-through",
  },
  stepsHeader: { marginBottom: 14 },
  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginVertical: 9,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 1,
  },
  stepNum: { color: colors.white, fontWeight: "800", fontSize: 13 },
  stepDesc: {
    flex: 1,
    fontSize: 14.5,
    color: colors.textPrimary,
    lineHeight: 21,
  },
  tip: {
    fontSize: 13,
    color: colors.textSecondary,
    backgroundColor: "#FFF7E6",
    padding: 12,
    borderRadius: radius.md,
    marginTop: 18,
    lineHeight: 19,
  },
  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  favBtn: {
    width: 52,
    height: 52,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.primarySoft,
    justifyContent: "center",
    alignItems: "center",
  },
  cookBtn: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.primary,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  cookBtnText: { color: colors.white, fontSize: 16, fontWeight: "700" },
});
