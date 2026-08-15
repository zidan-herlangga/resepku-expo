import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { cardShadow, colors, radius } from "../../constants/theme";
import {
  CATEGORIES,
  getFeaturedRecipes,
  getRecipeById,
  RECIPES,
  searchRecipes,
  type Recipe,
} from "../../data/recipes";
import { useRecipeContext } from "../../lib/RecipeContext";

const FEATURED = getFeaturedRecipes(6);

export default function HomeScreen() {
  const router = useRouter();
  const { history } = useRecipeContext();
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState<string>("Semua");

  const hero = RECIPES.find((r) => r.id === "1") ?? RECIPES[0];

  const grid = searchRecipes(RECIPES, search, category).slice(0, 4);

  const historyItems = history
    .map((id) => getRecipeById(id))
    .filter((r): r is Recipe => r !== undefined);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Halo, Chef! 👋</Text>
            <Text style={styles.subGreeting}>Mau masak apa hari ini?</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.cartBtn}
              activeOpacity={0.7}
              onPress={() => router.push("/shopping-list")}
            >
              <Ionicons
                name="cart-outline"
                size={20}
                color={colors.textPrimary}
              />
            </TouchableOpacity>
            {/* <View style={styles.avatar}>
              <Ionicons name="person" size={22} color={colors.primary} />
            </View> */}
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <TextInput
            placeholder="Cari resep atau bahan (mis. ayam, cabai)..."
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity
            style={styles.filterBtn}
            activeOpacity={0.7}
            onPress={() => router.push("/recipe")}
          >
            <Ionicons name="options-outline" size={18} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Hero card */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push(`/recipe/${hero.id}`)}
        >
          <Image
            source={{ uri: hero.image }}
            style={styles.heroImage}
            contentFit="cover"
            transition={250}
          />
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.75)"]}
            style={styles.heroOverlay}
          />
          <View style={styles.heroContent}>
            <View style={styles.heroBadge}>
              <Ionicons name="star" size={12} color="#FFD166" />
              <Text style={styles.heroBadgeText}>{hero.rating}</Text>
            </View>
            <Text style={styles.heroTitle} numberOfLines={1}>
              {hero.title}
            </Text>
            <View style={styles.heroMetaRow}>
              <Ionicons name="time-outline" size={13} color="#FFE3DC" />
              <Text style={styles.heroMeta}>{hero.time}</Text>
              <View style={styles.heroDot} />
              <Ionicons name="flame-outline" size={13} color="#FFE3DC" />
              <Text style={styles.heroMeta}>{hero.calories} kkal</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Categories */}
        <Text style={[styles.sectionHeading, { marginTop: 20 }]}>Kategori</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.categoryScroll, { marginTop: 7 }]}
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat.key;
            return (
              <TouchableOpacity
                key={cat.key}
                activeOpacity={0.8}
                onPress={() => setCategory(cat.key)}
                style={[
                  styles.categoryChip,
                  active && styles.categoryChipActive,
                ]}
              >
                <Ionicons
                  name={cat.icon}
                  size={15}
                  color={active ? colors.white : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.categoryText,
                    active && styles.categoryTextActive,
                  ]}
                >
                  {cat.key}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Recently viewed */}
        {historyItems.length > 0 && (
          <>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>Baru Dilihat</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.popularRow}
            >
              {historyItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.8}
                  style={styles.historyCard}
                  onPress={() => router.push(`/recipe/${item.id}`)}
                >
                  <Image
                    source={{ uri: item.image }}
                    style={styles.historyImage}
                    contentFit="cover"
                    transition={200}
                  />
                  <View style={styles.historyBody}>
                    <Text style={styles.historyTitle} numberOfLines={2}>
                      {item.title}
                    </Text>
                    <Text style={styles.historyCategory}>{item.category}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        {/* Popular */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>Resep Populer</Text>
          <TouchableOpacity onPress={() => router.push("/recipe")}>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.popularRow}
        >
          {FEATURED.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              style={styles.popularCard}
              onPress={() => router.push(`/recipe/${item.id}`)}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.popularImage}
                contentFit="cover"
                transition={200}
              />
              <View style={styles.ratingPill}>
                <Ionicons name="star" size={11} color="#FFD166" />
                <Text style={styles.ratingPillText}>{item.rating}</Text>
              </View>
              <View style={styles.popularContent}>
                <Text style={styles.popularTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <View style={styles.popularMeta}>
                  <Ionicons
                    name="time-outline"
                    size={12}
                    color={colors.textSecondary}
                  />
                  <Text style={styles.popularMetaText}>{item.time}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Grid */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>
            {category === "Semua" ? "Semua Resep" : `Kategori ${category}`}
          </Text>
          <TouchableOpacity onPress={() => router.push("/recipe")}>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          {grid.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              style={styles.gridCard}
              onPress={() => router.push(`/recipe/${item.id}`)}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.gridImage}
                contentFit="cover"
                transition={200}
              />
              <View style={styles.gridBody}>
                <Text style={styles.gridTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <View style={styles.gridMeta}>
                  <Text style={styles.gridCategory}>{item.category}</Text>
                  <View style={styles.gridMetaRight}>
                    <Ionicons
                      name="time-outline"
                      size={12}
                      color={colors.textSecondary}
                    />
                    <Text style={styles.gridMetaText}>{item.time}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: 20, paddingBottom: 32 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 18,
  },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 10 },
  cartBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.surface,
    justifyContent: "center",
    alignItems: "center",
    ...cardShadow,
  },
  greeting: { fontSize: 14, color: colors.textSecondary, fontWeight: "500" },
  subGreeting: { fontSize: 20, fontWeight: "800", color: colors.textPrimary },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primarySoft,
    justifyContent: "center",
    alignItems: "center",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    paddingLeft: 16,
    paddingVertical: 6,
    borderRadius: radius.lg,
    ...cardShadow,
    marginBottom: 20,
  },
  searchInput: {
    marginLeft: 10,
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
    paddingVertical: 8,
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  heroImage: {
    width: "100%",
    height: 210,
    borderRadius: radius.xl,
    backgroundColor: colors.border,
  },
  heroOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 160,
    borderRadius: radius.xl,
  },
  heroContent: { position: "absolute", left: 16, right: 16, bottom: 16 },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    marginBottom: 8,
  },
  heroBadgeText: { color: colors.white, fontSize: 12, fontWeight: "700" },
  heroTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.white,
    marginBottom: 6,
  },
  heroMetaRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  heroMeta: { color: "#FFE3DC", fontSize: 13, fontWeight: "500" },
  heroDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: "#FFE3DC" },
  sectionHeading: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 22,
    marginBottom: 12,
  },
  seeAllText: { fontSize: 14, color: colors.primary, fontWeight: "700" },
  categoryScroll: { paddingBottom: 4 },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    backgroundColor: colors.chipInactive,
    borderRadius: radius.full,
    marginRight: 10,
  },
  categoryChipActive: { backgroundColor: colors.chipActive },
  categoryText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: "600",
  },
  categoryTextActive: { color: colors.white },
  popularRow: { paddingBottom: 4 },
  historyCard: {
    width: 150,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginRight: 12,
    overflow: "hidden",
    ...cardShadow,
  },
  historyImage: { width: "100%", height: 92, backgroundColor: colors.border },
  historyBody: { padding: 10 },
  historyTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.textPrimary,
    minHeight: 34,
  },
  historyCategory: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
    backgroundColor: colors.primarySoft,
    alignSelf: "flex-start",
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 5,
    overflow: "hidden",
    marginTop: 6,
  },
  popularCard: {
    width: 200,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginRight: 14,
    overflow: "hidden",
    ...cardShadow,
  },
  popularImage: { width: "100%", height: 110, backgroundColor: colors.border },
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
  popularContent: { padding: 12 },
  popularTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.textPrimary,
    marginBottom: 6,
  },
  popularMeta: { flexDirection: "row", alignItems: "center", gap: 4 },
  popularMetaText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: "500",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridCard: {
    width: "48.5%",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: "hidden",
    marginBottom: 14,
    ...cardShadow,
  },
  gridImage: {
    width: "100%",
    height: 105,
    backgroundColor: colors.border,
  },
  gridBody: { padding: 10 },
  gridTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.textPrimary,
    minHeight: 36,
  },
  gridMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  gridCategory: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: "hidden",
  },
  gridMetaRight: { flexDirection: "row", alignItems: "center", gap: 3 },
  gridMetaText: { fontSize: 11, color: colors.textSecondary },
});
