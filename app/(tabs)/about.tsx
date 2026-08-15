import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import * as StoreReview from "expo-store-review";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { cardShadow, colors, radius } from "../../constants/theme";
import { RECIPES } from "../../data/recipes";

const FEATURES = [
  {
    icon: "restaurant-outline",
    label: "Resep Autentik",
    value: `${RECIPES.length}+ resep`,
  },
  { icon: "time-outline", label: "Langkah Jelas", value: "Step by step" },
  { icon: "leaf-outline", label: "Bahan Sehat", value: "Realistis & mudah" },
];

const CONTACT_EMAIL = "zidanherlangga24@gmail.com";
const CONTACT_PHONE = "6285157066514";

export default function AboutScreen() {
  const router = useRouter();
  const [ratingOpen, setRatingOpen] = useState(false);
  const [stars, setStars] = useState(0);

  const handleRate = async () => {
    try {
      const hasAction = await StoreReview.hasAction();
      if (hasAction) {
        await StoreReview.requestReview();
        return;
      }
    } catch (e) {
      console.log(e);
    }
    setRatingOpen(true);
  };

  const submitRating = () => {
    setRatingOpen(false);
    if (stars === 0) return;
    Alert.alert(
      "Terima kasih!",
      stars >= 4
        ? "Senang sekali kamu menyukai Resepku! Rating kamu membantu aplikasi ini tumbuh. 🌟"
        : "Masukan kamu sangat berarti bagi kami untuk membuat Resepku lebih baik.",
      [{ text: "Sip!" }],
    );
    setStars(0);
  };

  const handleContact = () => {
    Alert.alert("Hubungi Kami", "Pilih cara untuk menghubungi tim Resepku:", [
      {
        text: "Email",
        onPress: () =>
          Linking.openURL(
            `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Feedback & Saran - Resepku")}`,
          ).catch(() => {
            Alert.alert("Gagal", "Tidak ada aplikasi email yang tersedia.");
          }),
      },
      {
        text: "WhatsApp",
        onPress: () =>
          Linking.openURL(
            `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent("Halo Resepku, saya ingin bertanya...")}`,
          ).catch(() => {
            Alert.alert("Gagal", "Tidak dapat membuka WhatsApp.");
          }),
      },
      { text: "Batal", style: "cancel" },
    ]);
  };

  const MENU = [
    {
      icon: "star-outline",
      label: "Beri Rating Aplikasi",
      color: "#FFB020",
      onPress: handleRate,
    },
    {
      icon: "shield-checkmark-outline",
      label: "Kebijakan Privasi",
      color: colors.success,
      onPress: () => router.push("/privacy-policy"),
    },
    {
      icon: "mail-outline",
      label: "Hubungi Kami",
      color: colors.primary,
      onPress: handleContact,
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand Header */}
        <View style={styles.brandContainer}>
          <LinearGradient
            colors={[colors.primary, "#FF8A5C"]}
            style={styles.iconCircle}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {/* <Ionicons name="restaurant" size={38} color={colors.white} /> */}
            {/* menjadi gambar dari assets */}
            <View
              style={{
                width: 90,
                height: 90,
                borderRadius: 45,
                overflow: "hidden",
              }}
            >
              {/* center */}
              <Image
                source={require("../../assets/images/android-icon-monochrome.png")}
                style={{
                  width: 90,
                  height: 90,
                }}
              />
            </View>
          </LinearGradient>
          <Text style={styles.appName}>Resepku</Text>
          <Text style={styles.tagline}>
            Pendamping dapur untuk masakan rumahan yang lezat
          </Text>
        </View>

        {/* Feature Cards */}
        <View style={styles.featureRow}>
          {FEATURES.map((f) => (
            <View key={f.label} style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons
                  name={f.icon as never}
                  size={20}
                  color={colors.primary}
                />
              </View>
              <Text style={[styles.featureValue, { textAlign: "center" }]}>
                {f.value}
              </Text>
              <Text style={styles.featureLabel}>{f.label}</Text>
            </View>
          ))}
        </View>

        {/* About Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons
              name="information-circle"
              size={20}
              color={colors.primary}
            />
            <Text style={styles.cardTitle}>Tentang Aplikasi</Text>
          </View>
          <Text style={styles.bodyText}>
            Resepku adalah aplikasi pendamping dapur yang dirancang untuk
            mempermudah siapa saja memasak masakan dan minuman khas Indonesia
            dengan panduan langkah demi langkah yang teruji dan bahan yang mudah
            didapat.
          </Text>
        </View>

        {/* Menu */}
        <View style={styles.menuCard}>
          {MENU.map((item, idx) => (
            <View key={item.label}>
              <TouchableOpacity
                style={styles.menuRow}
                activeOpacity={0.6}
                onPress={item.onPress}
              >
                <View style={styles.menuLeft}>
                  <View
                    style={[
                      styles.menuIcon,
                      { backgroundColor: `${item.color}1A` },
                    ]}
                  >
                    <Ionicons
                      name={item.icon as never}
                      size={19}
                      color={item.color}
                    />
                  </View>
                  <Text style={styles.menuText}>{item.label}</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color={colors.textMuted}
                />
              </TouchableOpacity>
              {idx < MENU.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        <Text style={styles.version}>Versi 1.0.0 • Dibuat oleh Z Dev</Text>
      </ScrollView>

      {/* Rating Modal */}
      <Modal
        visible={ratingOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setRatingOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHandle} />
            <View style={styles.modalIcon}>
              <Ionicons name="star" size={30} color="#FFB020" />
            </View>
            <Text style={styles.modalTitle}>Beri Rating Resepku</Text>
            <Text style={styles.modalSubtitle}>
              Seberapa suka kamu dengan aplikasi ini?
            </Text>

            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((n) => (
                <TouchableOpacity
                  key={n}
                  onPress={() => setStars(n)}
                  hitSlop={6}
                >
                  <Ionicons
                    name={n <= stars ? "star" : "star-outline"}
                    size={38}
                    color={n <= stars ? "#FFB020" : colors.border}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={[
                styles.submitBtn,
                stars === 0 && styles.submitBtnDisabled,
              ]}
              disabled={stars === 0}
              activeOpacity={0.85}
              onPress={submitRating}
            >
              <Text style={styles.submitBtnText}>
                {stars > 0 ? `Kirim ${stars} Bintang` : "Pilih bintang dulu"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => {
                setRatingOpen(false);
                setStars(0);
              }}
            >
              <Text style={styles.cancelBtnText}>Batal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 20, paddingBottom: 32 },
  brandContainer: { alignItems: "center", marginVertical: 20 },
  iconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
    ...cardShadow,
  },
  appName: { fontSize: 26, fontWeight: "800", color: colors.textPrimary },
  tagline: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 6,
    textAlign: "center",
  },
  featureRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  featureCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: 16,
    alignItems: "center",
    ...cardShadow,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  featureValue: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  featureLabel: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 18,
    marginBottom: 16,
    ...cardShadow,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  cardTitle: { fontSize: 16, fontWeight: "700", color: colors.textPrimary },
  bodyText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  menuCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: "hidden",
    ...cardShadow,
  },
  menuRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  menuLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  menuText: { fontSize: 15, fontWeight: "600", color: colors.textPrimary },
  divider: { height: 1, backgroundColor: colors.border, marginLeft: 64 },
  version: {
    textAlign: "center",
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 24,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
  },
  modalCard: {
    width: "100%",
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 24,
    alignItems: "center",
  },
  modalHandle: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.border,
    marginBottom: 20,
  },
  modalIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FFF7E6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  modalSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
    marginBottom: 16,
  },
  starsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  submitBtn: {
    width: "100%",
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: "center",
  },
  submitBtnDisabled: { backgroundColor: colors.border },
  submitBtnText: { color: colors.white, fontSize: 15, fontWeight: "700" },
  cancelBtn: {
    marginTop: 12,
    paddingVertical: 6,
    paddingHorizontal: 20,
  },
  cancelBtnText: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: "600",
  },
});
