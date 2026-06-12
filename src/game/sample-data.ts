import { Enemy, GameState, Player, Skill, StatKey } from "./types";

// 確定性的範例內容。沒有後端、沒有 AI 生成。

export function createInitialSkills(): Skill[] {
  return [
    {
      id: "muscle-reinforcement",
      name: "肌肉強化",
      description: "反覆完成力量鍛鍊任務後，刻進身體的被動技能。",
      level: 0,
      xp: 0,
      sourceTag: "pushups",
      effect: { type: "dice_bonus", stat: "str", valuePerLevel: 1 },
    },
    {
      id: "word-blade",
      name: "言靈之刃",
      description: "反覆完成寫作任務後，鍛造出的被動技能。",
      level: 0,
      xp: 0,
      sourceTag: "writing",
      effect: { type: "dice_bonus", stat: "craft", valuePerLevel: 1 },
    },
    {
      id: "logic-strike",
      name: "邏輯衝擊",
      description: "反覆完成程式任務後，磨利的被動技能。",
      level: 0,
      xp: 0,
      sourceTag: "coding",
      effect: { type: "dice_bonus", stat: "focus", valuePerLevel: 1 },
    },
    {
      id: "presence",
      name: "存在感",
      description: "反覆主動接觸真實的人之後，獲得的被動技能。",
      level: 0,
      xp: 0,
      sourceTag: "sales",
      effect: { type: "dice_bonus", stat: "charisma", valuePerLevel: 1 },
    },
    {
      id: "recovery-core",
      name: "恢復核心",
      description: "反覆完成恢復任務後，於體內成形的被動技能。",
      level: 0,
      xp: 0,
      sourceTag: "recovery",
      effect: { type: "damage_reduction", valuePerLevel: 1 },
    },
    {
      id: "tactical-mind",
      name: "戰術思維",
      description: "反覆完成計畫任務後，鍛鍊出的被動技能。",
      level: 0,
      xp: 0,
      sourceTag: "planning",
      effect: { type: "dice_bonus", stat: "will", valuePerLevel: 1 },
    },
  ];
}

export const ENEMIES: Enemy[] = [
  { id: "slime-of-resistance", name: "抗拒史萊姆", hp: 10, attack: 2, defense: 1 },
  { id: "procrastination-imp", name: "拖延小鬼", hp: 12, attack: 3, defense: 2 },
  { id: "doubt-wraith", name: "懷疑怨靈", hp: 15, attack: 3, defense: 3 },
  { id: "burnout-golem", name: "倦怠魔像", hp: 18, attack: 4, defense: 4 },
];

export function enemyForBattle(battlesWon: number): Enemy {
  return ENEMIES[battlesWon % ENEMIES.length];
}

const BASE_STATS: Record<StatKey, number> = {
  str: 1,
  vit: 1,
  focus: 1,
  craft: 1,
  will: 1,
  charisma: 1,
};

export function createInitialPlayer(): Player {
  return {
    id: "player-1",
    name: "獵人",
    level: 1,
    xp: 0,
    hp: 20,
    maxHp: 20,
    stats: { ...BASE_STATS },
    skills: createInitialSkills(),
  };
}

export function createInitialGameState(): GameState {
  return {
    awakened: false,
    profile: null,
    player: createInitialPlayer(),
    dayKey: "",
    dayNumber: 0,
    dailyQuests: [],
    tagCounts: {},
    battleKeys: 0,
    questsCompleted: 0,
    battlesWon: 0,
    battle: null,
    lastGrowth: null,
    lastBattle: null,
    lastProof: null,
  };
}
