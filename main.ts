/**
 * 星火牌局 Ember Tactics — original offline card battler.
 * The playable build is game/index.html (no build step, no network).
 * This module documents the typed core rules used by that build.
 */
export type CardKind = "attack" | "defense" | "heal" | "magic";

export interface CardDef {
  id: string;
  name: string;
  cost: number;
  kind: CardKind;
  description: string;
  copies: number;
}

export interface Fighter {
  name: string;
  hp: number;
  maxHp: number;
  shield: number;
  burn: number;
  energy: number;
  energyPenalty: number;
}

export const MAX_HP = 30;
export const ENERGY_PER_TURN = 3;
export const DRAW_PER_TURN = 2;
export const OPENING_HAND = 5;

export const CARD_DEFS: CardDef[] = [
  { id: "slash", name: "星火斩", cost: 1, kind: "attack", description: "造成 6 点伤害", copies: 4 },
  { id: "chop", name: "裂山击", cost: 2, kind: "attack", description: "造成 11 点伤害", copies: 2 },
  { id: "guard", name: "岩盾", cost: 1, kind: "defense", description: "获得 8 点护盾", copies: 3 },
  { id: "aegis", name: "天穹壁垒", cost: 2, kind: "defense", description: "获得 15 点护盾", copies: 1 },
  { id: "mend", name: "回春术", cost: 1, kind: "heal", description: "恢复 7 点生命", copies: 2 },
  { id: "ignite", name: "燃魂", cost: 1, kind: "magic", description: "造成 3 伤害并施加 2 燃烧", copies: 2 },
  { id: "pierce", name: "破甲箭", cost: 2, kind: "attack", description: "无视护盾造成 8 伤害", copies: 2 },
  { id: "drain", name: "汲魂", cost: 2, kind: "magic", description: "造成 5 伤害并恢复 5 生命", copies: 1 },
  { id: "frost", name: "霜缚", cost: 1, kind: "magic", description: "造成 3 伤害，对手下回合 -1 能量", copies: 2 },
  { id: "surge", name: "灵光一闪", cost: 0, kind: "magic", description: "抽 1 张牌并获得 1 能量", copies: 1 },
];

export function buildDeck(defs: CardDef[] = CARD_DEFS): CardDef[] {
  return defs.flatMap((card) => Array.from({ length: card.copies }, () => card));
}

export function shuffle<T>(items: T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Apply damage through shield unless piercing. Returns HP damage dealt. */
export function applyDamage(target: Fighter, amount: number, pierce = false): number {
  let remaining = amount;
  if (!pierce) {
    const blocked = Math.min(target.shield, remaining);
    target.shield -= blocked;
    remaining -= blocked;
  }
  target.hp = Math.max(0, target.hp - remaining);
  return remaining;
}

export function heal(target: Fighter, amount: number): number {
  const healed = Math.min(amount, target.maxHp - target.hp);
  target.hp += healed;
  return healed;
}

export function isDefeated(fighter: Fighter): boolean {
  return fighter.hp <= 0;
}

if (typeof console !== "undefined") {
  console.log("Ember Tactics: open game/index.html in a browser to play offline.");
}
