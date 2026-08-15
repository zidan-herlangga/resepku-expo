import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { cardShadow, colors, radius } from "../constants/theme";
import { useRecipeContext } from "../lib/RecipeContext";

export default function ShoppingListScreen() {
  const router = useRouter();
  const {
    shopping,
    toggleShoppingItem,
    removeShoppingRecipe,
    clearShopping,
  } = useRecipeContext();

  const totalItems = shopping.reduce((sum, g) => sum + g.items.length, 0);

  const confirmClear = () => {
    Alert.alert(
      "Kosongkan daftar belanja?",
      "Semua bahan akan dihapus dari daftar.",
      [
        { text: "Batal", style: "cancel" },
        { text: "Kosongkan", style: "destructive", onPress: clearShopping },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.title}>Daftar Belanja</Text>
          <Text style={styles.subtitle}>{totalItems} bahan dicatat</Text>
        </View>
        {shopping.length > 0 && (
          <TouchableOpacity onPress={confirmClear} activeOpacity={0.7}>
            <Text style={styles.clearText}>Kosongkan</Text>
          </TouchableOpacity>
        )}
      </View>

      {shopping.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="cart-outline"
              size={40}
              color={colors.primary}
            />
          </View>
          <Text style={styles.emptyTitle}>Belanjaan masih kosong</Text>
          <Text style={styles.emptyText}>
            Centang bahan di halaman resep lalu ketuk &quot;Tambah ke
            Belanjaan&quot; untuk mengumpulkannya di sini.
          </Text>
          <TouchableOpacity
            style={styles.ctaBtn}
            activeOpacity={0.85}
            onPress={() => router.push("/recipe")}
          >
            <Text style={styles.ctaText}>Cari Resep</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        >
          {shopping.map((group) => (
            <View key={group.recipeId} style={styles.group}>
              <View style={styles.groupHeader}>
                <Text style={styles.groupTitle} numberOfLines={1}>
                  {group.recipeTitle}
                </Text>
                <TouchableOpacity
                  onPress={() => removeShoppingRecipe(group.recipeId)}
                  hitSlop={8}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="trash-outline"
                    size={18}
                    color={colors.textMuted}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.groupCard}>
                {group.items.map((item, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.itemRow}
                    activeOpacity={0.6}
                    onPress={() => toggleShoppingItem(group.recipeId, idx)}
                  >
                    <View
                      style={[
                        styles.checkCircle,
                        item.done && styles.checkCircleOn,
                      ]}
                    >
                      {item.done && (
                        <Ionicons
                          name="checkmark"
                          size={14}
                          color={colors.white}
                        />
                      )}
                    </View>
                    <Text
                      style={[
                        styles.itemText,
                        item.done && styles.itemTextDone,
                      ]}
                    >
                      {item.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 14,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    justifyContent: "center",
    alignItems: "center",
    ...cardShadow,
  },
  headerText: { flex: 1 },
  title: { fontSize: 22, fontWeight: "800", color: colors.textPrimary },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 1 },
  clearText: { color: colors.primary, fontWeight: "700", fontSize: 14 },
  list: { paddingHorizontal: 20, paddingBottom: 32 },
  group: { marginBottom: 18 },
  groupHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  groupTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
    color: colors.textPrimary,
    marginRight: 12,
  },
  groupCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 6,
    ...cardShadow,
  },
  itemRow: {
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
  checkCircleOn: { borderColor: colors.success, backgroundColor: colors.success },
  itemText: { flex: 1, fontSize: 14.5, color: colors.textPrimary },
  itemTextDone: {
    color: colors.textMuted,
    textDecorationLine: "line-through",
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 40,
  },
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
