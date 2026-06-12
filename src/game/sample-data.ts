import { Enemy, GameState, Player, RealQuest, Skill, StatKey } from "./types";

// Deterministic sample content for the MVP. No backend, no AI generation.

export function createInitialSkills(): Skill[] {
  return [
    {
      id: "muscle-reinforcement",
      name: "Muscle Reinforcement",
      description:
        "A passive skill learned by repeatedly completing strength quests.",
      level: 0,
      xp: 0,
      sourceTag: "pushups",
      effect: { type: "dice_bonus", stat: "str", valuePerLevel: 1 },
    },
    {
      id: "word-blade",
      name: "Word Blade",
      description:
        "A passive skill forged by repeatedly completing writing quests.",
      level: 0,
      xp: 0,
      sourceTag: "writing",
      effect: { type: "dice_bonus", stat: "craft", valuePerLevel: 1 },
    },
    {
      id: "logic-strike",
      name: "Logic Strike",
      description:
        "A passive skill sharpened by repeatedly completing coding quests.",
      level: 0,
      xp: 0,
      sourceTag: "coding",
      effect: { type: "dice_bonus", stat: "focus", valuePerLevel: 1 },
    },
    {
      id: "presence",
      name: "Presence",
      description:
        "A passive skill earned by repeatedly reaching out to real people.",
      level: 0,
      xp: 0,
      sourceTag: "sales",
      effect: { type: "dice_bonus", stat: "charisma", valuePerLevel: 1 },
    },
    {
      id: "recovery-core",
      name: "Recovery Core",
      description:
        "A passive skill grown by repeatedly completing recovery quests.",
      level: 0,
      xp: 0,
      sourceTag: "recovery",
      effect: { type: "damage_reduction", valuePerLevel: 1 },
    },
    {
      id: "tactical-mind",
      name: "Tactical Mind",
      description:
        "A passive skill trained by repeatedly completing planning quests.",
      level: 0,
      xp: 0,
      sourceTag: "planning",
      effect: { type: "dice_bonus", stat: "will", valuePerLevel: 1 },
    },
  ];
}

export function createSampleQuests(): RealQuest[] {
  return [
    {
      id: "quest-pushups-001",
      title: "Strength Training: 10 Push-ups",
      description: "Complete 10 push-ups in the real world.",
      tag: "pushups",
      minimumCompletion: "Complete at least 5 push-ups if energy is low.",
      proofPrompt: "Confirm that you completed the push-ups.",
      statGains: { str: 2, vit: 1 },
      skillXpTargetId: "muscle-reinforcement",
      skillXpGain: 1,
      completed: false,
    },
    {
      id: "quest-writing-001",
      title: "Word Forging: Write 200 Words",
      description: "Write at least 200 words of anything real: journal, post, draft.",
      tag: "writing",
      minimumCompletion: "Write at least 50 words if energy is low.",
      proofPrompt: "Confirm that you wrote the words.",
      statGains: { craft: 2, focus: 1 },
      skillXpTargetId: "word-blade",
      skillXpGain: 1,
      completed: false,
    },
    {
      id: "quest-coding-001",
      title: "Logic Training: 25 Minutes of Coding",
      description: "Do one focused 25-minute coding session in the real world.",
      tag: "coding",
      minimumCompletion: "Do at least 10 focused minutes if energy is low.",
      proofPrompt: "Confirm that you finished the coding session.",
      statGains: { focus: 2, craft: 1 },
      skillXpTargetId: "logic-strike",
      skillXpGain: 1,
      completed: false,
    },
    {
      id: "quest-sales-001",
      title: "Outreach Trial: Contact One Person",
      description:
        "Reach out to one real person: a message, a call, or a pitch.",
      tag: "sales",
      minimumCompletion: "Draft and send at least one short message.",
      proofPrompt: "Confirm that you made the contact.",
      statGains: { charisma: 2, will: 1 },
      skillXpTargetId: "presence",
      skillXpGain: 1,
      completed: false,
    },
    {
      id: "quest-recovery-001",
      title: "Recovery Rite: 10 Minutes of Real Rest",
      description:
        "Take 10 minutes of deliberate rest: stretch, breathe, or walk. No screens.",
      tag: "recovery",
      minimumCompletion: "Take at least 3 screen-free minutes if pressed.",
      proofPrompt: "Confirm that you completed the rest.",
      statGains: { vit: 2, will: 1 },
      skillXpTargetId: "recovery-core",
      skillXpGain: 1,
      completed: false,
    },
    {
      id: "quest-planning-001",
      title: "Tactical Planning: Tomorrow's Top 3",
      description: "Write down the three most important actions for tomorrow.",
      tag: "planning",
      minimumCompletion: "Write down at least one action if energy is low.",
      proofPrompt: "Confirm that you wrote the plan.",
      statGains: { focus: 2, will: 1 },
      skillXpTargetId: "tactical-mind",
      skillXpGain: 1,
      completed: false,
    },
  ];
}

export const ENEMIES: Enemy[] = [
  { id: "slime-of-resistance", name: "Slime of Resistance", hp: 10, attack: 2, defense: 1 },
  { id: "procrastination-imp", name: "Procrastination Imp", hp: 12, attack: 3, defense: 2 },
  { id: "doubt-wraith", name: "Doubt Wraith", hp: 15, attack: 3, defense: 3 },
  { id: "burnout-golem", name: "Burnout Golem", hp: 18, attack: 4, defense: 4 },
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
    name: "Hunter",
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
    player: createInitialPlayer(),
    quests: createSampleQuests(),
    questIndex: 0,
    questsCompleted: 0,
    battlesWon: 0,
    battleReady: false,
    battle: null,
    lastGrowth: null,
    lastBattle: null,
    lastProof: null,
  };
}

export function currentQuest(state: GameState): RealQuest {
  return state.quests[state.questIndex];
}
