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

const ATTACK_LABELS: Record<StatKey, string> = {
  str: "Power Strike",
  vit: "Bulwark Slam",
  focus: "Focus Pierce",
  craft: "Craft Surge",
  will: "Will Break",
  charisma: "Commanding Blow",
};

// One attack per stat. The dice bonus comes only from skills learned through
// repeated real-world quests of the matching type.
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

// Player attack total = d6 + selected stat + related skill bonus.
// Enemy defense total = d6 + enemy defense.
// Damage = max(1, player attack total - enemy defense total).
// If the enemy survives, it counterattacks against a d6 + VIT/2 guard,
// reduced further by damage_reduction passives.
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

// Closes the battle and records the outcome. The player recovers after the
// trial; battles never grant stats or skill XP — only real quests do.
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
