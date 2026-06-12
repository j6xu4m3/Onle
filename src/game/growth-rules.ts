import { currentQuest } from "./sample-data";
import { gainSkillXp } from "./skill-rules";
import {
  GameState,
  GrowthSummary,
  Proof,
  StatKey,
} from "./types";

// Player XP granted per cleared real-world quest. This is the ONLY way the
// character grows: there is no in-app action that raises stats or XP.
export const QUEST_PLAYER_XP = 5;
export const PLAYER_XP_PER_LEVEL = 10;
export const BASE_MAX_HP = 20;
export const MAX_HP_PER_LEVEL = 2;

export function playerLevelForXp(xp: number): number {
  return Math.floor(xp / PLAYER_XP_PER_LEVEL) + 1;
}

export function maxHpForLevel(level: number): number {
  return BASE_MAX_HP + (level - 1) * MAX_HP_PER_LEVEL;
}

// Applies the growth from one real-world quest completion: stat gains,
// skill XP (which may unlock or level up a passive skill), and player XP.
// Marks the quest completed, advances to the next quest, and arms the
// dice battle gate.
export function applyQuestGrowth(state: GameState, proof: Proof): GameState {
  const quest = currentQuest(state);
  const player = state.player;

  const stats = { ...player.stats };
  for (const [key, gain] of Object.entries(quest.statGains)) {
    const stat = key as StatKey;
    stats[stat] += gain ?? 0;
  }

  let skills = player.skills;
  let skillName: string | undefined;
  let skillLevelBefore = 0;
  let skillLevelAfter = 0;
  let skillUnlocked = false;
  let skillLeveledUp = false;
  if (quest.skillXpTargetId) {
    skills = player.skills.map((skill) => {
      if (skill.id !== quest.skillXpTargetId) {
        return skill;
      }
      const result = gainSkillXp(skill, quest.skillXpGain);
      skillName = skill.name;
      skillLevelBefore = skill.level;
      skillLevelAfter = result.skill.level;
      skillUnlocked = result.unlocked;
      skillLeveledUp = result.leveledUp;
      return result.skill;
    });
  }

  const xp = player.xp + QUEST_PLAYER_XP;
  const level = playerLevelForXp(xp);
  const playerLeveledUp = level > player.level;
  const maxHp = maxHpForLevel(level);
  const hp = playerLeveledUp ? maxHp : Math.min(player.hp, maxHp);

  const growth: GrowthSummary = {
    questId: quest.id,
    questTitle: quest.title,
    statGains: quest.statGains,
    skillId: quest.skillXpTargetId,
    skillName,
    skillXpGained: quest.skillXpTargetId ? quest.skillXpGain : 0,
    skillLevelBefore,
    skillLevelAfter,
    skillUnlocked,
    skillLeveledUp,
    playerXpGained: QUEST_PLAYER_XP,
    playerLeveledUp,
    playerLevel: level,
  };

  let quests = state.quests.map((q, index) =>
    index === state.questIndex ? { ...q, completed: true } : q
  );
  // When the whole cycle is cleared, start a fresh cycle.
  if (quests.every((q) => q.completed)) {
    quests = quests.map((q) => ({ ...q, completed: false }));
  }

  return {
    ...state,
    player: { ...player, stats, skills, xp, level, maxHp, hp },
    quests,
    questIndex: (state.questIndex + 1) % quests.length,
    questsCompleted: state.questsCompleted + 1,
    battleReady: true,
    lastGrowth: growth,
    lastProof: proof,
  };
}
