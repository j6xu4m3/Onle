// Solo System 核心型別。
// 現實世界的任務完成，是角色成長唯一的來源。

export type StatKey = "str" | "vit" | "focus" | "craft" | "will" | "charisma";

export const STAT_KEYS: StatKey[] = [
  "str",
  "vit",
  "focus",
  "craft",
  "will",
  "charisma",
];

export const STAT_LABELS: Record<StatKey, string> = {
  str: "力量",
  vit: "體力",
  focus: "專注",
  craft: "創造",
  will: "意志",
  charisma: "魅力",
};

export type QuestTag =
  | "pushups"
  | "workout"
  | "writing"
  | "coding"
  | "sales"
  | "recovery"
  | "planning"
  | "learning";

export const TAG_LABELS: Record<QuestTag, string> = {
  pushups: "力量鍛鍊",
  workout: "體能訓練",
  writing: "寫作",
  coding: "程式",
  sales: "人際與業務",
  recovery: "作息與恢復",
  planning: "計畫與執行",
  learning: "學習",
};

export type SkillEffect = {
  type: "dice_bonus" | "stat_bonus" | "damage_reduction";
  stat?: StatKey;
  valuePerLevel: number;
};

export type Skill = {
  id: string;
  name: string;
  description: string;
  level: number;
  xp: number;
  sourceTag: QuestTag;
  effect: SkillEffect;
};

export type Player = {
  id: string;
  name: string;
  level: number;
  xp: number;
  hp: number;
  maxHp: number;
  stats: Record<StatKey, number>;
  skills: Skill[];
};

export type RealQuest = {
  id: string;
  title: string;
  description: string;
  tag: QuestTag;
  minimumCompletion: string;
  proofPrompt: string;
  statGains: Partial<Record<StatKey, number>>;
  skillXpTargetId?: string;
  skillXpGain: number;
  completed: boolean;
};

export type Proof = {
  questId: string;
  confirmed: boolean;
  note?: string;
  submittedAt: string;
};

export type Enemy = {
  id: string;
  name: string;
  hp: number;
  attack: number;
  defense: number;
};

export type BattleResult = {
  playerRoll: number;
  enemyRoll: number;
  playerTotal: number;
  enemyTotal: number;
  damage: number;
  enemyDefeated: boolean;
};

// 一個完整回合：宿主的攻擊 + 敵人的反擊。
export type RoundLog = BattleResult & {
  round: number;
  statUsed: StatKey;
  statValue: number;
  skillBonus: number;
  counterDamage: number;
};

export type BattleState = {
  enemy: Enemy;
  enemyHp: number;
  playerHp: number;
  round: number;
  log: RoundLog[];
  finished: boolean;
  victory: boolean;
};

export type BattleOutcome = {
  enemyId: string;
  enemyName: string;
  victory: boolean;
  rounds: number;
  damageDealt: number;
  damageTaken: number;
  nextUnlock: string;
};

export type AttackOption = {
  stat: StatKey;
  label: string;
  statValue: number;
  skillBonus: number;
  skillName?: string;
};

// 一次現實任務完成所帶來的成長。
export type GrowthSummary = {
  questId: string;
  questTitle: string;
  statGains: Partial<Record<StatKey, number>>;
  skillId?: string;
  skillName?: string;
  skillXpGained: number;
  skillLevelBefore: number;
  skillLevelAfter: number;
  skillUnlocked: boolean;
  skillLeveledUp: boolean;
  playerXpGained: number;
  playerLeveledUp: boolean;
  playerLevel: number;
  battleKeysGained: number;
  // 今日任務全數完成的額外獎勵
  allClear: boolean;
  allClearBonusXp: number;
};

// 覺醒時系統對宿主的初步了解。
export type HunterProfile = {
  name: string;
  focusTags: QuestTag[]; // 宿主選擇優先強化的方向（1–2 項）
};

export type GameState = {
  awakened: boolean;
  profile: HunterProfile | null;
  player: Player;
  // 每日任務
  dayKey: string; // 此批每日任務所屬日期 YYYY-MM-DD
  dayNumber: number; // 覺醒後的第幾天，驅動任務輪替
  dailyQuests: RealQuest[];
  // 系統對宿主行動模式的觀測（各類任務完成次數）
  tagCounts: Partial<Record<QuestTag, number>>;
  // 完成現實任務獲得「挑戰鑰匙」，開啟戰鬥之門
  battleKeys: number;
  questsCompleted: number;
  battlesWon: number;
  battle: BattleState | null;
  lastGrowth: GrowthSummary | null;
  lastBattle: BattleOutcome | null;
  lastProof: Proof | null;
};
