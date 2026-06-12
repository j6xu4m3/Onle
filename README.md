# Solo System

A real-life powered RPG where your real-world actions train your character,
unlock skills, and affect dice battles.

Solo System 是一款現實行動驅動的 RPG。你在現實中完成任務，遊戲中的角色才會成長、
習得技能，並在骰子戰鬥中變強。

This is **not** a todo app, habit tracker, or project manager. Real-world quest
completion is the only source of power; the dice battle is where that power is
tested; skills are memories of repeated real-world behavior.

## Core Loop

Real Quest → Proof → Stat Growth → Skill Learning → Dice Battle → Next Quest

1. Player receives one real-world quest (e.g. "Complete 10 push-ups").
2. Player completes it in real life and submits simple proof (checkbox + note).
3. The system applies stat growth (e.g. STR +2, VIT +1) and skill XP.
4. Every 3 XP in the same skill unlocks or levels it up
   (Muscle Reinforcement Lv.1 = +1 to STR battle rolls).
5. Completing a quest opens the battle gate: the player fights an enemy with
   dice. Attack total = d6 + stat + skill bonus vs enemy d6 + defense.
6. Battle result shows damage, win/loss, and the next unlock. Battles never
   grow the character — only real quests do.

## Run

```bash
npm install
npm start        # Expo dev server; press i / a / w for iOS / Android / web
npm run typecheck
```

## Tech

Expo · React Native · TypeScript · Expo Router · AsyncStorage (local only —
no auth, no backend, no AI, deterministic sample quests).

## Structure

```
app/                  Expo Router screens
  index.tsx           Title screen
  status.tsx          Status window (level, stats, HP, skills, today's quest)
  quest.tsx           Current real-world quest
  proof.tsx           Proof submission (checkbox + note)
  growth.tsx          Growth result (stat gains, skill XP, unlocks)
  battle.tsx          Dice battle
  battle-result.tsx   Battle result + next quest
src/
  game/
    types.ts          Core domain types
    sample-data.ts    Deterministic quests, skills, enemies
    growth-rules.ts   Quest → stat/skill/XP growth (the only growth path)
    skill-rules.ts    3 XP per skill level, dice bonuses, damage reduction
    dice-battle.ts    d6 battle resolver
  storage/
    local-store.ts    AsyncStorage persistence
    use-game-state.ts Screen-level state hook
  components/         SystemPanel, SystemButton, StatRow, SkillCard,
                      QuestCard, DiceRollPanel
```
