import {
  GameState,
  HunterProfile,
  QuestTag,
  RealQuest,
  Skill,
  StatKey,
  TAG_LABELS,
} from "./types";

// 每日任務系統：仿照「系統引領宿主」的方式運作。
// 系統從簡單的任務開始，觀測宿主的行動（tagCounts、技能等級），
// 以確定性規則逐步調高強度——這是日後接上真 AI 之前的本地版「系統智慧」。

export const DAILY_QUEST_COUNT = 3;

// 覺醒時可選擇的強化方向
export const FOCUS_TAGS: QuestTag[] = [
  "pushups",
  "writing",
  "coding",
  "sales",
  "recovery",
  "planning",
];

type QuestTemplate = {
  tag: QuestTag;
  statGains: Partial<Record<StatKey, number>>;
  skillId: string;
  // 依技能等級調整任務強度
  title: (level: number) => string;
  description: (level: number) => string;
  minimum: string;
  proofPrompt: string;
};

const TEMPLATES: Record<string, QuestTemplate> = {
  pushups: {
    tag: "pushups",
    statGains: { str: 2, vit: 1 },
    skillId: "muscle-reinforcement",
    title: (lv) => `力量鍛鍊：伏地挺身 ${10 + lv * 5} 下`,
    description: (lv) =>
      `在現實世界完成 ${10 + lv * 5} 下伏地挺身。可以分組完成。`,
    minimum: "若體力不足，至少完成 5 下。",
    proofPrompt: "確認你已完成伏地挺身。",
  },
  writing: {
    tag: "writing",
    statGains: { craft: 2, focus: 1 },
    skillId: "word-blade",
    title: (lv) => `言靈鍛造：寫下 ${100 + lv * 100} 字`,
    description: (lv) =>
      `寫下至少 ${100 + lv * 100} 字的真實內容：日記、貼文、草稿都可以。`,
    minimum: "若體力不足，至少寫 50 字。",
    proofPrompt: "確認你已完成書寫。",
  },
  coding: {
    tag: "coding",
    statGains: { focus: 2, craft: 1 },
    skillId: "logic-strike",
    title: (lv) => `邏輯修練：專注寫程式 ${15 + lv * 10} 分鐘`,
    description: (lv) =>
      `在現實世界進行一段 ${15 + lv * 10} 分鐘不分心的程式時間。`,
    minimum: "若體力不足，至少專注 10 分鐘。",
    proofPrompt: "確認你已完成這段專注時間。",
  },
  sales: {
    tag: "sales",
    statGains: { charisma: 2, will: 1 },
    skillId: "presence",
    title: (lv) => `存在試煉：主動聯絡 ${1 + Math.min(lv, 2)} 位真實的人`,
    description: (lv) =>
      `主動接觸 ${1 + Math.min(lv, 2)} 位真實的人：訊息、電話或提案皆可。`,
    minimum: "至少擬好並送出一則簡短訊息。",
    proofPrompt: "確認你已完成聯絡。",
  },
  recovery: {
    tag: "recovery",
    statGains: { vit: 2, will: 1 },
    skillId: "recovery-core",
    title: (lv) => `恢復儀式：${10 + lv * 5} 分鐘無螢幕休息`,
    description: (lv) =>
      `進行 ${10 + lv * 5} 分鐘刻意的休息：伸展、呼吸或散步。不碰螢幕。`,
    minimum: "若時間緊迫，至少 3 分鐘遠離螢幕。",
    proofPrompt: "確認你已完成休息。",
  },
  planning: {
    tag: "planning",
    statGains: { focus: 2, will: 1 },
    skillId: "tactical-mind",
    title: () => "戰術布局：寫下明天最重要的 3 件事",
    description: () => "在現實中寫下明天最重要的三個行動。",
    minimum: "若體力不足，至少寫下 1 件。",
    proofPrompt: "確認你已寫下計畫。",
  },
};

function skillLevelForTag(skills: Skill[], tag: QuestTag): number {
  return skills.find((s) => s.sourceTag === tag)?.level ?? 0;
}

function buildQuest(
  template: QuestTemplate,
  skills: Skill[],
  dayNumber: number
): RealQuest {
  const level = skillLevelForTag(skills, template.tag);
  return {
    id: `daily-${dayNumber}-${template.tag}`,
    title: template.title(level),
    description: template.description(level),
    tag: template.tag,
    minimumCompletion: template.minimum,
    proofPrompt: template.proofPrompt,
    statGains: template.statGains,
    skillXpTargetId: template.skillId,
    skillXpGain: 1,
    completed: false,
  };
}

// 每日任務 = 宿主選擇的方向（1–2 項）＋ 系統輪替的探索任務補滿 3 項。
// 探索任務讓系統逐日觀測宿主在其他方向的反應。
export function generateDailyQuests(
  profile: HunterProfile,
  skills: Skill[],
  dayNumber: number
): RealQuest[] {
  const focus = profile.focusTags.filter((tag) => TEMPLATES[tag]);
  const explorePool = FOCUS_TAGS.filter((tag) => !focus.includes(tag));
  const quests: RealQuest[] = focus.map((tag) =>
    buildQuest(TEMPLATES[tag], skills, dayNumber)
  );
  let offset = 0;
  while (quests.length < DAILY_QUEST_COUNT && explorePool.length > 0) {
    const tag = explorePool[(dayNumber + offset) % explorePool.length];
    if (!quests.some((q) => q.tag === tag)) {
      quests.push(buildQuest(TEMPLATES[tag], skills, dayNumber));
    }
    offset++;
  }
  return quests;
}

export function todayKey(): string {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

// 進入新的一天：刷新每日任務。
export function startNewDay(state: GameState, dateKey: string): GameState {
  if (!state.profile) {
    return state;
  }
  const dayNumber = state.dayNumber + 1;
  return {
    ...state,
    dayKey: dateKey,
    dayNumber,
    dailyQuests: generateDailyQuests(state.profile, state.player.skills, dayNumber),
  };
}

// 讀檔時呼叫：若日期已換，自動刷新每日任務。
export function ensureDailyQuests(state: GameState, dateKey: string): GameState {
  if (state.awakened && state.dayKey !== dateKey) {
    return startNewDay(state, dateKey);
  }
  return state;
}

// 覺醒完成：記錄系統對宿主的初步了解，並生成第一批每日任務。
export function awaken(
  state: GameState,
  name: string,
  focusTags: QuestTag[],
  dateKey: string
): GameState {
  const profile: HunterProfile = {
    name: name.trim() || "獵人",
    focusTags: focusTags.slice(0, 2),
  };
  const awakenedState: GameState = {
    ...state,
    awakened: true,
    profile,
    player: { ...state.player, name: profile.name },
    dayNumber: 0,
    dayKey: "",
  };
  return startNewDay(awakenedState, dateKey);
}

// 系統觀測報告：根據累積行動，描述系統對宿主的了解程度。
export function systemObservation(state: GameState): string {
  const entries = Object.entries(state.tagCounts) as [QuestTag, number][];
  const top = entries.sort((a, b) => b[1] - a[1])[0];
  if (!top || top[1] < 2) {
    return "系統正在觀測宿主的行動模式。任務內容將隨觀測結果逐步調整。";
  }
  const level = skillLevelForTag(state.player.skills, top[0]);
  if (level > 0) {
    return `系統已確認宿主在「${TAG_LABELS[top[0]]}」方向的持續行動，相關任務強度已對應提升。`;
  }
  return `系統觀測到宿主偏向「${TAG_LABELS[top[0]]}」方向的行動，持續累積將習得對應技能。`;
}
