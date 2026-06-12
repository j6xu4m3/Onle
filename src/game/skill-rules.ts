import { Skill, StatKey, STAT_LABELS } from "./types";

// Every 3 XP in the same skill unlocks or levels up that skill.
// 0 XP = locked, 3 XP = Lv.1, 6 XP = Lv.2 ... capped at Lv.5.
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

// Total dice bonus that learned skills add to rolls made with a given stat.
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

// Total damage reduction from learned passive skills (e.g. Recovery Core).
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
      return `+${perLevel} per level to ${statLabel} battle rolls`;
    case "stat_bonus":
      return `+${perLevel} per level to ${statLabel}`;
    case "damage_reduction":
      return `-${perLevel} per level to damage taken`;
  }
}

// Human-readable hint for the skill closest to its next unlock or level up.
export function nextUnlockText(skills: Skill[]): string {
  const candidates = skills
    .filter((skill) => skill.level < MAX_SKILL_LEVEL)
    .sort((a, b) => xpToNextLevel(a) - xpToNextLevel(b));
  const next = candidates[0];
  if (!next) {
    return "All skills are at max level.";
  }
  const needed = xpToNextLevel(next);
  const target =
    next.level === 0 ? `unlock ${next.name} Lv.1` : `${next.name} Lv.${next.level + 1}`;
  return `${needed} more real-world quest${needed === 1 ? "" : "s"} of that type to ${target}.`;
}
