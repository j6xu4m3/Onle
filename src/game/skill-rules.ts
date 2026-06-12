import { Skill, StatKey, STAT_LABELS } from "./types";

// 同一技能每累積 3 XP 即習得或升級。
// 0 XP = 未習得，3 XP = Lv.1，6 XP = Lv.2 ⋯⋯ 上限 Lv.5。
export const SKILL_XP_PER_LEVEL = 3;
export const MAX_SKILL_LEVEL = 5;

export function skillLevelForXp(xp: number): number {
  return Math.min(MAX_SKILL_LEVEL, Math.floor(xp / SKILL_XP_PER_LEVEL));
}

export function xpToNextLevel(skill: Skill): number {
  if (skill.level >= MAX_SKILL_LEVEL) {
    return 0;
  }
  return (skill.level + 1) * SKILL_XP_PER_LEVEL - skill.xp;
}

export type SkillGainResult = {
  skill: Skill;
  unlocked: boolean;
  leveledUp: boolean;
};

export function gainSkillXp(skill: Skill, amount: number): SkillGainResult {
  const xp = skill.xp + amount;
  const level = skillLevelForXp(xp);
  return {
    skill: { ...skill, xp, level },
    unlocked: skill.level === 0 && level > 0,
    leveledUp: level > skill.level,
  };
}

// 已習得技能對指定屬性擲骰的總加成。
export function diceBonusForStat(skills: Skill[], stat: StatKey): number {
  return skills
    .filter(
      (skill) =>
        skill.level > 0 &&
        skill.effect.type === "dice_bonus" &&
        skill.effect.stat === stat
    )
    .reduce((sum, skill) => sum + skill.level * skill.effect.valuePerLevel, 0);
}

// 已習得被動技能（如「恢復核心」）的總減傷。
export function damageReduction(skills: Skill[]): number {
  return skills
    .filter((skill) => skill.level > 0 && skill.effect.type === "damage_reduction")
    .reduce((sum, skill) => sum + skill.level * skill.effect.valuePerLevel, 0);
}

export function describeSkillEffect(skill: Skill): string {
  const perLevel = skill.effect.valuePerLevel;
  const statLabel = skill.effect.stat ? STAT_LABELS[skill.effect.stat] : "";
  switch (skill.effect.type) {
    case "dice_bonus":
      return `每級 +${perLevel} 點「${statLabel}」擲骰加成`;
    case "stat_bonus":
      return `每級 +${perLevel} 點「${statLabel}」`;
    case "damage_reduction":
      return `每級 -${perLevel} 點受到的傷害`;
  }
}

// 距離下一個技能解鎖／升級最近的提示文字。
export function nextUnlockText(skills: Skill[]): string {
  const candidates = skills
    .filter((skill) => skill.level < MAX_SKILL_LEVEL)
    .sort((a, b) => xpToNextLevel(a) - xpToNextLevel(b));
  const next = candidates[0];
  if (!next) {
    return "所有技能皆已達到最高等級。";
  }
  const needed = xpToNextLevel(next);
  const target =
    next.level === 0
      ? `習得「${next.name}」Lv.1`
      : `將「${next.name}」升至 Lv.${next.level + 1}`;
  return `再完成 ${needed} 次相關的現實任務，即可${target}。`;
}
