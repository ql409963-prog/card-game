# 星火牌局 · Ember Tactics

原创离线卡牌对战游戏，为 make.fun 卡牌游戏悬赏制作。

## 怎么玩

直接用浏览器打开 `game/index.html`，无需联网、无需安装、无需构建。

- 你与熔火魔将各 30 生命、20 张牌组、开局 5 张手牌。
- 每回合 3 能量、抽 2 张；点击手牌出牌，点「结束回合」让 AI 行动。
- 10 种原创卡牌：攻击、护盾、治疗、燃烧、穿盾、汲魂、霜缚、抽牌加速。
- 护盾先抵挡伤害；燃烧在回合开始结算并逐回合衰减。
- 先把对手生命打到 0 获胜，可一键重开。

## 文件

- `game/index.html` — 完整可玩游戏（单文件，内嵌 CSS/JS，离线运行）
- `main.ts` — 类型化核心规则与卡牌定义
- `LICENSE` — MIT
- `screenshots/` — 截图说明
- `transcripts/` — 制作记录

## 设计要点

一局约 3–5 分钟；能量与手牌形成取舍：爆发、防守、治疗、燃烧滚雪球四条路线。
AI 会优先打高价值牌、低血治疗、面对多手牌时叠盾。

![](https://make.fun/badge/best-card-game-20261218-0000.svg) ![](https://make.fun/badge/best-card-game-20261218-0000/ql409963-prog/card-game/rank.svg) ![](https://make.fun/badge/best-card-game-20261218-0000/ql409963-prog/card-game/reward.svg)

[make.fun 悬赏页面](https://make.fun/bounty/best-card-game-20261218-0000)
