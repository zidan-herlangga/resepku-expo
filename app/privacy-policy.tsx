import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, radius } from "../constants/theme";

const SECTIONS = [
  {
    title: "1. Pengantar",
    body: "Resepku menghargai privasi Anda. Kebijakan ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda saat menggunakan aplikasi ini.",
  },
  {
    title: "2. Informasi yang Dikumpulkan",
    body: "Kami mengumpulkan informasi yang Anda berikan secara langsung, seperti saat menghubungi kami. Aplikasi juga mengumpulkan data penggunaan dasar (seperti perangkat dan versi aplikasi) untuk meningkatkan pengalaman.",
  },
  {
    title: "3. Penggunaan Informasi",
    body: "Informasi yang dikumpulkan digunakan untuk: memperbaiki fitur aplikasi, menyediakan dukungan pelanggan, menganalisis penggunaan, dan mengirim informasi penting terkait layanan.",
  },
  {
    title: "4. Penyimpanan & Keamanan",
    body: "Data disimpan secara aman dan hanya dapat diakses oleh pihak yang berwenang. Kami menggunakan langkah keamanan standar untuk melindungi data Anda dari akses yang tidak sah.",
  },
  {
    title: "5. Berbagi Data",
    body: "Kami tidak menjual data pribadi Anda. Data hanya dibagikan kepada mitra layanan terpercaya yang membantu operasional aplikasi, dengan kewajiban menjaga kerahasiaannya.",
  },
  {
    title: "6. Hak Pengguna",
    body: "Anda berhak mengakses, mengoreksi, atau menghapus informasi pribadi Anda kapan saja dengan menghubungi tim kami. Anda juga dapat menolak penyimpanan data dengan berhenti menggunakan aplikasi.",
  },
  {
    title: "7. Perubahan Kebijakan",
    body: "Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan signifikan akan kami informasikan melalui aplikasi. Penggunaan lanjutan aplikasi berarti Anda menyetujui kebijakan terbaru.",
  },
];

export default function PrivacyPolicyScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[colors.primary, "#FF8A5C"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name="close" size={24} color={colors.white} />
          </TouchableOpacity>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Kebijakan Privasi</Text>
            <Text style={styles.headerSub}>Terakhir diperbarui: 15 Agustus 2026</Text>
          </View>
          <View style={styles.headerSpacer} />
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.introCard}>
          <Ionicons name="shield-checkmark" size={28} color={colors.primary} />
          <Text style={styles.introText}>
            Privasi Anda penting bagi kami. Baca kebijakan berikut untuk
            memahami bagaimana kami melindungi data Anda.
          </Text>
        </View>

        {SECTIONS.map((s) => (
          <View key={s.title} style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>{s.title}</Text>
            <Text style={styles.sectionBody}>{s.body}</Text>
          </View>
        ))}

        <Text style={styles.contactNote}>
          Jika Anda memiliki pertanyaan tentang kebijakan privasi, silakan
          hubungi kami melalui menu &quot;Hubungi Kami&quot;.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    borderBottomLeftRadius: radius.xxl,
    borderBottomRightRadius: radius.xxl,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.22)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: { flex: 1 },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.white,
  },
  headerSub: { fontSize: 12, color: "#FFE9E3", marginTop: 2 },
  headerSpacer: { width: 40 },
  content: { padding: 20, paddingBottom: 40 },
  introCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.lg,
    padding: 16,
    marginBottom: 16,
  },
  introText: {
    flex: 1,
    fontSize: 13.5,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  sectionCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
    marginBottom: 6,
  },
  sectionBody: {
    fontSize: 13.5,
    color: colors.textSecondary,
    lineHeight: 21,
  },
  contactNote: {
    fontSize: 12.5,
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 19,
    marginTop: 6,
  },
});
