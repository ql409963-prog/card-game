[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/ql409963-prog/card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/ql409963-prog/card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# 星火牌局 · Ember Tactics

原创离线卡牌对战游戏，为 make.fun 卡牌游戏悬赏制作。

## 怎么玩

直接用浏览器打开 `game/index.html`，无需联网、无需安装、无需构建。

- 你与熔火魔将各 30 生命、20 张牌组、开局 5 张手牌，对手手牌以牌背展示。
- 每回合 3 能量、抽 2 张；点击手牌或按数字键 1–8 出牌，点「结束回合」或按回车让 AI 行动。
- 10 种原创卡牌：攻击、护盾、治疗、燃烧、穿盾、汲魂、霜缚、抽牌加速。
- 护盾先抵挡伤害；燃烧在回合开始结算并逐回合衰减。
- 先把对手生命打到 0 获胜，可一键重开。

## 文件

- `game/index.html` — 完整可玩游戏（单文件，内嵌 CSS/JS，离线运行；标题屏、对局、胜利与败北结算）
- `main.ts` — 入口程序：把 `game/` 与 `screenshots/` 交到输出目录并写 dossier；含类型化核心规则与卡牌定义
- `vendor/makefun-game.ts` — make.fun kit 的 dossier 库，原样拷贝
- `screenshots/` — 4 张真实游戏截图（对局、标题屏、胜利、败北）
- `shots.json` — 截图场景（`?shot=play|title|win|loss&seed=1`，用真实规则推进到对应画面）
- `LICENSE` — MIT

## 设计要点

一局约 3–5 分钟；能量与手牌形成取舍：爆发、防守、治疗、燃烧滚雪球四条路线。
AI 会优先打高价值牌、低血治疗、面对多手牌时叠盾。
