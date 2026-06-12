# Solo System（獨自系統）

Solo System 是一款現實行動驅動的 RPG。你在現實中完成任務，遊戲中的角色才會
成長、習得技能，並在骰子戰鬥中變強。

A real-life powered RPG where your real-world actions train your character,
unlock skills, and affect dice battles.

這**不是**待辦清單、習慣追蹤器或專案管理工具。現實任務的完成是力量唯一的來源；
骰子戰鬥是力量受試煉的地方；技能是反覆現實行動的記憶。

## 核心循環

覺醒 → 每日任務 → 完成回報 → 成長結果 → 戰鬥之門 → 骰子戰鬥 → 戰鬥結果

1. 首次啟動進入「覺醒」序列：系統與宿主連結，詢問稱呼與想強化的方向（1–2 項）。
2. 系統每天生成 3 項每日任務：宿主選擇的方向＋輪替的探索任務。
   任務強度隨對應技能等級提升（例：伏地挺身 10 → 15 → 20 下）。
3. 在現實完成任務後回報（勾選＋備註），獲得能力值、技能熟練度、宿主經驗，
   以及一把「挑戰鑰匙」。今日全清另有額外經驗。
4. 同一技能每累積 3 點熟練度即習得／升級（例：「肌肉強化」Lv.1 ＝ 力量擲骰 +1）。
5. 挑戰鑰匙開啟戰鬥之門。擲骰攻擊：d6 ＋ 能力值 ＋ 技能加成，對上敵方 d6 ＋ 防禦。
   系統自動選擇宿主最強的戰技；骰子有滾動演出。
6. 戰鬥永遠不會讓角色變強——只有現實任務可以。

「系統了解宿主」目前以本地確定性規則實作（觀測完成次數、調整任務強度與探索輪替），
尚未接上 AI 後端。

## 執行

```bash
npm install
npm start        # Expo 開發伺服器；遠端環境用 npx expo start --tunnel
npm run typecheck
```

## 技術

Expo · React Native · TypeScript · Expo Router · AsyncStorage
（純本地——無登入、無後端、無 AI、確定性任務生成）

## 結構

```
app/                  Expo Router 畫面
  index.tsx           標題畫面（系統連線）
  awakening.tsx       覺醒序列（系統訊息 → 稱呼 → 強化方向）
  status.tsx          狀態視窗（等級、能力值、生命、技能、每日任務）
  quest.tsx           每日任務清單與系統觀測
  proof.tsx           完成回報（勾選＋備註）
  growth.tsx          成長結果（能力成長、技能熟練、習得／升級）
  battle.tsx          骰子戰鬥（擲骰動畫、單鍵最強戰技）
  battle-result.tsx   戰鬥結果與系統提示
src/
  game/
    types.ts          核心型別
    sample-data.ts    技能、敵人、初始狀態（確定性資料）
    daily-quests.ts   每日任務生成與「系統觀測宿主」規則
    growth-rules.ts   任務 → 成長（唯一的成長途徑）
    skill-rules.ts    每 3 熟練度升一級、擲骰加成、減傷
    dice-battle.ts    d6 戰鬥結算、挑戰鑰匙之門
  storage/
    local-store.ts    AsyncStorage 持久化（跨日自動刷新任務）
    use-game-state.ts 畫面層狀態 hook
  components/         SystemPanel、SystemButton、StatRow、SkillCard、
                      QuestCard、DiceRollPanel、ProgressBar
```
