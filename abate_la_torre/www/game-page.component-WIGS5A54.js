import {
  ToastController
} from "./chunk-RHNZGRI5.js";
import "./chunk-54FVMDQY.js";
import {
  Component,
  Router,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵarrowFunction,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-DZIAGXAQ.js";
import "./chunk-NHWM3LM7.js";
import "./chunk-TFA2Z5LL.js";
import "./chunk-T2UE3WPJ.js";
import "./chunk-7FQHTU4O.js";
import "./chunk-P64JEH6T.js";
import "./chunk-3JURHGCQ.js";
import "./chunk-T5G66Q2B.js";
import "./chunk-B2FR76ZV.js";
import "./chunk-KQQH3YTO.js";
import "./chunk-DI3VEDFV.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-GOMI4DH3.js";

// src/app/game-page/game-page.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.name;
var arrowFn0 = (ctx, view) => (x) => {
  const \u0275$index_101_r5 = \u0275\u0275restoreView(view).$index;
  return \u0275\u0275resetView(x.enemyIndex === \u0275$index_101_r5);
};
var _forTrack2 = ($index, $item) => $item.enemyIndex;
var _forTrack3 = ($index, $item) => $item.uid;
function GamePageComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 6)(1, "div", 37)(2, "h2", 38);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "p", 39);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "button", 40);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_10_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.navigateAfterCombat());
    });
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("result-win", ctx_r1.gameStatus() === "victory")("result-lose", ctx_r1.gameStatus() === "defeat");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.gameStatus() === "victory" ? "\xA1VICTORIA!" : "DERROTA");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.gameStatus() === "victory" ? "Has derrotado a todos los enemigos del piso " + ctx_r1.floor : "Has sido derrotado en el piso " + ctx_r1.floor, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.gameStatus() === "victory" ? "Ir al mapa" : "Volver al inicio", " ");
  }
}
function GamePageComponent_For_19_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "BLOQUEADO");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_For_19_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const dmg_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classProp("dmg-crit", dmg_r3.isCrit);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u2212", dmg_r3.amount);
  }
}
function GamePageComponent_For_19_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 42);
    \u0275\u0275conditionalCreate(1, GamePageComponent_For_19_Conditional_0_Conditional_1_Template, 2, 0, "span")(2, GamePageComponent_For_19_Conditional_0_Conditional_2_Template, 2, 3, "span", 43);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const dmg_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("left", dmg_r3.x, "%")("top", dmg_r3.y, "%");
    \u0275\u0275classProp("floating-crit", dmg_r3.isCrit)("floating-block", dmg_r3.amount === 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(dmg_r3.isBlock && dmg_r3.amount === 0 ? 1 : 2);
  }
}
function GamePageComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GamePageComponent_For_19_Conditional_0_Template, 3, 9, "div", 41);
  }
  if (rf & 2) {
    const dmg_r3 = ctx.$implicit;
    \u0275\u0275conditional(dmg_r3.target === "player" ? 0 : -1);
  }
}
function GamePageComponent_For_21_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 45);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const msg_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("left", msg_r4.x, "%")("top", msg_r4.y, "%");
    \u0275\u0275classProp("msg-info", msg_r4.kind === "info")("msg-block", msg_r4.kind === "block")("msg-turn", msg_r4.kind === "turn")("msg-victory", msg_r4.kind === "victory")("msg-defeat", msg_r4.kind === "defeat");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", msg_r4.text, " ");
  }
}
function GamePageComponent_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GamePageComponent_For_21_Conditional_0_Template, 2, 15, "div", 44);
  }
  if (rf & 2) {
    const msg_r4 = ctx.$implicit;
    \u0275\u0275conditional(msg_r4.target === "player" ? 0 : -1);
  }
}
function GamePageComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F6E1} ", ctx_r1.player.block);
  }
}
function GamePageComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 21);
    \u0275\u0275text(1, "\u{1F6E1} 0");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" \xB7 ", ctx_r1.danger ? "Da\xF1o previsto: " + ctx_r1.danger : "Sin da\xF1o previsto", " ");
  }
}
function GamePageComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 24)(1, "span", 46);
    \u0275\u0275text(2, "Cargando enemigos...");
    \u0275\u0275domElementEnd()();
  }
}
function GamePageComponent_Conditional_38_For_2_For_3_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "BLOQUEADO");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_38_For_2_For_3_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const dmg_r8 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classProp("dmg-crit", dmg_r8.isCrit);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u2212", dmg_r8.amount);
  }
}
function GamePageComponent_Conditional_38_For_2_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 42);
    \u0275\u0275conditionalCreate(1, GamePageComponent_Conditional_38_For_2_For_3_Conditional_0_Conditional_1_Template, 2, 0, "span")(2, GamePageComponent_Conditional_38_For_2_For_3_Conditional_0_Conditional_2_Template, 2, 3, "span", 43);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const dmg_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("left", dmg_r8.x, "%")("top", dmg_r8.y, "%");
    \u0275\u0275classProp("floating-crit", dmg_r8.isCrit)("floating-block", dmg_r8.amount === 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(dmg_r8.isBlock && dmg_r8.amount === 0 ? 1 : 2);
  }
}
function GamePageComponent_Conditional_38_For_2_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GamePageComponent_Conditional_38_For_2_For_3_Conditional_0_Template, 3, 9, "div", 41);
  }
  if (rf & 2) {
    const dmg_r8 = ctx.$implicit;
    const \u0275$index_101_r7 = \u0275\u0275nextContext().$index;
    \u0275\u0275conditional(dmg_r8.target === "enemy" && dmg_r8.enemyIndex === \u0275$index_101_r7 ? 0 : -1);
  }
}
function GamePageComponent_Conditional_38_For_2_For_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 45);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const msg_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("left", msg_r9.x, "%")("top", msg_r9.y, "%");
    \u0275\u0275classProp("msg-info", msg_r9.kind === "info")("msg-block", msg_r9.kind === "block")("msg-turn", msg_r9.kind === "turn")("msg-victory", msg_r9.kind === "victory")("msg-defeat", msg_r9.kind === "defeat");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", msg_r9.text, " ");
  }
}
function GamePageComponent_Conditional_38_For_2_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GamePageComponent_Conditional_38_For_2_For_5_Conditional_0_Template, 2, 15, "div", 44);
  }
  if (rf & 2) {
    const msg_r9 = ctx.$implicit;
    const \u0275$index_101_r7 = \u0275\u0275nextContext().$index;
    \u0275\u0275conditional(msg_r9.target === "enemy" && msg_r9.enemyIndex === \u0275$index_101_r7 ? 0 : -1);
  }
}
function GamePageComponent_Conditional_38_For_2_Conditional_6_For_2_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 56);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const intent_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("\u2694 ", intent_r10.damage, "", intent_r10.isCrit ? " cr\xEDtico" : "");
  }
}
function GamePageComponent_Conditional_38_For_2_Conditional_6_For_2_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const intent_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F6E1} ", intent_r10.block);
  }
}
function GamePageComponent_Conditional_38_For_2_Conditional_6_For_2_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_38_For_2_Conditional_6_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 55);
    \u0275\u0275conditionalCreate(1, GamePageComponent_Conditional_38_For_2_Conditional_6_For_2_Conditional_0_Conditional_1_Template, 2, 2, "span", 56);
    \u0275\u0275conditionalCreate(2, GamePageComponent_Conditional_38_For_2_Conditional_6_For_2_Conditional_0_Conditional_2_Template, 2, 1, "span", 57);
    \u0275\u0275conditionalCreate(3, GamePageComponent_Conditional_38_For_2_Conditional_6_For_2_Conditional_0_Conditional_3_Template, 2, 0, "span");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 58);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const intent_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("intent-attack", intent_r10.damage > 0)("intent-defend", intent_r10.block > 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(intent_r10.damage > 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(intent_r10.block > 0 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(intent_r10.damage === 0 && intent_r10.block === 0 ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(intent_r10.action.name);
  }
}
function GamePageComponent_Conditional_38_For_2_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GamePageComponent_Conditional_38_For_2_Conditional_6_For_2_Conditional_0_Template, 6, 8);
  }
  if (rf & 2) {
    const intent_r10 = ctx.$implicit;
    const \u0275$index_101_r7 = \u0275\u0275nextContext(2).$index;
    \u0275\u0275conditional(intent_r10.enemyIndex === \u0275$index_101_r7 ? 0 : -1);
  }
}
function GamePageComponent_Conditional_38_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 50);
    \u0275\u0275repeaterCreate(1, GamePageComponent_Conditional_38_For_2_Conditional_6_For_2_Template, 1, 1, null, null, _forTrack2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.enemyIntents());
  }
}
function GamePageComponent_Conditional_38_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const enemy_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F6E1} ", enemy_r11.block);
  }
}
function GamePageComponent_Conditional_38_For_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 21);
    \u0275\u0275text(1, "\u{1F6E1} 0");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_38_For_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "button", 59);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r11 = \u0275\u0275nextContext();
    const enemy_r11 = ctx_r11.$implicit;
    const \u0275$index_101_r7 = ctx_r11.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("target-active", ctx_r1.selectedEnemyIndex === \u0275$index_101_r7);
    \u0275\u0275attribute("aria-pressed", ctx_r1.selectedEnemyIndex === \u0275$index_101_r7)("aria-label", "Seleccionar " + enemy_r11.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedEnemyIndex === \u0275$index_101_r7 ? "Objetivo" : "Elegir", " ");
  }
}
function GamePageComponent_Conditional_38_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 48);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_38_For_2_Template_div_click_0_listener() {
      const \u0275$index_101_r7 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectEnemy(\u0275$index_101_r7));
    });
    \u0275\u0275domElementStart(1, "div", 49);
    \u0275\u0275repeaterCreate(2, GamePageComponent_Conditional_38_For_2_For_3_Template, 1, 1, null, null, _forTrack0);
    \u0275\u0275repeaterCreate(4, GamePageComponent_Conditional_38_For_2_For_5_Template, 1, 1, null, null, _forTrack0);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(6, GamePageComponent_Conditional_38_For_2_Conditional_6_Template, 3, 0, "div", 50);
    \u0275\u0275domElementStart(7, "p", 9);
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(9, "div", 51);
    \u0275\u0275domElement(10, "img", 52);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(11, "div", 13)(12, "div", 14)(13, "span", 15);
    \u0275\u0275text(14, "Vida");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(15, "span", 16);
    \u0275\u0275text(16);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(17, "div", 17);
    \u0275\u0275domElement(18, "div", 53);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(19, "div", 19);
    \u0275\u0275conditionalCreate(20, GamePageComponent_Conditional_38_For_2_Conditional_20_Template, 2, 1, "span", 20)(21, GamePageComponent_Conditional_38_For_2_Conditional_21_Template, 2, 0, "span", 21);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(22, GamePageComponent_Conditional_38_For_2_Conditional_22_Template, 2, 5, "button", 54);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const enemy_r11 = ctx.$implicit;
    const \u0275$index_101_r7 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("enemy-selected", ctx_r1.selectedEnemyIndex === \u0275$index_101_r7)("enemy-dead", enemy_r11.hp <= 0);
    \u0275\u0275attribute("aria-label", "Seleccionar " + enemy_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.floatingDamage());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.floatingMessages());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(enemy_r11.hp > 0 && ctx_r1.enemyIntents().some(\u0275\u0275arrowFunction(18, arrowFn0, ctx)) ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(enemy_r11.name);
    \u0275\u0275advance();
    \u0275\u0275classProp("attack-backward", ctx_r1.attackAnimation()?.enemyIndex === \u0275$index_101_r7 && ctx_r1.attackAnimation()?.incoming)("hit-impact", ctx_r1.attackAnimation()?.enemyIndex === \u0275$index_101_r7 && !ctx_r1.attackAnimation()?.incoming);
    \u0275\u0275advance();
    \u0275\u0275domProperty("src", enemy_r11.img);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", enemy_r11.hp, " / ", enemy_r11.maxHp);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.hpPercent(enemy_r11), "%");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(enemy_r11.block > 0 ? 20 : 21);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.turn() === "player" && enemy_r11.hp > 0 ? 22 : -1);
  }
}
function GamePageComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 25);
    \u0275\u0275repeaterCreate(1, GamePageComponent_Conditional_38_For_2_Template, 23, 19, "div", 47, _forTrack1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.enemies());
  }
}
function GamePageComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 32);
    \u0275\u0275text(1, "Cargando cartas...");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "p", 32);
    \u0275\u0275text(1, " No se han podido cargar las cartas. ");
    \u0275\u0275domElementStart(2, "button", 60);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_49_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadCards());
    });
    \u0275\u0275text(3, "Reintentar");
    \u0275\u0275domElementEnd()();
  }
}
function GamePageComponent_Conditional_50_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 62);
    \u0275\u0275animateEnter("deal");
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_50_For_2_Template_button_click_0_listener() {
      const card_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.playCard(card_r15));
    });
    \u0275\u0275domElementStart(1, "span", 63);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElement(3, "div", 64);
    \u0275\u0275domElementStart(4, "span", 65);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "span", 66);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const card_r15 = ctx.$implicit;
    const $index_r16 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%order", $index_r16);
    \u0275\u0275classProp("heavy", card_r15.id === 3)("card-attack", card_r15.type === "attack")("card-skill", card_r15.type === "skill")("card-power", card_r15.type === "power")("card-played", ctx_r1.playedCardId === card_r15.uid)("card-disabled", !ctx_r1.canPlayCard(card_r15))("card-targetable", card_r15.target === "enemy" && ctx_r1.canPlayCard(card_r15));
    \u0275\u0275domProperty("disabled", !ctx_r1.canPlayCard(card_r15));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r15.cost);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r15.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r15.desc);
  }
}
function GamePageComponent_Conditional_50_ForEmpty_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 32);
    \u0275\u0275text(1, "No tienes cartas en la mano");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 33);
    \u0275\u0275repeaterCreate(1, GamePageComponent_Conditional_50_For_2_Template, 8, 20, "button", 61, _forTrack3, false, GamePageComponent_Conditional_50_ForEmpty_3_Template, 2, 0, "p", 32);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.hand());
  }
}
function GamePageComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 32);
    \u0275\u0275text(1, "Esperando a que los enemigos terminen su turno...");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 32);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.targetName ? "Objetivo: " + ctx_r1.targetName : "Elige un enemigo para atacar", " \xB7 Al pasar turno, descartas tu mano. ");
  }
}
var _GamePageComponent = class _GamePageComponent {
  constructor() {
    this.nickname = "";
    this.room = localStorage.getItem("map.current") ?? "";
    this.floor = this.room === "boss" ? 9 : /^[a-h][1-4]$/.test(this.room) ? this.room.charCodeAt(0) - 96 : 1;
    this.tier = this.room === "boss" ? "boss" : localStorage.getItem("map.encounter") === "elite" ? "elite" : "normal";
    this.MAX_ENERGY = 3;
    this.energy = signal(
      3,
      ...ngDevMode ? [{ debugName: "energy" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.player = {
      name: "Viajero",
      hp: 100,
      maxHp: 100,
      block: 0
    };
    this.STARTER_DECK_IDS = [1, 1, 1, 1, 1, 2, 2, 2, 2, 3];
    this.HAND_SIZE = 5;
    this.MAX_DECK_SIZE = 10;
    this.drawPile = signal(
      [],
      ...ngDevMode ? [{ debugName: "drawPile" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hand = signal(
      [],
      ...ngDevMode ? [{ debugName: "hand" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.discardPile = signal(
      [],
      ...ngDevMode ? [{ debugName: "discardPile" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.exhaustedPile = signal(
      [],
      ...ngDevMode ? [{ debugName: "exhaustedPile" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deck = signal(
      [],
      ...ngDevMode ? [{ debugName: "deck" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cards = signal(
      [],
      ...ngDevMode ? [{ debugName: "cards" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loadingCards = signal(
      true,
      ...ngDevMode ? [{ debugName: "loadingCards" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loadCardsError = signal(
      false,
      ...ngDevMode ? [{ debugName: "loadCardsError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.enemies = signal(
      [],
      ...ngDevMode ? [{ debugName: "enemies" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.enemyDefs = signal(
      [],
      ...ngDevMode ? [{ debugName: "enemyDefs" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.enemyIntents = signal(
      [],
      ...ngDevMode ? [{ debugName: "enemyIntents" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loadingEnemies = signal(
      true,
      ...ngDevMode ? [{ debugName: "loadingEnemies" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loadError = signal(
      false,
      ...ngDevMode ? [{ debugName: "loadError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.playedCardId = null;
    this.resolvingCard = signal(
      false,
      ...ngDevMode ? [{ debugName: "resolvingCard" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.attackAnimation = signal(
      null,
      ...ngDevMode ? [{ debugName: "attackAnimation" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedEnemyIndex = null;
    this.targetToastOpen = false;
    this.toastController = inject(ToastController);
    this.nextUid = 0;
    this.turn = signal(
      "player",
      ...ngDevMode ? [{ debugName: "turn" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.gameStatus = signal(
      "playing",
      ...ngDevMode ? [{ debugName: "gameStatus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.floatingDamage = signal(
      [],
      ...ngDevMode ? [{ debugName: "floatingDamage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.floatingMessages = signal(
      [],
      ...ngDevMode ? [{ debugName: "floatingMessages" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.floatId = 0;
    this.messageId = 0;
    this.router = inject(Router);
  }
  get danger() {
    return Math.max(0, this.enemyIntents().reduce((sum, intent) => sum + (this.enemies()[intent.enemyIndex]?.hp > 0 ? intent.damage : 0), 0) - this.player.block);
  }
  get targetName() {
    const enemy = this.enemies()[this.selectedEnemyIndex ?? -1];
    return enemy?.hp > 0 ? enemy.name : "";
  }
  async ngOnInit() {
    const playerData = localStorage.getItem("player_data");
    if (playerData) {
      try {
        const parsedData = JSON.parse(playerData);
        this.nickname = parsedData.nickname?.trim() || parsedData.nombre?.trim() || "Viajero";
        this.player.name = this.nickname;
      } catch {
        this.player.name = "Viajero";
      }
    } else {
      this.player.name = "Viajero";
    }
    const bonus = localStorage.getItem("map.bonus");
    if (bonus === "rest")
      this.player.block = 10;
    if (bonus === "treasure")
      this.player.hp = this.player.maxHp = 115;
    const fallback = {
      name: "Esbirro de la Torre",
      img: "assets/enemies/esbirro_torre.png",
      hp: 40,
      maxHp: 40,
      block: 0
    };
    this.loadingEnemies.set(true);
    this.loadError.set(false);
    try {
      const res = await fetch("assets/data/enemies.json");
      const data = await res.json();
      const validEnemies = data.enemies.filter((e) => e.tier === this.tier && (this.tier === "elite" ? Math.max(this.floor, 3) : this.floor) >= e.minFloor && this.floor <= e.maxFloor);
      const picked = validEnemies.sort(() => 0.5 - Math.random()).slice(0, this.tier === "normal" ? 2 : 1);
      this.enemyDefs.set(picked);
      const mapped = picked.map((e) => ({
        name: e.name,
        img: e.img,
        hp: e.baseMaxHp,
        maxHp: e.baseMaxHp,
        block: e.initialBlock
      }));
      this.enemies.set(mapped.length > 0 ? mapped : [fallback]);
    } catch {
      this.loadError.set(true);
      this.enemies.set([fallback]);
    } finally {
      this.loadingEnemies.set(false);
    }
    await this.loadCards();
    this.calculateEnemyIntents();
    this.applyEnemyIntentBlocks();
    this.announce("\xA1COMBATE!", "player", "info");
  }
  toInstance(card) {
    return __spreadProps(__spreadValues({}, card), { uid: `${card.id}-${this.nextUid++}` });
  }
  async loadCards() {
    this.loadingCards.set(true);
    this.loadCardsError.set(false);
    try {
      const res = await fetch("assets/data/card.json");
      const data = await res.json();
      this.cards.set(data.cards);
      const deck = this.STARTER_DECK_IDS.map((id) => data.cards.find((c) => c.id === id)).filter((c) => !!c).map((c) => this.toInstance(c));
      this.drawPile.set(this.shuffle(deck));
      this.hand.set([]);
      this.discardPile.set([]);
      this.exhaustedPile.set([]);
      this.energy.set(this.MAX_ENERGY);
      this.drawCards(this.HAND_SIZE);
    } catch (e) {
      console.error("Error cargando cartas:", e);
      this.loadCardsError.set(true);
      this.drawPile.set([]);
      this.discardPile.set([]);
    } finally {
      this.loadingCards.set(false);
    }
  }
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  drawCards(amount) {
    for (let i = 0; i < amount; i++) {
      if (this.hand().length >= this.HAND_SIZE)
        break;
      if (this.drawPile().length === 0) {
        if (this.discardPile().length === 0)
          break;
        this.drawPile.set(this.shuffle(this.discardPile()));
        this.discardPile.set([]);
      }
      const [top, ...rest] = this.drawPile();
      this.drawPile.set(rest);
      this.hand.update((h) => [...h, top]);
    }
  }
  /** Selecciona un enemigo haciendo clic sobre su tarjeta */
  selectEnemy(index) {
    if (this.turn() !== "player" || this.gameStatus() !== "playing")
      return;
    const enemy = this.enemies()[index];
    if (!enemy || enemy.hp <= 0)
      return;
    this.selectedEnemyIndex = index;
  }
  canDraw() {
    if (this.turn() !== "player" || this.gameStatus() !== "playing" || this.resolvingCard() || this.loadingCards() || this.loadCardsError())
      return false;
    return this.energy() >= 1 && this.hand().length < this.HAND_SIZE && this.drawPile().length + this.discardPile().length > 0;
  }
  deckSize() {
    return this.drawPile().length + this.hand().length + this.discardPile().length;
  }
  drawOne() {
    if (!this.canDraw())
      return;
    this.energy.update((e) => e - 1);
    this.drawCards(1);
    if (this.energy() === 0)
      void this.endTurn();
  }
  /** Devuelve true si la carta se puede jugar ahora */
  canPlayCard(card) {
    if (this.turn() !== "player" || this.gameStatus() !== "playing" || this.resolvingCard())
      return false;
    if (this.energy() < card.cost)
      return false;
    const livingEnemies = this.enemies().filter((e) => e.hp > 0);
    if (card.target === "enemy" && livingEnemies.length === 0)
      return false;
    return true;
  }
  /** Jugar una carta: gasta energía, aplica efectos, descarta/agota */
  async playCard(card) {
    if (!this.canPlayCard(card) || !this.hand().some((c) => c.uid === card.uid))
      return;
    const targetIndex = this.selectedEnemyIndex;
    if (card.target === "enemy" && (targetIndex === null || !(this.enemies()[targetIndex]?.hp > 0))) {
      await this.showTargetWarning();
      return;
    }
    this.resolvingCard.set(true);
    this.energy.update((e) => e - card.cost);
    this.playedCardId = card.uid;
    this.hand.update((h) => h.filter((c) => c.uid !== card.uid));
    await this.applyCardEffects(card, targetIndex);
    if (card.exhaust) {
      this.exhaustedPile.update((d) => [...d, card]);
    } else {
      this.discardPile.update((d) => [...d, card]);
    }
    this.playedCardId = null;
    this.resolvingCard.set(false);
    if (card.draw > 0) {
      this.drawCards(card.draw);
    }
    if (!this.enemiesAlive()) {
      this.endCombat("victory");
      return;
    }
    if (this.energy() === 0)
      await this.endTurn();
  }
  async showTargetWarning() {
    if (this.targetToastOpen)
      return;
    this.targetToastOpen = true;
    try {
      const toast = await this.toastController.create({
        message: "Debes seleccionar un enemigo para atacar.",
        position: "top",
        duration: 4e3,
        cssClass: "combat-target-toast",
        buttons: [{ text: "Entendido", role: "cancel" }]
      });
      await toast.present();
      await toast.onDidDismiss();
    } finally {
      this.targetToastOpen = false;
    }
  }
  async applyCardEffects(card, targetIndex) {
    const living = this.enemies().map((e, i) => ({ entity: e, index: i })).filter((x) => x.entity.hp > 0);
    if (card.target === "all_enemies") {
      for (const { index } of living) {
        for (let h = 0; h < card.hits; h++) {
          await this.dealDamageToEnemy(index, card.damage);
        }
      }
      if (card.block > 0)
        this.gainBlock(card.block);
    } else if (card.target === "enemy") {
      if (targetIndex === null)
        return;
      for (let h = 0; h < card.hits; h++) {
        await this.dealDamageToEnemy(targetIndex, card.damage);
      }
      if (card.block > 0)
        this.gainBlock(card.block);
    } else if (card.target === "self") {
      if (card.block > 0)
        this.gainBlock(card.block);
    }
  }
  async dealDamageToEnemy(enemyIndex, damage) {
    if (damage <= 0 || !this.enemies()[enemyIndex] || this.enemies()[enemyIndex].hp <= 0)
      return;
    this.attackAnimation.set({ enemyIndex, incoming: false });
    this.enemies.update((ents) => {
      const updated = [...ents];
      const e = updated[enemyIndex];
      if (!e || e.hp <= 0)
        return updated;
      let remaining = damage;
      let absorbed = 0;
      if (e.block > 0) {
        absorbed = Math.min(e.block, remaining);
        e.block -= absorbed;
        remaining -= absorbed;
      }
      e.hp = Math.max(0, e.hp - remaining);
      const actualDamage = remaining > 0 ? remaining : 0;
      this.addFloatingDamage({
        id: `float-${this.floatId++}`,
        amount: actualDamage,
        target: "enemy",
        enemyIndex,
        x: 45 + Math.random() * 10,
        y: 20 + Math.random() * 20,
        isCrit: false,
        isBlock: absorbed > 0
      });
      return updated;
    });
    await new Promise((r) => setTimeout(r, 320));
    this.attackAnimation.set(null);
    await new Promise((r) => setTimeout(r, 40));
  }
  gainBlock(amount) {
    this.player.block += amount;
    this.announce(`\u{1F6E1} +${amount}`, "player", "block");
  }
  enemiesAlive() {
    return this.enemies().some((e) => e.hp > 0);
  }
  playerAlive() {
    return this.player.hp > 0;
  }
  /** Terminar turno del jugador -> turno de los enemigos */
  async endTurn() {
    if (this.turn() !== "player" || this.gameStatus() !== "playing" || this.resolvingCard() || this.loadingCards() || this.loadCardsError())
      return;
    this.selectedEnemyIndex = null;
    const firstAlive = this.enemies().findIndex((e) => e.hp > 0);
    if (firstAlive >= 0) {
      this.announce("Turno enemigo", "enemy", "turn", firstAlive);
    }
    this.turn.set("enemy");
    await this.enemyTurn();
  }
  calculateEnemyIntents() {
    const intents = this.enemies().map((e, i) => {
      if (e.hp <= 0) {
        return {
          enemyIndex: i,
          action: { id: "none", name: "Muerto", type: "attack" },
          damage: 0,
          block: 0,
          isCrit: false
        };
      }
      const def = this.enemyDefs().find((d) => d.name === e.name);
      const actions = def?.actions ?? [{ id: "default", name: "Ataque", type: "attack", baseDamage: 5 }];
      const action = actions[Math.floor(Math.random() * actions.length)];
      let damage = 0;
      let block = 0;
      let isCrit = false;
      if (action.type === "attack" || action.type === "attack_defend") {
        damage = action.baseDamage ?? 0;
        if (def && Math.random() < def.critChance) {
          damage = Math.floor(damage * def.critMultiplier);
          isCrit = true;
        }
      }
      if (action.type === "defend" || action.type === "attack_defend") {
        block = action.baseBlock ?? 0;
      }
      return { enemyIndex: i, action, damage, block, isCrit };
    });
    this.enemyIntents.set(intents);
  }
  async enemyTurn() {
    if (this.gameStatus() !== "playing")
      return;
    for (const intent of this.enemyIntents()) {
      await new Promise((r) => setTimeout(r, 700));
      await this.executeEnemyAction(intent.enemyIndex, intent.action, intent.damage, intent.block, intent.isCrit);
    }
    this.enemyIntents.set([]);
    this.enemies.update((ents) => ents.map((e) => __spreadProps(__spreadValues({}, e), { block: 0 })));
    if (!this.playerAlive()) {
      this.endCombat("defeat");
      return;
    }
    this.player.block = 0;
    this.turn.set("player");
    this.energy.set(this.MAX_ENERGY);
    this.discardPile.update((d) => [...d, ...this.hand()]);
    this.hand.set([]);
    this.drawCards(this.HAND_SIZE);
    this.calculateEnemyIntents();
    this.applyEnemyIntentBlocks();
    this.announce("\xA1TU TURNO!", "player", "turn");
  }
  /** Aplicar a cada enemigo el bloqueo anunciado en su intención, antes de que el jugador ataque */
  applyEnemyIntentBlocks() {
    this.enemies.update((ents) => ents.map((e, i) => {
      const intent = this.enemyIntents().find((x) => x.enemyIndex === i);
      const block = intent?.block ?? 0;
      return __spreadProps(__spreadValues({}, e), { block });
    }));
  }
  async executeEnemyAction(enemyIndex, action, preDamage, preBlock, preIsCrit) {
    const enemy = this.enemies()[enemyIndex];
    if (!enemy || enemy.hp <= 0)
      return;
    if (action.type === "attack" || action.type === "attack_defend") {
      this.attackAnimation.set({ enemyIndex, incoming: true });
      const finalDamage = preDamage;
      const isCrit = preIsCrit;
      let remaining = finalDamage;
      let absorbed = 0;
      if (this.player.block > 0) {
        absorbed = Math.min(this.player.block, remaining);
        this.player.block -= absorbed;
        remaining -= absorbed;
      }
      this.player.hp = Math.max(0, this.player.hp - remaining);
      const actualDamage = remaining > 0 ? remaining : 0;
      this.addFloatingDamage({
        id: `float-${this.floatId++}`,
        amount: actualDamage,
        target: "player",
        x: 45 + Math.random() * 10,
        y: 40 + Math.random() * 20,
        isCrit,
        isBlock: absorbed > 0
      });
      await new Promise((r) => setTimeout(r, 400));
      this.attackAnimation.set(null);
      await new Promise((r) => setTimeout(r, 40));
    }
    if (action.type === "defend" || action.type === "attack_defend") {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  endCombat(status) {
    for (const key of ["map.pending", "map.bonus", "map.encounter"])
      localStorage.removeItem(key);
    if (status === "defeat")
      localStorage.removeItem("map.rooms");
    this.gameStatus.set(status);
    this.turn.set("enemy");
    if (status === "victory") {
      this.announce("\xA1VICTORIA!", "player", "victory");
    } else {
      this.clearSavedProgress();
      this.announce("DERROTA", "player", "defeat");
    }
  }
  /** Elimina los datos de la partida guardada (jugador y posición en el mapa) */
  clearSavedProgress() {
    localStorage.removeItem("player_data");
    localStorage.removeItem("map.current");
  }
  addFloatingDamage(dmg) {
    this.floatingDamage.update((f) => [...f, dmg]);
    setTimeout(() => {
      this.floatingDamage.update((f) => f.filter((x) => x.id !== dmg.id));
    }, 2400);
  }
  /** Mostrar un texto flotante junto al personaje al que le corresponde */
  announce(text, target, kind, enemyIndex) {
    const id = `msg-${this.messageId++}`;
    this.floatingMessages.update((msgs) => [
      ...msgs,
      {
        id,
        text,
        target,
        enemyIndex,
        x: 50 + Math.random() * 20,
        y: 12 + Math.random() * 12,
        kind
      }
    ]);
    setTimeout(() => {
      this.floatingMessages.update((msgs) => msgs.filter((m) => m.id !== id));
    }, 3e3);
  }
  hpPercent(entity) {
    return Math.max(0, Math.min(100, entity.hp / entity.maxHp * 100));
  }
  /** Al terminar el combate, navegar según el resultado */
  navigateAfterCombat() {
    const route = this.gameStatus() === "victory" ? "/map" : "/home";
    this.router.navigate([route]);
  }
  addCardToDeck(card) {
    if (this.deckSize() >= this.MAX_DECK_SIZE)
      return false;
    this.discardPile.update((d) => [...d, this.toInstance(card)]);
    return true;
  }
  getIntentIcon(type) {
    switch (type) {
      case "attack":
        return "\u2694";
      case "defend":
        return "\u{1F6E1}";
      case "attack_defend":
        return "\u2694\u{1F6E1}";
      default:
        return "?";
    }
  }
};
_GamePageComponent.\u0275fac = function GamePageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _GamePageComponent)();
};
_GamePageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GamePageComponent, selectors: [["app-game-page"]], decls: 58, vars: 36, consts: [[1, "game-screen"], [1, "game-topbar"], [1, "floor-label"], [1, "deck-label"], [1, "energy-label"], ["role", "status", 1, "turn-badge"], ["role", "dialog", "aria-modal", "true", "aria-label", "Fin del combate", 1, "result-overlay"], ["aria-label", "\xC1rea de combate", 1, "combat-area"], [1, "entity-panel", "player-panel"], [1, "entity-name"], ["aria-hidden", "true", 1, "avatar", "player-avatar"], ["src", "assets/icon/Luna-guerrera.png", "alt", "Avatar del jugador", 1, "avatar-icon"], [1, "float-container", "player-floats"], [1, "stats"], [1, "stat-row"], [1, "stat-label"], [1, "stat-value"], [1, "bar", "hp-bar"], [1, "bar-fill", "hp-fill"], [1, "stat-row", "block-row"], [1, "block-badge"], [1, "block-badge", "empty"], [1, "entity-panel", "enemies-panel"], ["aria-live", "polite", 1, "panel-title"], [1, "loading-enemies"], [1, "enemies-list"], ["aria-label", "Cartas en mano", 1, "hand-zone"], [1, "hand-content"], [1, "hand-header"], [1, "hand-label"], [1, "pile-info"], [1, "hand-scroll-hint"], [1, "hand-hint"], [1, "hand-cards"], ["aria-label", "Acciones del turno", 1, "hand-actions"], ["type", "button", 1, "action-btn", "draw-btn", 3, "click", "disabled"], ["type", "button", 1, "action-btn", "end-turn-btn", 3, "click", "disabled"], [1, "result-card"], [1, "result-title"], [1, "result-sub"], ["type", "button", 1, "action-btn", "result-btn", 3, "click"], [1, "floating-damage", 3, "floating-crit", "floating-block", "left", "top"], [1, "floating-damage"], [3, "dmg-crit"], [1, "floating-message", 3, "msg-info", "msg-block", "msg-turn", "msg-victory", "msg-defeat", "left", "top"], [1, "floating-message"], [1, "loading-text"], [1, "enemy-card", 3, "enemy-selected", "enemy-dead"], [1, "enemy-card", 3, "click"], [1, "float-container", "enemy-floats"], [1, "enemy-intent"], ["aria-hidden", "true", 1, "avatar", "enemy-avatar"], ["alt", "", 1, "avatar-icon", 3, "src"], [1, "bar-fill", "hp-fill", "enemy-fill"], ["type", "button", 1, "target-btn", 3, "target-active"], [1, "intent-badge"], [1, "intent-dmg"], [1, "intent-block"], [1, "intent-name"], ["type", "button", 1, "target-btn"], ["type", "button", 1, "retry-btn", 3, "click"], ["type", "button", 1, "card", 3, "--%NS%order", "heavy", "card-attack", "card-skill", "card-power", "card-played", "card-disabled", "card-targetable", "disabled"], ["type", "button", 1, "card", 3, "click", "disabled"], [1, "card-cost"], ["aria-hidden", "true", 1, "card-art"], [1, "card-name"], [1, "card-desc"]], template: function GamePageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 0)(1, "header", 1)(2, "span", 2);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 3);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "span", 4);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 5);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(10, GamePageComponent_Conditional_10_Template, 8, 7, "div", 6);
    \u0275\u0275domElementStart(11, "section", 7)(12, "div", 8)(13, "p", 9);
    \u0275\u0275text(14);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(15, "div", 10);
    \u0275\u0275domElement(16, "img", 11);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "div", 12);
    \u0275\u0275repeaterCreate(18, GamePageComponent_For_19_Template, 1, 1, null, null, _forTrack0);
    \u0275\u0275repeaterCreate(20, GamePageComponent_For_21_Template, 1, 1, null, null, _forTrack0);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(22, "div", 13)(23, "div", 14)(24, "span", 15);
    \u0275\u0275text(25, "Vida");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(26, "span", 16);
    \u0275\u0275text(27);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(28, "div", 17);
    \u0275\u0275domElement(29, "div", 18);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(30, "div", 19);
    \u0275\u0275conditionalCreate(31, GamePageComponent_Conditional_31_Template, 2, 1, "span", 20)(32, GamePageComponent_Conditional_32_Template, 2, 0, "span", 21);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(33, "div", 22)(34, "p", 23);
    \u0275\u0275text(35);
    \u0275\u0275conditionalCreate(36, GamePageComponent_Conditional_36_Template, 1, 1);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(37, GamePageComponent_Conditional_37_Template, 3, 0, "div", 24)(38, GamePageComponent_Conditional_38_Template, 3, 0, "div", 25);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(39, "section", 26)(40, "div", 27)(41, "div", 28)(42, "p", 29);
    \u0275\u0275text(43);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(44, "p", 30);
    \u0275\u0275text(45);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(46, "p", 31);
    \u0275\u0275text(47, "Desliza para ver todas tus cartas");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(48, GamePageComponent_Conditional_48_Template, 2, 0, "p", 32)(49, GamePageComponent_Conditional_49_Template, 4, 0, "p", 32)(50, GamePageComponent_Conditional_50_Template, 4, 1, "div", 33);
    \u0275\u0275conditionalCreate(51, GamePageComponent_Conditional_51_Template, 2, 0, "p", 32)(52, GamePageComponent_Conditional_52_Template, 2, 1, "p", 32);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(53, "div", 34)(54, "button", 35);
    \u0275\u0275domListener("click", function GamePageComponent_Template_button_click_54_listener() {
      return ctx.drawOne();
    });
    \u0275\u0275text(55, " \u26A11 Robar carta ");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(56, "button", 36);
    \u0275\u0275domListener("click", function GamePageComponent_Template_button_click_56_listener() {
      return ctx.endTurn();
    });
    \u0275\u0275text(57, " Terminar turno ");
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Piso ", ctx.floor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Mazo: ", ctx.deckSize(), " / ", ctx.MAX_DECK_SIZE);
    \u0275\u0275advance();
    \u0275\u0275classProp("energy-low", ctx.energy() === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" \u26A1 Energ\xEDa: ", ctx.energy(), " / ", ctx.MAX_ENERGY, " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("turn-player", ctx.turn() === "player")("turn-enemy", ctx.turn() === "enemy");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx.turn() === "player" ? "\u{1FA84} Tu turno" : "\u{1F479} Turno enemigo", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.gameStatus() !== "playing" ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("inert", ctx.gameStatus() !== "playing" ? "" : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.player.name);
    \u0275\u0275advance();
    \u0275\u0275classProp("attack-forward", ctx.attackAnimation() !== null && !ctx.attackAnimation()?.incoming)("hit-impact", ctx.attackAnimation()?.incoming);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx.floatingDamage());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx.floatingMessages());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", ctx.player.hp, " / ", ctx.player.maxHp);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx.hpPercent(ctx.player), "%");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.player.block > 0 ? 31 : 32);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx.tier === "boss" ? "Jefe" : ctx.tier === "elite" ? "\xC9lite" : "Enemigos", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.turn() === "player" && !ctx.loadingCards() ? 36 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loadingEnemies() ? 37 : 38);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("inert", ctx.gameStatus() !== "playing" ? "" : null);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("Tu mano (", ctx.hand().length, " / ", ctx.HAND_SIZE, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Mazo: ", ctx.drawPile().length, " \xB7 Descarte: ", ctx.discardPile().length);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.loadingCards() ? 48 : ctx.loadCardsError() ? 49 : 50);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx.turn() === "enemy" ? 51 : !ctx.loadingCards() && !ctx.loadCardsError() ? 52 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275domProperty("disabled", !ctx.canDraw());
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("disabled", ctx.turn() !== "player" || ctx.gameStatus() !== "playing" || ctx.resolvingCard() || ctx.loadingCards() || ctx.loadCardsError());
  }
}, styles: ['\n[_nghost-%COMP%] {\n  display: block;\n  color: var(--%NS%ivory);\n  font-family: "Trebuchet MS", sans-serif;\n}\n.game-screen[_ngcontent-%COMP%] {\n  height: 100dvh;\n  display: grid;\n  grid-template-rows: auto minmax(0, 1fr) auto;\n  gap: 10px;\n  padding: max(10px, env(safe-area-inset-top)) 12px max(10px, env(safe-area-inset-bottom));\n  background:\n    linear-gradient(\n      rgba(7, 16, 34, 0.3882352941),\n      rgba(8, 14, 27, 0.2901960784) 48%,\n      rgba(8, 13, 25, 0.9294117647)),\n    url(/assets/icon/fondo-batalla.jpeg) center/cover;\n}\n.game-screen[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.game-topbar[_ngcontent-%COMP%], \n.hand-zone[_ngcontent-%COMP%] {\n  background: rgba(11, 20, 37, 0.9294117647);\n  border: 1px solid #997948;\n  border-radius: 12px;\n  padding: 10px 18px;\n  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);\n}\n.game-topbar[_ngcontent-%COMP%], \n.hand-header[_ngcontent-%COMP%], \n.stat-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n}\n.floor-label[_ngcontent-%COMP%], \n.energy-label[_ngcontent-%COMP%], \n.hand-label[_ngcontent-%COMP%] {\n  color: var(--%NS%gold);\n  font-weight: bold;\n}\n.turn-badge[_ngcontent-%COMP%], \n.block-badge[_ngcontent-%COMP%], \n.intent-badge[_ngcontent-%COMP%] {\n  background: #163145;\n  color: var(--%NS%ice);\n  padding: 4px 9px;\n  border-radius: 6px;\n  font-weight: bold;\n}\n.energy-low[_ngcontent-%COMP%], \n.turn-enemy[_ngcontent-%COMP%], \n.intent-dmg[_ngcontent-%COMP%] {\n  color: #ffa799;\n}\n.turn-enemy[_ngcontent-%COMP%] {\n  background: #501f2f;\n}\np[_ngcontent-%COMP%] {\n  margin: 0;\n}\nbutton[_ngcontent-%COMP%] {\n  color: inherit;\n  background: transparent;\n  font: inherit;\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n}\n.result-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  z-index: 10;\n  background: rgba(4, 8, 18, 0.8039215686);\n  -webkit-backdrop-filter: blur(5px);\n  backdrop-filter: blur(5px);\n}\n.result-card[_ngcontent-%COMP%] {\n  background: #10182a;\n  border: 2px solid currentColor;\n  border-radius: 16px;\n  text-align: center;\n  padding: 32px;\n  color: var(--%NS%gold);\n  max-width: 92%;\n  animation: arrive 0.4s;\n}\n.result-lose[_ngcontent-%COMP%] {\n  color: #ff998b;\n}\n.result-title[_ngcontent-%COMP%] {\n  font: bold 32px Georgia;\n}\n.result-sub[_ngcontent-%COMP%] {\n  margin: 20px auto;\n  color: white;\n}\n@media (max-width: 700px) {\n  .game-screen[_ngcontent-%COMP%] {\n    padding-inline: 6px;\n    gap: 6px;\n  }\n  .game-topbar[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    font-size: 13px;\n    padding: 7px;\n  }\n  .turn-badge[_ngcontent-%COMP%] {\n    text-align: center;\n  }\n}\n/*# sourceMappingURL=game-page.component.css.map */', "\n.combat-area[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1.65fr;\n  align-items: safe center;\n  overflow: auto;\n  gap: 10px;\n  padding: 10px 3%;\n  text-align: center;\n  text-shadow: 0 2px 6px #000;\n}\n.player-panel[_ngcontent-%COMP%], \n.enemy-card[_ngcontent-%COMP%] {\n  position: relative;\n  margin: auto;\n  min-width: 0;\n  width: 100%;\n  max-width: 260px;\n}\n.enemies-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.panel-title[_ngcontent-%COMP%], \n.entity-name[_ngcontent-%COMP%] {\n  font: bold 18px Georgia;\n  overflow-wrap: anywhere;\n}\n.panel-title[_ngcontent-%COMP%] {\n  color: var(--%NS%gold);\n  margin-bottom: 10px;\n}\n.enemies-list[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 14px;\n}\n.enemy-card[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 10px;\n  background: linear-gradient(rgba(10, 15, 30, 0.7882352941), rgba(21, 21, 39, 0.9294117647));\n  border: 1px solid #a17259;\n  border-radius: 50px 50px 12px 12px;\n  max-width: 218px;\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.enemy-card[_ngcontent-%COMP%]:has(button) {\n  cursor: var(--%NS%blade, crosshair);\n}\n.enemy-card[_ngcontent-%COMP%]:has(button):is(:hover, :focus-within) {\n  transform: translateY(-4px);\n  border-color: white;\n}\n.enemy-selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%gold);\n  box-shadow: 0 0 0 2px #ffc565, 0 0 26px rgba(255, 174, 69, 0.4);\n}\n.enemy-dead[_ngcontent-%COMP%] {\n  filter: grayscale(1);\n  opacity: 0.55;\n}\n.intent-name[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  margin: 6px auto;\n}\n.intent-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  gap: 6px;\n}\n.avatar-icon[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  pointer-events: none;\n}\n.player-avatar[_ngcontent-%COMP%] {\n  height: clamp(110px, 29dvh, 310px);\n  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.6));\n}\n.enemy-avatar[_ngcontent-%COMP%] {\n  width: min(90%, 16dvh);\n  aspect-ratio: 1;\n  margin: 7px auto;\n}\n.enemy-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  object-fit: cover;\n  border-radius: 50%;\n  border: 2px solid #af8051;\n}\n.stats[_ngcontent-%COMP%] {\n  background: rgba(8, 17, 31, 0.9019607843);\n  padding: 7px;\n  border-radius: 8px;\n  font-size: 14px;\n}\n.stat-row[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n}\n.bar[_ngcontent-%COMP%] {\n  margin: 5px 0;\n  background: #412132;\n  height: 9px;\n  border-radius: 6px;\n  overflow: hidden;\n}\n.bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #139e92,\n      #80efc3);\n  transition: width 0.38s;\n}\n.enemy-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #c4374f,\n      #ff9672);\n}\n.empty[_ngcontent-%COMP%] {\n  color: #c3c4cf;\n  background: transparent;\n}\n.target-btn[_ngcontent-%COMP%] {\n  color: var(--%NS%gold);\n  width: 100%;\n  min-height: 36px;\n}\n.target-active[_ngcontent-%COMP%] {\n  background: var(--%NS%gold);\n  color: #281a15;\n  border-radius: 6px;\n}\n@media (max-width: 700px) {\n  .combat-area[_ngcontent-%COMP%] {\n    padding: 6px 1px;\n    grid-template-columns: 29% 1fr;\n    gap: 5px;\n  }\n  .enemies-list[_ngcontent-%COMP%] {\n    gap: 5px;\n  }\n  .enemy-card[_ngcontent-%COMP%] {\n    padding: 5px 2px;\n    border-radius: 14px;\n    flex: 1;\n  }\n  .player-avatar[_ngcontent-%COMP%] {\n    height: 130px;\n  }\n  .entity-name[_ngcontent-%COMP%], \n   .panel-title[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .stats[_ngcontent-%COMP%], \n   .intent-name[_ngcontent-%COMP%], \n   .intent-badge[_ngcontent-%COMP%], \n   .target-btn[_ngcontent-%COMP%] {\n    font-size: 12px;\n    padding: 3px;\n  }\n  .enemy-avatar[_ngcontent-%COMP%] {\n    width: min(94%, 84px);\n  }\n  .stat-row[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n  .stat-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=arena.css.map */", "\n.hand-zone[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 154px;\n  gap: 12px;\n  max-height: 46dvh;\n  overflow: auto;\n}\n.hand-content[_ngcontent-%COMP%] {\n  overflow: auto;\n}\n.hand-cards[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: safe center;\n  gap: 12px;\n  overflow-x: auto;\n  padding: 14px 6px 9px;\n  scroll-snap-type: x proximity;\n  scrollbar-color: #bb965e #0b1425;\n}\n.card[_ngcontent-%COMP%] {\n  --%NS%edge: #ff9173;\n  --%NS%ink: #562131;\n  position: relative;\n  flex: 0 0 clamp(122px, 12vw, 162px);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  background: linear-gradient(var(--%NS%ink), #121423);\n  border: 2px solid var(--%NS%edge);\n  border-radius: 11px;\n  padding: 5px 5px 12px;\n  scroll-snap-align: center;\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.card-skill[_ngcontent-%COMP%] {\n  --%NS%edge: #7ddafc;\n  --%NS%ink: #183f67;\n}\n.card-power[_ngcontent-%COMP%] {\n  --%NS%edge: #e5a5ff;\n  --%NS%ink: #51256e;\n}\n.card-art[_ngcontent-%COMP%] {\n  width: 100%;\n  height: clamp(58px, 10dvh, 106px);\n  background: url(/assets/icon/batalla-normal-mapa.jpeg) center/cover;\n  border-radius: 6px;\n  border-bottom: 1px solid var(--%NS%edge);\n}\n.card-skill[_ngcontent-%COMP%]   .card-art[_ngcontent-%COMP%] {\n  background-image: url(/assets/icon/LunaAngelical.jpeg);\n  background-position: center 30%;\n}\n.heavy[_ngcontent-%COMP%]   .card-art[_ngcontent-%COMP%] {\n  background-image: url(/assets/icon/batalla-elite-mapa.jpeg);\n}\n.card-cost[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  background: #0b1222;\n  border: 2px solid var(--%NS%gold);\n  border-radius: 50%;\n  font: bold 17px/27px Georgia;\n  width: 31px;\n  color: var(--%NS%gold);\n}\n.card-name[_ngcontent-%COMP%] {\n  font: bold 17px Georgia;\n  color: var(--%NS%edge);\n}\n.card-desc[_ngcontent-%COMP%], \n.pile-info[_ngcontent-%COMP%], \n.hand-hint[_ngcontent-%COMP%], \n.hand-scroll-hint[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.35;\n}\n.hand-hint[_ngcontent-%COMP%], \n.hand-scroll-hint[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #e3d6c3;\n}\n.hand-scroll-hint[_ngcontent-%COMP%] {\n  display: none;\n}\n.card[_ngcontent-%COMP%]:enabled:is(:hover, :focus-visible) {\n  transform: translateY(-8px);\n  box-shadow: 0 3px 12px var(--%NS%edge);\n}\n.card[_ngcontent-%COMP%]:enabled:active {\n  transform: scale(0.96);\n}\n.hand-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  gap: 10px;\n}\n.action-btn[_ngcontent-%COMP%], \n.retry-btn[_ngcontent-%COMP%] {\n  padding: 10px;\n  min-height: 46px;\n  background: #162f48;\n  border: 1px solid var(--%NS%ice);\n  border-radius: 7px;\n  font-weight: bold;\n  transition: filter 0.2s, transform 0.2s;\n}\n.end-turn-btn[_ngcontent-%COMP%], \n.result-btn[_ngcontent-%COMP%] {\n  background: linear-gradient(#ffe5ad, #dda659);\n  border-color: var(--%NS%gold);\n  color: #261729;\n}\n.action-btn[_ngcontent-%COMP%]:enabled:hover {\n  filter: brightness(1.15);\n  transform: translateY(-2px);\n}\n@media (max-width: 700px) {\n  .hand-zone[_ngcontent-%COMP%] {\n    grid-template-columns: 100%;\n    grid-template-rows: minmax(0, 1fr) auto;\n    padding: 8px;\n    gap: 6px;\n    max-height: 50dvh;\n  }\n  .hand-actions[_ngcontent-%COMP%] {\n    flex-direction: row;\n  }\n  .action-btn[_ngcontent-%COMP%] {\n    flex: 1;\n    font-size: 14px;\n    padding: 6px;\n  }\n  .hand-scroll-hint[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .hand-header[_ngcontent-%COMP%], \n   .pile-info[_ngcontent-%COMP%], \n   .hand-scroll-hint[_ngcontent-%COMP%], \n   .hand-hint[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .hand-cards[_ngcontent-%COMP%] {\n    gap: 8px;\n  }\n}\n@media (max-height: 520px) {\n  .game-screen[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    overflow: auto;\n  }\n  .combat-area[_ngcontent-%COMP%], \n   .hand-zone[_ngcontent-%COMP%] {\n    flex: none;\n    max-height: none;\n  }\n}\n/*# sourceMappingURL=hand.css.map */", "\n.deal[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_deal 0.28s ease-out backwards;\n  animation-delay: calc(var(--%NS%order) * 45ms);\n}\n@keyframes _ngcontent-%COMP%_deal {\n  from {\n    opacity: 0;\n    transform: translate(24px, 20px) rotate(7deg);\n  }\n}\n.float-container[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 3;\n}\n.floating-damage[_ngcontent-%COMP%], \n.floating-message[_ngcontent-%COMP%] {\n  position: absolute;\n  white-space: nowrap;\n  transform: translateX(-50%);\n  color: #ff9985;\n  text-shadow: 0 2px 3px black, 0 0 6px #000;\n  font: bold clamp(18px, 3vw, 34px) Georgia;\n  animation: _ngcontent-%COMP%_rise 1.45s ease-out forwards;\n}\n.floating-message[_ngcontent-%COMP%], \n.floating-block[_ngcontent-%COMP%] {\n  font-size: clamp(13px, 2vw, 22px);\n  color: var(--%NS%gold);\n}\n.msg-block[_ngcontent-%COMP%], \n.floating-block[_ngcontent-%COMP%] {\n  color: var(--%NS%ice);\n}\n.floating-crit[_ngcontent-%COMP%] {\n  color: #ffce55;\n}\n@keyframes _ngcontent-%COMP%_rise {\n  0% {\n    scale: 0.6;\n  }\n  18% {\n    scale: 1.15;\n  }\n  64% {\n    opacity: 1;\n  }\n  100% {\n    translate: 0 -48px;\n    opacity: 0;\n  }\n}\n.avatar.attack-forward[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_attackForward 320ms ease-out;\n}\n.avatar.attack-backward[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_attackBackward 320ms ease-out;\n}\n.avatar.hit-impact[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_hitImpact 320ms ease-out;\n}\n@keyframes _ngcontent-%COMP%_attackForward {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  35% {\n    transform: translateX(20px) rotate(5deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_attackBackward {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  35% {\n    transform: translateX(-20px) rotate(-5deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_hitImpact {\n  0%, 100% {\n    transform: translateX(0);\n    filter: brightness(1);\n  }\n  30% {\n    transform: translateX(6px);\n    filter: brightness(1.9) drop-shadow(0 0 10px #ef6851);\n  }\n  50% {\n    transform: translateX(-6px);\n  }\n  70% {\n    transform: translateX(3px);\n  }\n}\n/*# sourceMappingURL=effects.css.map */"] });
var GamePageComponent = _GamePageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GamePageComponent, [{
    type: Component,
    args: [{ selector: "app-game-page", standalone: true, imports: [], template: `<div class="game-screen">
  <header class="game-topbar">
    <span class="floor-label">Piso {{ floor }}</span>
    <span class="deck-label">Mazo: {{ deckSize() }} / {{ MAX_DECK_SIZE }}</span>
    <span class="energy-label" [class.energy-low]="energy() === 0">
      \u26A1 Energ\xEDa: {{ energy() }} / {{ MAX_ENERGY }}
    </span>
    <span
      class="turn-badge"
      role="status"
      [class.turn-player]="turn() === 'player'"
      [class.turn-enemy]="turn() === 'enemy'"
    >
      {{ turn() === 'player' ? '\u{1FA84} Tu turno' : '\u{1F479} Turno enemigo' }}
    </span>
  </header>

  <!-- Victoria / Derrota -->
  @if (gameStatus() !== 'playing') {
    <div class="result-overlay" role="dialog" aria-modal="true" aria-label="Fin del combate">
      <div
        class="result-card"
        [class.result-win]="gameStatus() === 'victory'"
        [class.result-lose]="gameStatus() === 'defeat'"
      >
        <h2 class="result-title">{{ gameStatus() === 'victory' ? '\xA1VICTORIA!' : 'DERROTA' }}</h2>
        <p class="result-sub">
          {{
            gameStatus() === 'victory'
              ? 'Has derrotado a todos los enemigos del piso ' + floor
              : 'Has sido derrotado en el piso ' + floor
          }}
        </p>
        <button type="button" class="action-btn result-btn" (click)="navigateAfterCombat()">
          {{ gameStatus() === 'victory' ? 'Ir al mapa' : 'Volver al inicio' }}
        </button>
      </div>
    </div>
  }

  <section class="combat-area" [attr.inert]="gameStatus() !== 'playing' ? '' : null" aria-label="\xC1rea de combate">
    <!-- Jugador -->
    <div class="entity-panel player-panel">
      <p class="entity-name">{{ player.name }}</p>
      <div
        class="avatar player-avatar"
        aria-hidden="true"
        [class.attack-forward]="attackAnimation() !== null && !attackAnimation()?.incoming"
        [class.hit-impact]="attackAnimation()?.incoming"
      >
        <img class="avatar-icon" src="assets/icon/Luna-guerrera.png" alt="Avatar del jugador" />
      </div>
      <!-- Textos flotantes de da\xF1o sobre el jugador -->
      <div class="float-container player-floats">
        @for (dmg of floatingDamage(); track dmg.id) {
          @if (dmg.target === 'player') {
            <div
              class="floating-damage"
              [class.floating-crit]="dmg.isCrit"
              [class.floating-block]="dmg.amount === 0"
              [style.left.%]="dmg.x"
              [style.top.%]="dmg.y"
            >
              @if (dmg.isBlock && dmg.amount === 0) {
                <span>BLOQUEADO</span>
              } @else {
                <span [class.dmg-crit]="dmg.isCrit">\u2212{{ dmg.amount }}</span>
              }
            </div>
          }
        }
        @for (msg of floatingMessages(); track msg.id) {
          @if (msg.target === 'player') {
            <div
              class="floating-message"
              [class.msg-info]="msg.kind === 'info'"
              [class.msg-block]="msg.kind === 'block'"
              [class.msg-turn]="msg.kind === 'turn'"
              [class.msg-victory]="msg.kind === 'victory'"
              [class.msg-defeat]="msg.kind === 'defeat'"
              [style.left.%]="msg.x"
              [style.top.%]="msg.y"
            >
              {{ msg.text }}
            </div>
          }
        }
      </div>
      <div class="stats">
        <div class="stat-row">
          <span class="stat-label">Vida</span>
          <span class="stat-value">{{ player.hp }} / {{ player.maxHp }}</span>
        </div>
        <div class="bar hp-bar">
          <div class="bar-fill hp-fill" [style.width.%]="hpPercent(player)"></div>
        </div>
        <div class="stat-row block-row">
          @if (player.block > 0) {
            <span class="block-badge">\u{1F6E1} {{ player.block }}</span>
          } @else {
            <span class="block-badge empty">\u{1F6E1} 0</span>
          }
        </div>
      </div>
    </div>

    <!-- Enemigos -->
    <div class="entity-panel enemies-panel">
      <p class="panel-title" aria-live="polite">
        {{ tier === 'boss' ? 'Jefe' : tier === 'elite' ? '\xC9lite' : 'Enemigos' }}
        @if (turn() === 'player' && !loadingCards()) {
          \xB7 {{ danger ? 'Da\xF1o previsto: ' + danger : 'Sin da\xF1o previsto' }}
        }
      </p>
      @if (loadingEnemies()) {
        <div class="loading-enemies">
          <span class="loading-text">Cargando enemigos...</span>
        </div>
      } @else {
        <div class="enemies-list">
          @for (enemy of enemies(); track enemy.name; let i = $index) {
            <div
              class="enemy-card"
              [class.enemy-selected]="selectedEnemyIndex === i"
              [class.enemy-dead]="enemy.hp <= 0"
              (click)="selectEnemy(i)"
              [attr.aria-label]="'Seleccionar ' + enemy.name"
            >
              <!-- Textos flotantes de da\xF1o sobre el enemigo -->
              <div class="float-container enemy-floats">
                @for (dmg of floatingDamage(); track dmg.id) {
                  @if (dmg.target === 'enemy' && dmg.enemyIndex === i) {
                    <div
                      class="floating-damage"
                      [class.floating-crit]="dmg.isCrit"
                      [class.floating-block]="dmg.amount === 0"
                      [style.left.%]="dmg.x"
                      [style.top.%]="dmg.y"
                    >
                      @if (dmg.isBlock && dmg.amount === 0) {
                        <span>BLOQUEADO</span>
                      } @else {
                        <span [class.dmg-crit]="dmg.isCrit">\u2212{{ dmg.amount }}</span>
                      }
                    </div>
                  }
                }
                @for (msg of floatingMessages(); track msg.id) {
                  @if (msg.target === 'enemy' && msg.enemyIndex === i) {
                    <div
                      class="floating-message"
                      [class.msg-info]="msg.kind === 'info'"
                      [class.msg-block]="msg.kind === 'block'"
                      [class.msg-turn]="msg.kind === 'turn'"
                      [class.msg-victory]="msg.kind === 'victory'"
                      [class.msg-defeat]="msg.kind === 'defeat'"
                      [style.left.%]="msg.x"
                      [style.top.%]="msg.y"
                    >
                      {{ msg.text }}
                    </div>
                  }
                }
              </div>
              <!-- Intenci\xF3n del enemigo (se muestra antes de que act\xFAe, durante tu turno) -->
              @if (enemy.hp > 0 && enemyIntents().some((x) => x.enemyIndex === i)) {
                <div class="enemy-intent">
                  @for (intent of enemyIntents(); track intent.enemyIndex; let j = $index) {
                    @if (intent.enemyIndex === i) {
                      <span
                        class="intent-badge"
                        [class.intent-attack]="intent.damage > 0"
                        [class.intent-defend]="intent.block > 0"
                      >
                        @if (intent.damage > 0) {
                          <span class="intent-dmg">\u2694 {{ intent.damage }}{{ intent.isCrit ? ' cr\xEDtico' : '' }}</span>
                        }
                        @if (intent.block > 0) {
                          <span class="intent-block">\u{1F6E1} {{ intent.block }}</span>
                        }
                        @if (intent.damage === 0 && intent.block === 0) {
                          <span>\u2014</span>
                        }
                      </span>
                      <span class="intent-name">{{ intent.action.name }}</span>
                    }
                  }
                </div>
              }
              <p class="entity-name">{{ enemy.name }}</p>
              <div
                class="avatar enemy-avatar"
                aria-hidden="true"
                [class.attack-backward]="attackAnimation()?.enemyIndex === i && attackAnimation()?.incoming"
                [class.hit-impact]="attackAnimation()?.enemyIndex === i && !attackAnimation()?.incoming"
              >
                <img class="avatar-icon" alt="" [src]="enemy.img" />
              </div>
              <div class="stats">
                <div class="stat-row">
                  <span class="stat-label">Vida</span>
                  <span class="stat-value">{{ enemy.hp }} / {{ enemy.maxHp }}</span>
                </div>
                <div class="bar hp-bar">
                  <div class="bar-fill hp-fill enemy-fill" [style.width.%]="hpPercent(enemy)"></div>
                </div>
                <div class="stat-row block-row">
                  @if (enemy.block > 0) {
                    <span class="block-badge">\u{1F6E1} {{ enemy.block }}</span>
                  } @else {
                    <span class="block-badge empty">\u{1F6E1} 0</span>
                  }
                </div>
              </div>
              @if (turn() === 'player' && enemy.hp > 0) {
                <button
                  type="button"
                  class="target-btn"
                  [class.target-active]="selectedEnemyIndex === i"
                  [attr.aria-pressed]="selectedEnemyIndex === i"
                  [attr.aria-label]="'Seleccionar ' + enemy.name"
                >
                  {{ selectedEnemyIndex === i ? 'Objetivo' : 'Elegir' }}
                </button>
              }
            </div>
          }
        </div>
      }
    </div>
  </section>

  <!-- Mano de cartas -->
  <section class="hand-zone" [attr.inert]="gameStatus() !== 'playing' ? '' : null" aria-label="Cartas en mano">
    <div class="hand-content">
      <div class="hand-header">
        <p class="hand-label">Tu mano ({{ hand().length }} / {{ HAND_SIZE }})</p>
        <p class="pile-info">Mazo: {{ drawPile().length }} \xB7 Descarte: {{ discardPile().length }}</p>
      </div>
      <p class="hand-scroll-hint">Desliza para ver todas tus cartas</p>

      @if (loadingCards()) {
        <p class="hand-hint">Cargando cartas...</p>
      } @else if (loadCardsError()) {
        <p class="hand-hint">
          No se han podido cargar las cartas.
          <button type="button" class="retry-btn" (click)="loadCards()">Reintentar</button>
        </p>
      } @else {
        <div class="hand-cards">
          @for (card of hand(); track card.uid) {
            <button
              type="button"
              class="card"
              animate.enter="deal"
              [style.--order]="$index"
              [class.heavy]="card.id === 3"
              [class.card-attack]="card.type === 'attack'"
              [class.card-skill]="card.type === 'skill'"
              [class.card-power]="card.type === 'power'"
              [class.card-played]="playedCardId === card.uid"
              [class.card-disabled]="!canPlayCard(card)"
              [class.card-targetable]="card.target === 'enemy' && canPlayCard(card)"
              [disabled]="!canPlayCard(card)"
              (click)="playCard(card)"
            >
              <span class="card-cost">{{ card.cost }}</span>
              <div class="card-art" aria-hidden="true"></div>
              <span class="card-name">{{ card.name }}</span>
              <span class="card-desc">{{ card.desc }}</span>
            </button>
          } @empty {
            <p class="hand-hint">No tienes cartas en la mano</p>
          }
        </div>
      }
      @if (turn() === 'enemy') {
        <p class="hand-hint">Esperando a que los enemigos terminen su turno...</p>
      } @else if (!loadingCards() && !loadCardsError()) {
        <p class="hand-hint">
          {{ targetName ? 'Objetivo: ' + targetName : 'Elige un enemigo para atacar' }} \xB7 Al pasar turno, descartas tu
          mano.
        </p>
      }
    </div>
    <div class="hand-actions" aria-label="Acciones del turno">
      <button type="button" class="action-btn draw-btn" [disabled]="!canDraw()" (click)="drawOne()">
        \u26A11 Robar carta
      </button>
      <button
        type="button"
        class="action-btn end-turn-btn"
        [disabled]="
          turn() !== 'player' || gameStatus() !== 'playing' || resolvingCard() || loadingCards() || loadCardsError()
        "
        (click)="endTurn()"
      >
        Terminar turno
      </button>
    </div>
  </section>
</div>
`, styles: ['/* src/app/game-page/game-page.component.scss */\n:host {\n  display: block;\n  color: var(--ivory);\n  font-family: "Trebuchet MS", sans-serif;\n}\n.game-screen {\n  height: 100dvh;\n  display: grid;\n  grid-template-rows: auto minmax(0, 1fr) auto;\n  gap: 10px;\n  padding: max(10px, env(safe-area-inset-top)) 12px max(10px, env(safe-area-inset-bottom));\n  background:\n    linear-gradient(\n      rgba(7, 16, 34, 0.3882352941),\n      rgba(8, 14, 27, 0.2901960784) 48%,\n      rgba(8, 13, 25, 0.9294117647)),\n    url(/assets/icon/fondo-batalla.jpeg) center/cover;\n}\n.game-screen > * {\n  min-width: 0;\n}\n.game-topbar,\n.hand-zone {\n  background: rgba(11, 20, 37, 0.9294117647);\n  border: 1px solid #997948;\n  border-radius: 12px;\n  padding: 10px 18px;\n  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);\n}\n.game-topbar,\n.hand-header,\n.stat-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n}\n.floor-label,\n.energy-label,\n.hand-label {\n  color: var(--gold);\n  font-weight: bold;\n}\n.turn-badge,\n.block-badge,\n.intent-badge {\n  background: #163145;\n  color: var(--ice);\n  padding: 4px 9px;\n  border-radius: 6px;\n  font-weight: bold;\n}\n.energy-low,\n.turn-enemy,\n.intent-dmg {\n  color: #ffa799;\n}\n.turn-enemy {\n  background: #501f2f;\n}\np {\n  margin: 0;\n}\nbutton {\n  color: inherit;\n  background: transparent;\n  font: inherit;\n}\nbutton:disabled {\n  opacity: 0.6;\n}\n.result-overlay {\n  position: fixed;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  z-index: 10;\n  background: rgba(4, 8, 18, 0.8039215686);\n  -webkit-backdrop-filter: blur(5px);\n  backdrop-filter: blur(5px);\n}\n.result-card {\n  background: #10182a;\n  border: 2px solid currentColor;\n  border-radius: 16px;\n  text-align: center;\n  padding: 32px;\n  color: var(--gold);\n  max-width: 92%;\n  animation: arrive 0.4s;\n}\n.result-lose {\n  color: #ff998b;\n}\n.result-title {\n  font: bold 32px Georgia;\n}\n.result-sub {\n  margin: 20px auto;\n  color: white;\n}\n@media (max-width: 700px) {\n  .game-screen {\n    padding-inline: 6px;\n    gap: 6px;\n  }\n  .game-topbar {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    font-size: 13px;\n    padding: 7px;\n  }\n  .turn-badge {\n    text-align: center;\n  }\n}\n/*# sourceMappingURL=game-page.component.css.map */\n', "/* src/app/game-page/arena.scss */\n.combat-area {\n  display: grid;\n  grid-template-columns: 1fr 1.65fr;\n  align-items: safe center;\n  overflow: auto;\n  gap: 10px;\n  padding: 10px 3%;\n  text-align: center;\n  text-shadow: 0 2px 6px #000;\n}\n.player-panel,\n.enemy-card {\n  position: relative;\n  margin: auto;\n  min-width: 0;\n  width: 100%;\n  max-width: 260px;\n}\n.enemies-panel {\n  min-width: 0;\n}\n.panel-title,\n.entity-name {\n  font: bold 18px Georgia;\n  overflow-wrap: anywhere;\n}\n.panel-title {\n  color: var(--gold);\n  margin-bottom: 10px;\n}\n.enemies-list {\n  display: flex;\n  justify-content: center;\n  gap: 14px;\n}\n.enemy-card {\n  margin: 0;\n  padding: 10px;\n  background: linear-gradient(rgba(10, 15, 30, 0.7882352941), rgba(21, 21, 39, 0.9294117647));\n  border: 1px solid #a17259;\n  border-radius: 50px 50px 12px 12px;\n  max-width: 218px;\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.enemy-card:has(button) {\n  cursor: var(--blade, crosshair);\n}\n.enemy-card:has(button):is(:hover, :focus-within) {\n  transform: translateY(-4px);\n  border-color: white;\n}\n.enemy-selected {\n  border-color: var(--gold);\n  box-shadow: 0 0 0 2px #ffc565, 0 0 26px rgba(255, 174, 69, 0.4);\n}\n.enemy-dead {\n  filter: grayscale(1);\n  opacity: 0.55;\n}\n.intent-name {\n  display: block;\n  font-size: 13px;\n  margin: 6px auto;\n}\n.intent-badge {\n  display: inline-flex;\n  gap: 6px;\n}\n.avatar-icon {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  pointer-events: none;\n}\n.player-avatar {\n  height: clamp(110px, 29dvh, 310px);\n  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.6));\n}\n.enemy-avatar {\n  width: min(90%, 16dvh);\n  aspect-ratio: 1;\n  margin: 7px auto;\n}\n.enemy-avatar img {\n  object-fit: cover;\n  border-radius: 50%;\n  border: 2px solid #af8051;\n}\n.stats {\n  background: rgba(8, 17, 31, 0.9019607843);\n  padding: 7px;\n  border-radius: 8px;\n  font-size: 14px;\n}\n.stat-row {\n  flex-wrap: wrap;\n}\n.bar {\n  margin: 5px 0;\n  background: #412132;\n  height: 9px;\n  border-radius: 6px;\n  overflow: hidden;\n}\n.bar-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #139e92,\n      #80efc3);\n  transition: width 0.38s;\n}\n.enemy-fill {\n  background:\n    linear-gradient(\n      90deg,\n      #c4374f,\n      #ff9672);\n}\n.empty {\n  color: #c3c4cf;\n  background: transparent;\n}\n.target-btn {\n  color: var(--gold);\n  width: 100%;\n  min-height: 36px;\n}\n.target-active {\n  background: var(--gold);\n  color: #281a15;\n  border-radius: 6px;\n}\n@media (max-width: 700px) {\n  .combat-area {\n    padding: 6px 1px;\n    grid-template-columns: 29% 1fr;\n    gap: 5px;\n  }\n  .enemies-list {\n    gap: 5px;\n  }\n  .enemy-card {\n    padding: 5px 2px;\n    border-radius: 14px;\n    flex: 1;\n  }\n  .player-avatar {\n    height: 130px;\n  }\n  .entity-name,\n  .panel-title {\n    font-size: 14px;\n  }\n  .stats,\n  .intent-name,\n  .intent-badge,\n  .target-btn {\n    font-size: 12px;\n    padding: 3px;\n  }\n  .enemy-avatar {\n    width: min(94%, 84px);\n  }\n  .stat-row {\n    justify-content: center;\n  }\n  .stat-label {\n    display: none;\n  }\n}\n/*# sourceMappingURL=arena.css.map */\n", "/* src/app/game-page/hand.scss */\n.hand-zone {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 154px;\n  gap: 12px;\n  max-height: 46dvh;\n  overflow: auto;\n}\n.hand-content {\n  overflow: auto;\n}\n.hand-cards {\n  display: flex;\n  justify-content: safe center;\n  gap: 12px;\n  overflow-x: auto;\n  padding: 14px 6px 9px;\n  scroll-snap-type: x proximity;\n  scrollbar-color: #bb965e #0b1425;\n}\n.card {\n  --edge: #ff9173;\n  --ink: #562131;\n  position: relative;\n  flex: 0 0 clamp(122px, 12vw, 162px);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  background: linear-gradient(var(--ink), #121423);\n  border: 2px solid var(--edge);\n  border-radius: 11px;\n  padding: 5px 5px 12px;\n  scroll-snap-align: center;\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.card-skill {\n  --edge: #7ddafc;\n  --ink: #183f67;\n}\n.card-power {\n  --edge: #e5a5ff;\n  --ink: #51256e;\n}\n.card-art {\n  width: 100%;\n  height: clamp(58px, 10dvh, 106px);\n  background: url(/assets/icon/batalla-normal-mapa.jpeg) center/cover;\n  border-radius: 6px;\n  border-bottom: 1px solid var(--edge);\n}\n.card-skill .card-art {\n  background-image: url(/assets/icon/LunaAngelical.jpeg);\n  background-position: center 30%;\n}\n.heavy .card-art {\n  background-image: url(/assets/icon/batalla-elite-mapa.jpeg);\n}\n.card-cost {\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  background: #0b1222;\n  border: 2px solid var(--gold);\n  border-radius: 50%;\n  font: bold 17px/27px Georgia;\n  width: 31px;\n  color: var(--gold);\n}\n.card-name {\n  font: bold 17px Georgia;\n  color: var(--edge);\n}\n.card-desc,\n.pile-info,\n.hand-hint,\n.hand-scroll-hint {\n  font-size: 14px;\n  line-height: 1.35;\n}\n.hand-hint,\n.hand-scroll-hint {\n  text-align: center;\n  color: #e3d6c3;\n}\n.hand-scroll-hint {\n  display: none;\n}\n.card:enabled:is(:hover, :focus-visible) {\n  transform: translateY(-8px);\n  box-shadow: 0 3px 12px var(--edge);\n}\n.card:enabled:active {\n  transform: scale(0.96);\n}\n.hand-actions {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  gap: 10px;\n}\n.action-btn,\n.retry-btn {\n  padding: 10px;\n  min-height: 46px;\n  background: #162f48;\n  border: 1px solid var(--ice);\n  border-radius: 7px;\n  font-weight: bold;\n  transition: filter 0.2s, transform 0.2s;\n}\n.end-turn-btn,\n.result-btn {\n  background: linear-gradient(#ffe5ad, #dda659);\n  border-color: var(--gold);\n  color: #261729;\n}\n.action-btn:enabled:hover {\n  filter: brightness(1.15);\n  transform: translateY(-2px);\n}\n@media (max-width: 700px) {\n  .hand-zone {\n    grid-template-columns: 100%;\n    grid-template-rows: minmax(0, 1fr) auto;\n    padding: 8px;\n    gap: 6px;\n    max-height: 50dvh;\n  }\n  .hand-actions {\n    flex-direction: row;\n  }\n  .action-btn {\n    flex: 1;\n    font-size: 14px;\n    padding: 6px;\n  }\n  .hand-scroll-hint {\n    display: block;\n  }\n  .hand-header,\n  .pile-info,\n  .hand-scroll-hint,\n  .hand-hint {\n    font-size: 12px;\n  }\n  .hand-cards {\n    gap: 8px;\n  }\n}\n@media (max-height: 520px) {\n  .game-screen {\n    display: flex;\n    flex-direction: column;\n    overflow: auto;\n  }\n  .combat-area,\n  .hand-zone {\n    flex: none;\n    max-height: none;\n  }\n}\n/*# sourceMappingURL=hand.css.map */\n", "/* src/app/game-page/effects.scss */\n.deal {\n  animation: deal 0.28s ease-out backwards;\n  animation-delay: calc(var(--order) * 45ms);\n}\n@keyframes deal {\n  from {\n    opacity: 0;\n    transform: translate(24px, 20px) rotate(7deg);\n  }\n}\n.float-container {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  z-index: 3;\n}\n.floating-damage,\n.floating-message {\n  position: absolute;\n  white-space: nowrap;\n  transform: translateX(-50%);\n  color: #ff9985;\n  text-shadow: 0 2px 3px black, 0 0 6px #000;\n  font: bold clamp(18px, 3vw, 34px) Georgia;\n  animation: rise 1.45s ease-out forwards;\n}\n.floating-message,\n.floating-block {\n  font-size: clamp(13px, 2vw, 22px);\n  color: var(--gold);\n}\n.msg-block,\n.floating-block {\n  color: var(--ice);\n}\n.floating-crit {\n  color: #ffce55;\n}\n@keyframes rise {\n  0% {\n    scale: 0.6;\n  }\n  18% {\n    scale: 1.15;\n  }\n  64% {\n    opacity: 1;\n  }\n  100% {\n    translate: 0 -48px;\n    opacity: 0;\n  }\n}\n.avatar.attack-forward {\n  animation: attackForward 320ms ease-out;\n}\n.avatar.attack-backward {\n  animation: attackBackward 320ms ease-out;\n}\n.avatar.hit-impact {\n  animation: hitImpact 320ms ease-out;\n}\n@keyframes attackForward {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  35% {\n    transform: translateX(20px) rotate(5deg);\n  }\n}\n@keyframes attackBackward {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  35% {\n    transform: translateX(-20px) rotate(-5deg);\n  }\n}\n@keyframes hitImpact {\n  0%, 100% {\n    transform: translateX(0);\n    filter: brightness(1);\n  }\n  30% {\n    transform: translateX(6px);\n    filter: brightness(1.9) drop-shadow(0 0 10px #ef6851);\n  }\n  50% {\n    transform: translateX(-6px);\n  }\n  70% {\n    transform: translateX(3px);\n  }\n}\n/*# sourceMappingURL=effects.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GamePageComponent, { className: "GamePageComponent", filePath: "src/app/game-page/game-page.component.ts", lineNumber: 94 });
})();
export {
  GamePageComponent
};
//# debugId=af0eec7c-50da-5ce7-b71e-791b48ec3a6a
//# sourceMappingURL=game-page.component-WIGS5A54.js.map
