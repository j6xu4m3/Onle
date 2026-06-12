// Core domain types for Solo System.
// Real-world quest completion is the only source of character growth.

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
  str: "STR",
  vit: "VIT",
  focus: "FOCUS",
  craft: "CRAFT",
  will: "WILL",
  charisma: "CHA",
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

// One resolved battle round: the player's attack plus the enemy counterattack.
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

// What a single real-world quest completion granted.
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
};

export type GameState = {
  player: Player;
  quests: RealQuest[];
  questIndex: number;
  questsCompleted: number;
  battlesWon: number;
  // True only after a real quest was completed; gates entry into dice battle.
  battleReady: boolean;
  battle: BattleState | null;
  lastGrowth: GrowthSummary | null;
  lastBattle: BattleOutcome | null;
  lastProof: Proof | null;
};
