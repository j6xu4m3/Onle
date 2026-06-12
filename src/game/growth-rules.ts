import { gainSkillXp } from "./skill-rules";
import { GameState, GrowthSummary, Proof, StatKey } from "./types";

// 每完成一個現實任務獲得的宿主經驗值。
// 這是角色成長「唯一」的途徑：App 內沒有任何操作能提升屬性或經驗。
export const QUEST_PLAYER_XP = 5;
export const ALL_CLEAR_BONUS_XP = 5;
export const PLAYER_XP_PER_LEVEL = 10;
export const BASE_MAX_HP = 20;
export const MAX_HP_PER_LEVEL = 2;

export function playerLevelForXp(xp: number): number {
  return Math.floor(xp / PLAYER_XP_PER_LEVEL) + 1;
}

export function maxHpForLevel(level: number): number {
  return BASE_MAX_HP + (level - 1) * MAX_HP_PER_LEVEL;
}

// 套用一次現實任務完成的成長：屬性成長、技能 XP（可能習得或升級被動技能）、
// 宿主 XP，並發給一把「挑戰鑰匙」。今日任務全數完成另有額外獎勵。
export function applyQuestGrowth(
  state: GameState,
  questId: string,
  proof: Proof
): GameState {
  const questIndex = state.dailyQuests.findIndex((q) => q.id === questId);
  const quest = state.dailyQuests[questIndex];
  if (!quest || quest.completed) {
    return state;
  }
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

  const dailyQuests = state.dailyQuests.map((q, index) =>
    index === questIndex ? { ...q, completed: true } : q
  );
  const allClear = dailyQuests.every((q) => q.completed);
  const xpGained = QUEST_PLAYER_XP + (allClear ? ALL_CLEAR_BONUS_XP : 0);

  const xp = player.xp + xpGained;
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
    playerXpGained: xpGained,
    playerLeveledUp,
    playerLevel: level,
    battleKeysGained: 1,
    allClear,
    allClearBonusXp: allClear ? ALL_CLEAR_BONUS_XP : 0,
  };

  return {
    ...state,
    player: { ...player, stats, skills, xp, level, maxHp, hp },
    dailyQuests,
    tagCounts: {
      ...state.tagCounts,
      [quest.tag]: (state.tagCounts[quest.tag] ?? 0) + 1,
    },
    battleKeys: state.battleKeys + 1,
    questsCompleted: state.questsCompleted + 1,
    lastGrowth: growth,
    lastProof: proof,
  };
}
