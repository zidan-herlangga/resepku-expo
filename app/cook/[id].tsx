import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../constants/theme";
import { getRecipeById } from "../../data/recipes";

const DARK = "#14110E";
const CARD = "#221C16";
const PRESETS = [1, 5, 10, 15];

const formatTime = (s: number) => {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
};

export default function CookScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const recipe = useMemo(() => getRecipeById(id), [id]);

  const [step, setStep] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!running) return;
    const iv = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(iv);
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [running]);

  const selectPreset = (minutes: number) => {
    setRunning(false);
    setFinished(false);
    setSeconds(minutes * 60);
  };

  const toggleTimer = () => {
    if (seconds === 0 && !running) return;
    if (finished) {
      setFinished(false);
      setRunning(true);
      return;
    }
    setRunning((r) => !r);
  };

  const resetTimer = () => {
    setRunning(false);
    setFinished(false);
    setSeconds(0);
  };

  const goToStep = (next: number) => {
    setStep(next);
    setRunning(false);
    setFinished(false);
    setSeconds(0);
  };

  if (!recipe) {
    return (
      <View style={[styles.container, styles.center]}>
        <StatusBar style="light" />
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

  const total = recipe.steps.length;
  const isLast = step === total - 1;

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="light" />

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={24} color={colors.white} />
        </TouchableOpacity>
        <View style={styles.topText}>
          <Text style={styles.topTitle} numberOfLines={1}>
            {recipe.title}
          </Text>
          <Text style={styles.topSub}>
            Mode memasak · {total} langkah
          </Text>
        </View>
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${((step + 1) / total) * 100}%` },
          ]}
        />
      </View>

      {/* Step content */}
      <View style={styles.stepArea}>
        <View style={styles.stepBadgeBig}>
          <Text style={styles.stepBadgeNum}>{step + 1}</Text>
        </View>
        <Text style={styles.stepCount}>
          Langkah {step + 1} dari {total}
        </Text>
        <Text style={styles.stepText}>{recipe.steps[step]}</Text>

        <View style={styles.arrowRow}>
          <TouchableOpacity
            style={[styles.arrowBtn, step === 0 && styles.arrowBtnDisabled]}
            disabled={step === 0}
            onPress={() => goToStep(step - 1)}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={24} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.arrowBtn, step === 0 && styles.arrowBtnDisabled]}
            disabled={step === 0}
            onPress={() => goToStep(0)}
            activeOpacity={0.7}
          >
            <Ionicons name="refresh" size={20} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.arrowBtn}
            disabled={isLast}
            onPress={() => goToStep(step + 1)}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-forward" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Timer */}
      <View style={styles.timerCard}>
        <Text style={styles.timerLabel}>
          {finished ? "Waktunya selesai!" : running ? "Sedang berjalan..." : "Timer"}
        </Text>
        <Text style={styles.timerDisplay}>{formatTime(seconds)}</Text>
        <View style={styles.presetRow}>
          {PRESETS.map((m) => (
            <TouchableOpacity
              key={m}
              style={[
                styles.presetChip,
                seconds === m * 60 && !running && styles.presetChipActive,
              ]}
              onPress={() => selectPreset(m)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.presetText,
                  seconds === m * 60 && !running && styles.presetTextActive,
                ]}
              >
                {m} mnt
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.timerBtns}>
          <TouchableOpacity
            style={[styles.timerBtn, styles.resetBtn]}
            onPress={resetTimer}
            activeOpacity={0.8}
          >
            <Ionicons name="play-skip-back" size={18} color={colors.white} />
            <Text style={styles.timerBtnText}>Ulang</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.timerBtn, styles.startBtn]}
            onPress={toggleTimer}
            activeOpacity={0.85}
          >
            <Ionicons
              name={running ? "pause" : "play"}
              size={20}
              color={colors.white}
            />
            <Text style={styles.timerBtnText}>
              {running ? "Jeda" : finished ? "Mulai Ulang" : "Mulai"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom nav */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 14 }]}>
        <TouchableOpacity
          style={[styles.navBtn, styles.navPrev, step === 0 && styles.navDisabled]}
          disabled={step === 0}
          onPress={() => goToStep(step - 1)}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={18} color={colors.white} />
          <Text style={styles.navPrevText}>Sebelumnya</Text>
        </TouchableOpacity>
        {isLast ? (
          <TouchableOpacity
            style={[styles.navBtn, styles.navNext]}
            onPress={() => router.back()}
            activeOpacity={0.85}
          >
            <Ionicons name="checkmark" size={20} color={colors.white} />
            <Text style={styles.navNextText}>Selesai</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.navBtn, styles.navNext]}
            onPress={() => goToStep(step + 1)}
            activeOpacity={0.85}
          >
            <Text style={styles.navNextText}>Berikutnya</Text>
            <Ionicons name="arrow-forward" size={18} color={colors.white} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: DARK },
  center: { justifyContent: "center", alignItems: "center", gap: 10 },
  notFoundTitle: { fontSize: 16, fontWeight: "700", color: colors.white },
  backBtn: {
    marginTop: 8,
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 999,
  },
  backBtnText: { color: colors.white, fontWeight: "700" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: CARD,
    justifyContent: "center",
    alignItems: "center",
  },
  topText: { flex: 1 },
  topTitle: { color: colors.white, fontSize: 15, fontWeight: "700" },
  topSub: { color: "#A9A098", fontSize: 12, marginTop: 2 },
  progressTrack: {
    height: 4,
    backgroundColor: "#2B241D",
    borderRadius: 2,
    marginHorizontal: 16,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: colors.primary },
  stepArea: { flex: 1, paddingHorizontal: 24, justifyContent: "center" },
  stepBadgeBig: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 16,
  },
  stepBadgeNum: { color: colors.white, fontSize: 30, fontWeight: "800" },
  stepCount: {
    textAlign: "center",
    color: "#A9A098",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 12,
  },
  stepText: {
    color: colors.white,
    fontSize: 19,
    lineHeight: 29,
    fontWeight: "600",
    textAlign: "center",
  },
  arrowRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginTop: 24,
  },
  arrowBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: CARD,
    justifyContent: "center",
    alignItems: "center",
  },
  arrowBtnDisabled: { opacity: 0.35 },
  timerCard: {
    backgroundColor: CARD,
    borderRadius: 20,
    marginHorizontal: 16,
    padding: 20,
    alignItems: "center",
  },
  timerLabel: { color: "#A9A098", fontSize: 13, fontWeight: "600" },
  timerDisplay: {
    color: colors.white,
    fontSize: 52,
    fontWeight: "800",
    fontVariant: ["tabular-nums"],
    marginVertical: 6,
  },
  presetRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  presetChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "#2B241D",
  },
  presetChipActive: { backgroundColor: colors.primary },
  presetText: { color: "#C9C0B6", fontSize: 13, fontWeight: "700" },
  presetTextActive: { color: colors.white },
  timerBtns: { flexDirection: "row", gap: 10, width: "100%" },
  timerBtn: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  resetBtn: { backgroundColor: "#3A3128" },
  startBtn: { backgroundColor: colors.primary },
  timerBtnText: { color: colors.white, fontSize: 15, fontWeight: "700" },
  bottomBar: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  navBtn: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  navPrev: { backgroundColor: CARD, borderWidth: 1, borderColor: "#3A3128" },
  navDisabled: { opacity: 0.35 },
  navPrevText: { color: colors.white, fontSize: 15, fontWeight: "700" },
  navNext: { backgroundColor: colors.primary },
  navNextText: { color: colors.white, fontSize: 15, fontWeight: "700" },
});
