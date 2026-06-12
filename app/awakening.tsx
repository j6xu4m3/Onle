import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import { awaken, FOCUS_TAGS, todayKey } from "../src/game/daily-quests";
import { QuestTag, TAG_LABELS } from "../src/game/types";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

// 覺醒序列：系統一句一句浮現，引領宿主完成登錄。
const SYSTEM_MESSAGES = [
  "⋯⋯偵測到微弱的覺醒反應。",
  "資格審查中⋯⋯\n\n通過。",
  "「歡迎，宿主。」\n\n『系統』已與你連結。",
  "從今天起，你在現實世界的每一個行動，\n都將轉化為此處的力量。\n\n系統將引領你的成長。",
];

type Stage = "messages" | "name" | "focus" | "confirm";

export default function AwakeningScreen() {
  const router = useRouter();
  const { state, update } = useGameState();
  const [stage, setStage] = useState<Stage>("messages");
  const [messageIndex, setMessageIndex] = useState(0);
  const [name, setName] = useState("");
  const [focusTags, setFocusTags] = useState<QuestTag[]>([]);
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fade.setValue(0);
    Animated.timing(fade, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true,
    }).start();
  }, [stage, messageIndex, fade]);

  if (!state) {
    return <View style={styles.container} />;
  }

  const advanceMessage = () => {
    if (messageIndex < SYSTEM_MESSAGES.length - 1) {
      setMessageIndex(messageIndex + 1);
    } else {
      setStage("name");
    }
  };

  const toggleFocus = (tag: QuestTag) => {
    setFocusTags((current) =>
      current.includes(tag)
        ? current.filter((t) => t !== tag)
        : current.length < 2
          ? [...current, tag]
          : current
    );
  };

  const complete = async () => {
    await update(awaken(state, name, focusTags, todayKey()));
    router.replace("/status");
  };

  return (
    <SafeAreaView style={styles.container}>
      {stage === "messages" ? (
        <Pressable style={styles.messageArea} onPress={advanceMessage}>
          <Animated.View style={{ opacity: fade, width: "100%" }}>
            <SystemPanel variant="notification" title="通　知">
              <Text style={styles.message}>{SYSTEM_MESSAGES[messageIndex]}</Text>
            </SystemPanel>
          </Animated.View>
          <Text style={styles.tapHint}>輕觸畫面繼續</Text>
        </Pressable>
      ) : null}

      {stage === "name" ? (
        <Animated.View style={[styles.formArea, { opacity: fade }]}>
          <SystemPanel variant="notification" title="登　錄">
            <Text style={styles.message}>請告訴系統，該如何稱呼你。</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="輸入你的稱呼（預設：獵人）"
              placeholderTextColor={colors.textDim}
              maxLength={12}
            />
          </SystemPanel>
          <SystemButton label="下一步" onPress={() => setStage("focus")} />
        </Animated.View>
      ) : null}

      {stage === "focus" ? (
        <Animated.View style={[styles.formArea, { opacity: fade }]}>
          <SystemPanel variant="notification" title="觀　測">
            <Text style={styles.message}>
              你希望系統優先強化哪個方向？（選 1–2 項）{"\n"}
              系統會以此生成你的每日任務，並隨觀測逐步調整。
            </Text>
            <View style={styles.chips}>
              {FOCUS_TAGS.map((tag) => {
                const selected = focusTags.includes(tag);
                return (
                  <Pressable
                    key={tag}
                    style={[styles.chip, selected && styles.chipSelected]}
                    onPress={() => toggleFocus(tag)}
                  >
                    <Text
                      style={[styles.chipText, selected && styles.chipTextSelected]}
                    >
                      {TAG_LABELS[tag]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </SystemPanel>
          <SystemButton
            label="完成登錄"
            disabled={focusTags.length === 0}
            onPress={() => setStage("confirm")}
          />
        </Animated.View>
      ) : null}

      {stage === "confirm" ? (
        <Animated.View style={[styles.formArea, { opacity: fade }]}>
          <SystemPanel variant="notification" title="每日任務">
            <Text style={styles.message}>
              登錄完成，{name.trim() || "獵人"}。{"\n\n"}
              初始每日任務已生成。{"\n"}
              完成現實中的任務即可獲得能力值、技能熟練度，{"\n"}
              以及開啟戰鬥之門的「挑戰鑰匙」。{"\n\n"}
              ——只有現實中的行動，能讓你變強。
            </Text>
          </SystemPanel>
          <SystemButton label="開啟狀態視窗" onPress={complete} />
        </Animated.View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
  },
  messageArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  formArea: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 26,
    textAlign: "center",
  },
  tapHint: {
    color: colors.textDim,
    fontSize: 12,
    marginTop: spacing.lg,
    letterSpacing: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.panelBorder,
    borderRadius: 6,
    color: colors.text,
    padding: spacing.md,
    marginTop: spacing.lg,
    fontSize: 15,
    textAlign: "center",
    alignSelf: "stretch",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.panelBorder,
    borderRadius: 18,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  chipSelected: {
    borderColor: colors.accent,
    backgroundColor: "#0E2A50",
  },
  chipText: {
    color: colors.textDim,
    fontSize: 14,
    fontWeight: "700",
  },
  chipTextSelected: {
    color: colors.accent,
  },
});
