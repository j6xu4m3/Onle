import { enemyForBattle } from "./sample-data";
import {
  damageReduction,
  diceBonusForStat,
  nextUnlockText,
} from "./skill-rules";
import {
  AttackOption,
  BattleOutcome,
  BattleState,
  GameState,
  Player,
  RoundLog,
  StatKey,
  STAT_KEYS,
} from "./types";

export type Rng = () => number;

export function rollD6(rng: Rng = Math.random): number {
  return Math.floor(rng() * 6) + 1;
}

export const ATTACK_LABELS: Record<StatKey, string> = {
  str: "力量強擊",
  vit: "體魄衝撞",
  focus: "專注穿刺",
  craft: "創造爆發",
  will: "意志破擊",
  charisma: "威壓震懾",
};

// 每個屬性對應一種戰技。擲骰加成只來自「反覆完成現實任務」習得的被動技能。
export function getAttackOptions(player: Player): AttackOption[] {
  return STAT_KEYS.map((stat) => {
    const skill = player.skills.find(
      (s) => s.level > 0 && s.effect.type === "dice_bonus" && s.effect.stat === stat
    );
    return {
      stat,
      label: ATTACK_LABELS[stat],
      statValue: player.stats[stat],
      skillBonus: diceBonusForStat(player.skills, stat),
      skillName: skill?.name,
    };
  });
}

// 系統自動選擇宿主目前最強的戰技（屬性＋技能加成最高者）。
export function pickBestAttack(player: Player): AttackOption {
  return getAttackOptions(player).reduce((best, option) =>
    option.statValue + option.skillBonus > best.statValue + best.skillBonus
      ? option
      : best
  );
}

export function startBattle(state: GameState): BattleState {
  const enemy = enemyForBattle(state.battlesWon);
  return {
    enemy,
    enemyHp: enemy.hp,
    playerHp: state.player.hp,
    round: 0,
    log: [],
    finished: false,
    victory: false,
  };
}

// 消耗一把挑戰鑰匙，開啟戰鬥之門。
export function openBattleGate(state: GameState): GameState {
  if (state.battle || state.battleKeys <= 0) {
    return state;
  }
  return {
    ...state,
    battle: startBattle(state),
    battleKeys: state.battleKeys - 1,
  };
}

// 宿主攻擊總值 = d6 + 屬性 + 相關技能加成
// 敵人防禦總值 = d6 + 敵人防禦
// 傷害 = max(1, 攻擊總值 - 防禦總值)
// 敵人若存活則反擊：對上 d6 + 體力/2 的防禦，再扣除減傷被動。
export function resolveBattleRound(
  player: Player,
  battle: BattleState,
  stat: StatKey,
  rng: Rng = Math.random
): BattleState {
  if (battle.finished) {
    return battle;
  }

  const playerRoll = rollD6(rng);
  const statValue = player.stats[stat];
  const skillBonus = diceBonusForStat(player.skills, stat);
  const playerTotal = playerRoll + statValue + skillBonus;

  const enemyRoll = rollD6(rng);
  const enemyTotal = enemyRoll + battle.enemy.defense;

  const damage = Math.max(1, playerTotal - enemyTotal);
  const enemyHp = Math.max(0, battle.enemyHp - damage);
  const enemyDefeated = enemyHp === 0;

  let counterDamage = 0;
  let playerHp = battle.playerHp;
  if (!enemyDefeated) {
    const enemyAttackTotal = rollD6(rng) + battle.enemy.attack;
    const guardTotal =
      rollD6(rng) + Math.floor(player.stats.vit / 2) + damageReduction(player.skills);
    counterDamage = Math.max(0, enemyAttackTotal - guardTotal);
    playerHp = Math.max(0, battle.playerHp - counterDamage);
  }

  const round: RoundLog = {
    round: battle.round + 1,
    statUsed: stat,
    statValue,
    skillBonus,
    playerRoll,
    enemyRoll,
    playerTotal,
    enemyTotal,
    damage,
    enemyDefeated,
    counterDamage,
  };

  return {
    ...battle,
    enemyHp,
    playerHp,
    round: round.round,
    log: [...battle.log, round],
    finished: enemyDefeated || playerHp === 0,
    victory: enemyDefeated,
  };
}

export function buildBattleOutcome(player: Player, battle: BattleState): BattleOutcome {
  return {
    enemyId: battle.enemy.id,
    enemyName: battle.enemy.name,
    victory: battle.victory,
    rounds: battle.round,
    damageDealt: battle.log.reduce((sum, r) => sum + r.damage, 0),
    damageTaken: battle.log.reduce((sum, r) => sum + r.counterDamage, 0),
    nextUnlock: nextUnlockText(player.skills),
  };
}

// 結束戰鬥並記錄結果。試煉後宿主會恢復；
// 戰鬥永遠不會給予屬性或技能 XP——只有現實任務可以。
export function finishBattle(state: GameState): GameState {
  if (!state.battle || !state.battle.finished) {
    return state;
  }
  const outcome = buildBattleOutcome(state.player, state.battle);
  return {
    ...state,
    player: { ...state.player, hp: state.player.maxHp },
    battlesWon: state.battlesWon + (outcome.victory ? 1 : 0),
    battle: null,
    lastBattle: outcome,
  };
}
