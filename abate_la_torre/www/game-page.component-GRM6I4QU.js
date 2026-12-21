import {
  Component,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵarrowFunction,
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
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-XL3UHA7O.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-GOMI4DH3.js";

// src/app/game-page/game-page.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.name;
var arrowFn0 = (ctx, view) => (x) => {
  const \u0275$index_94_r4 = \u0275\u0275restoreView(view).$index;
  return \u0275\u0275resetView(x.enemyIndex === \u0275$index_94_r4);
};
var arrowFn1 = (ctx, view) => (e) => e.hp > 0;
var _forTrack2 = ($index, $item) => $item.enemyIndex;
var _forTrack3 = ($index, $item) => $item.uid;
function GamePageComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 6)(1, "div", 35)(2, "h2", 36);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "p", 37);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "button", 38);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_10_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.restartGame());
    });
    \u0275\u0275text(7, " Volver a jugar ");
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
    \u0275\u0275textInterpolate(dmg_r3.amount);
  }
}
function GamePageComponent_For_19_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 40);
    \u0275\u0275conditionalCreate(1, GamePageComponent_For_19_Conditional_0_Conditional_1_Template, 2, 0, "span")(2, GamePageComponent_For_19_Conditional_0_Conditional_2_Template, 2, 3, "span", 41);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const dmg_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("left", dmg_r3.x, "%")("top", dmg_r3.y, "%")("animation", "floatDamage 1.2s ease-out forwards");
    \u0275\u0275classProp("floating-crit", dmg_r3.isCrit)("floating-block", dmg_r3.isBlock);
    \u0275\u0275advance();
    \u0275\u0275conditional(dmg_r3.isBlock && dmg_r3.amount === 0 ? 1 : 2);
  }
}
function GamePageComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GamePageComponent_For_19_Conditional_0_Template, 3, 11, "div", 39);
  }
  if (rf & 2) {
    const dmg_r3 = ctx.$implicit;
    \u0275\u0275conditional(dmg_r3.target === "player" ? 0 : -1);
  }
}
function GamePageComponent_Conditional_29_Template(rf, ctx) {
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
function GamePageComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 21);
    \u0275\u0275text(1, "\u{1F6E1} 0");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 24)(1, "span", 42);
    \u0275\u0275text(2, "Cargando enemigos...");
    \u0275\u0275domElementEnd()();
  }
}
function GamePageComponent_Conditional_35_For_2_For_3_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "BLOQUEADO");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_35_For_2_For_3_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const dmg_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classProp("dmg-crit", dmg_r5.isCrit);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(dmg_r5.amount);
  }
}
function GamePageComponent_Conditional_35_For_2_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 40);
    \u0275\u0275conditionalCreate(1, GamePageComponent_Conditional_35_For_2_For_3_Conditional_0_Conditional_1_Template, 2, 0, "span")(2, GamePageComponent_Conditional_35_For_2_For_3_Conditional_0_Conditional_2_Template, 2, 3, "span", 41);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const dmg_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("left", dmg_r5.x, "%")("top", dmg_r5.y, "%")("animation", "floatDamage 1.2s ease-out forwards");
    \u0275\u0275classProp("floating-crit", dmg_r5.isCrit)("floating-block", dmg_r5.isBlock);
    \u0275\u0275advance();
    \u0275\u0275conditional(dmg_r5.isBlock && dmg_r5.amount === 0 ? 1 : 2);
  }
}
function GamePageComponent_Conditional_35_For_2_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GamePageComponent_Conditional_35_For_2_For_3_Conditional_0_Template, 3, 11, "div", 39);
  }
  if (rf & 2) {
    const dmg_r5 = ctx.$implicit;
    const \u0275$index_94_r6 = \u0275\u0275nextContext().$index;
    \u0275\u0275conditional(dmg_r5.target === "enemy" && dmg_r5.enemyIndex === \u0275$index_94_r6 ? 0 : -1);
  }
}
function GamePageComponent_Conditional_35_For_2_Conditional_4_For_2_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const intent_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u2694 ", intent_r7.damage);
  }
}
function GamePageComponent_Conditional_35_For_2_Conditional_4_For_2_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 53);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const intent_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F6E1} ", intent_r7.block);
  }
}
function GamePageComponent_Conditional_35_For_2_Conditional_4_For_2_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_35_For_2_Conditional_4_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 51);
    \u0275\u0275conditionalCreate(1, GamePageComponent_Conditional_35_For_2_Conditional_4_For_2_Conditional_0_Conditional_1_Template, 2, 1, "span", 52);
    \u0275\u0275conditionalCreate(2, GamePageComponent_Conditional_35_For_2_Conditional_4_For_2_Conditional_0_Conditional_2_Template, 2, 1, "span", 53);
    \u0275\u0275conditionalCreate(3, GamePageComponent_Conditional_35_For_2_Conditional_4_For_2_Conditional_0_Conditional_3_Template, 2, 0, "span");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 54);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const intent_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("intent-attack", intent_r7.damage > 0)("intent-defend", intent_r7.block > 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(intent_r7.damage > 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(intent_r7.block > 0 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(intent_r7.damage === 0 && intent_r7.block === 0 ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(intent_r7.action.name);
  }
}
function GamePageComponent_Conditional_35_For_2_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GamePageComponent_Conditional_35_For_2_Conditional_4_For_2_Conditional_0_Template, 6, 8);
  }
  if (rf & 2) {
    const intent_r7 = ctx.$implicit;
    const \u0275$index_94_r6 = \u0275\u0275nextContext(2).$index;
    \u0275\u0275conditional(intent_r7.enemyIndex === \u0275$index_94_r6 ? 0 : -1);
  }
}
function GamePageComponent_Conditional_35_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 46);
    \u0275\u0275repeaterCreate(1, GamePageComponent_Conditional_35_For_2_Conditional_4_For_2_Template, 1, 1, null, null, _forTrack2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.enemyIntents());
  }
}
function GamePageComponent_Conditional_35_For_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const enemy_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F6E1} ", enemy_r8.block);
  }
}
function GamePageComponent_Conditional_35_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 21);
    \u0275\u0275text(1, "\u{1F6E1} 0");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_35_For_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 55);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_35_For_2_Conditional_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const \u0275$index_94_r6 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectedEnemyIndex = \u0275$index_94_r6);
    });
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r9 = \u0275\u0275nextContext();
    const enemy_r8 = ctx_r9.$implicit;
    const \u0275$index_94_r6 = ctx_r9.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("target-active", ctx_r1.selectedEnemyIndex === \u0275$index_94_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Atacar a ", enemy_r8.name, " ");
  }
}
function GamePageComponent_Conditional_35_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 44)(1, "div", 45);
    \u0275\u0275repeaterCreate(2, GamePageComponent_Conditional_35_For_2_For_3_Template, 1, 1, null, null, _forTrack0);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(4, GamePageComponent_Conditional_35_For_2_Conditional_4_Template, 3, 0, "div", 46);
    \u0275\u0275domElementStart(5, "p", 9);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "div", 47)(8, "span", 48);
    \u0275\u0275text(9, "\u2620");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(10, "div", 13)(11, "div", 14)(12, "span", 15);
    \u0275\u0275text(13, "Vida");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(14, "span", 16);
    \u0275\u0275text(15);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(16, "div", 17);
    \u0275\u0275domElement(17, "div", 49);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(18, "div", 19);
    \u0275\u0275conditionalCreate(19, GamePageComponent_Conditional_35_For_2_Conditional_19_Template, 2, 1, "span", 20)(20, GamePageComponent_Conditional_35_For_2_Conditional_20_Template, 2, 0, "span", 21);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(21, GamePageComponent_Conditional_35_For_2_Conditional_21_Template, 2, 3, "button", 50);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const enemy_r8 = ctx.$implicit;
    const \u0275$index_94_r6 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("enemy-selected", ctx_r1.selectedEnemyIndex === \u0275$index_94_r6)("enemy-dead", enemy_r8.hp <= 0);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.floatingDamage());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(enemy_r8.hp > 0 && ctx_r1.enemyIntents().some(\u0275\u0275arrowFunction(12, arrowFn0, ctx)) ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(enemy_r8.name);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate2("", enemy_r8.hp, " / ", enemy_r8.maxHp);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.hpPercent(enemy_r8), "%");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(enemy_r8.block > 0 ? 19 : 20);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.turn() === "player" && enemy_r8.hp > 0 && ctx_r1.enemies().filter(\u0275\u0275arrowFunction(13, arrowFn1, ctx)).length > 1 ? 21 : -1);
  }
}
function GamePageComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 25);
    \u0275\u0275repeaterCreate(1, GamePageComponent_Conditional_35_For_2_Template, 22, 14, "div", 43, _forTrack1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.enemies());
  }
}
function GamePageComponent_For_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 56);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const entry_r11 = ctx.$implicit;
    \u0275\u0275classProp("log-system", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", entry_r11.text, " ");
  }
}
function GamePageComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 34);
    \u0275\u0275text(1, "Cargando cartas...");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 34);
    \u0275\u0275text(1, "Error al cargar las cartas");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 34);
    \u0275\u0275text(1, "Esperando a que los enemigos terminen su turno...");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_51_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 62);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_51_For_2_Template_button_click_0_listener() {
      const card_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.playCard(card_r14));
    });
    \u0275\u0275domElementStart(1, "span", 63);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 64)(4, "span", 65);
    \u0275\u0275text(5, "\u2726");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "span", 66);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 67);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const card_r14 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("card-attack", card_r14.type === "attack")("card-skill", card_r14.type === "skill")("card-power", card_r14.type === "power")("card-played", ctx_r1.playedCardId === card_r14.uid)("card-disabled", !ctx_r1.canPlayCard(card_r14))("card-targetable", card_r14.target === "enemy" && ctx_r1.canPlayCard(card_r14));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r14.cost);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(card_r14.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r14.desc);
  }
}
function GamePageComponent_Conditional_51_ForEmpty_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 34);
    \u0275\u0275text(1, "No tienes cartas en la mano");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 57);
    \u0275\u0275repeaterCreate(1, GamePageComponent_Conditional_51_For_2_Template, 10, 15, "button", 58, _forTrack3, false, GamePageComponent_Conditional_51_ForEmpty_3_Template, 2, 0, "p", 34);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "div", 59)(5, "button", 60);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_51_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.drawOne());
    });
    \u0275\u0275text(6, " \u26A11 Robar carta ");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "button", 61);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_51_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.endTurn());
    });
    \u0275\u0275text(8, " Terminar turno ");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(9, "p", 34);
    \u0275\u0275text(10, "Haz clic en una carta para jugarla. Las cartas rojas atacan, azules defienden, moradas son de poder.");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.hand());
    \u0275\u0275advance(4);
    \u0275\u0275domProperty("disabled", !ctx_r1.canDraw());
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("disabled", ctx_r1.turn() !== "player");
  }
}
var _GamePageComponent = class _GamePageComponent {
  constructor() {
    this.nickname = "";
    this.floor = 1;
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
    this.selectedEnemyIndex = null;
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
    this.combatLog = signal(
      [],
      ...ngDevMode ? [{ debugName: "combatLog" }] : (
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
    this.floatId = 0;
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
    this.loadingEnemies.set(true);
    this.loadError.set(false);
    try {
      const res = await fetch("assets/data/enemies.json");
      const data = await res.json();
      const validEnemies = data.enemies.filter((e) => e.tier === "normal" && this.floor >= e.minFloor && this.floor <= e.maxFloor);
      const picked = validEnemies.sort(() => 0.5 - Math.random()).slice(0, 2);
      this.enemyDefs.set(picked);
      const mapped = picked.map((e) => ({
        name: e.name,
        hp: e.baseMaxHp,
        maxHp: e.baseMaxHp,
        block: e.initialBlock
      }));
      this.enemies.set(mapped.length > 0 ? mapped : [{ name: "Esbirro de la Torre", hp: 40, maxHp: 40, block: 0 }]);
    } catch {
      this.loadError.set(true);
      this.enemies.set([{ name: "Esbirro de la Torre", hp: 40, maxHp: 40, block: 0 }]);
    } finally {
      this.loadingEnemies.set(false);
    }
    await this.loadCards();
    this.calculateEnemyIntents();
    this.applyEnemyIntentBlocks();
    this.logCombat("\xA1Comienza el combate! T\xFA empiezas.");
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
  canDraw() {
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
  }
  /** Devuelve true si la carta se puede jugar ahora */
  canPlayCard(card) {
    if (this.turn() !== "player" || this.gameStatus() !== "playing")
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
    if (!this.canPlayCard(card))
      return;
    this.energy.update((e) => e - card.cost);
    this.playedCardId = card.uid;
    this.hand.update((h) => h.filter((c) => c.uid !== card.uid));
    await this.applyCardEffects(card);
    if (card.exhaust) {
      this.exhaustedPile.update((d) => [...d, card]);
    } else {
      this.discardPile.update((d) => [...d, card]);
    }
    this.playedCardId = null;
    if (card.draw > 0) {
      this.drawCards(card.draw);
    }
    if (!this.enemiesAlive()) {
      this.endCombat("victory");
    }
  }
  async applyCardEffects(card) {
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
      const targetIdx = this.selectTarget(living);
      this.selectedEnemyIndex = targetIdx;
      for (let h = 0; h < card.hits; h++) {
        await this.dealDamageToEnemy(targetIdx, card.damage);
      }
      if (card.block > 0)
        this.gainBlock(card.block);
    } else if (card.target === "self") {
      if (card.block > 0)
        this.gainBlock(card.block);
    }
  }
  selectTarget(living) {
    if (this.selectedEnemyIndex != null && living.some((x) => x.index === this.selectedEnemyIndex)) {
      return this.selectedEnemyIndex;
    }
    return living[0]?.index ?? 0;
  }
  async dealDamageToEnemy(enemyIndex, damage) {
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
        x: 50 + Math.random() * 40,
        y: 20 + Math.random() * 20,
        isCrit: false,
        isBlock: absorbed > 0
      });
      return updated;
    });
    await new Promise((r) => setTimeout(r, 200));
  }
  gainBlock(amount) {
    this.player.block += amount;
    this.logCombat(`Ganaste ${amount} bloqueo.`);
  }
  enemiesAlive() {
    return this.enemies().some((e) => e.hp > 0);
  }
  playerAlive() {
    return this.player.hp > 0;
  }
  /** Terminar turno del jugador -> turno de los enemigos */
  async endTurn() {
    if (this.turn() !== "player" || this.gameStatus() !== "playing")
      return;
    this.discardPile.update((d) => [...d, ...this.hand()]);
    this.hand.set([]);
    this.selectedEnemyIndex = null;
    this.logCombat("Turno de los enemigos...");
    this.turn.set("enemy");
    await this.enemyTurn();
  }
  calculateEnemyIntents() {
    const intents = this.enemies().map((e, i) => {
      if (e.hp <= 0) {
        return { enemyIndex: i, action: { id: "none", name: "Muerto", type: "attack" }, damage: 0, block: 0, isCrit: false };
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
    this.drawCards(this.HAND_SIZE);
    this.calculateEnemyIntents();
    this.applyEnemyIntentBlocks();
    this.logCombat("\xA1Tu turno! Energ\xEDa restaurada.");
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
        x: 50 + Math.random() * 40,
        y: 40 + Math.random() * 20,
        isCrit,
        isBlock: absorbed > 0
      });
      await new Promise((r) => setTimeout(r, 400));
    }
    if (action.type === "defend" || action.type === "attack_defend") {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  endCombat(status) {
    this.gameStatus.set(status);
    this.turn.set("enemy");
    if (status === "victory") {
      this.logCombat("\xA1Victoria! Has derrotado a todos los enemigos.");
    } else {
      this.logCombat("Has sido derrotado...");
    }
  }
  addFloatingDamage(dmg) {
    this.floatingDamage.update((f) => [...f, dmg]);
    setTimeout(() => {
      this.floatingDamage.update((f) => f.filter((x) => x.id !== dmg.id));
    }, 1200);
  }
  logCombat(text) {
    this.combatLog.update((log) => [...log, { text, type: "system" }]);
  }
  hpPercent(entity) {
    return Math.max(0, Math.min(100, entity.hp / entity.maxHp * 100));
  }
  restartGame() {
    window.location.reload();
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
_GamePageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GamePageComponent, selectors: [["app-game-page"]], decls: 52, vars: 25, consts: [[1, "game-screen"], [1, "game-topbar"], [1, "floor-label"], [1, "deck-label"], [1, "energy-label"], [1, "turn-badge"], [1, "result-overlay"], ["aria-label", "\xC1rea de combate", 1, "combat-area"], [1, "entity-panel", "player-panel"], [1, "entity-name"], ["aria-hidden", "true", 1, "avatar", "player-avatar"], ["src", "assets/icon/Luna-guerrera.png", "alt", "Avatar del jugador", 1, "avatar-icon"], [1, "float-container", "player-floats"], [1, "stats"], [1, "stat-row"], [1, "stat-label"], [1, "stat-value"], [1, "bar", "hp-bar"], [1, "bar-fill", "hp-fill"], [1, "stat-row", "block-row"], [1, "block-badge"], [1, "block-badge", "empty"], [1, "entity-panel", "enemies-panel"], [1, "panel-title"], [1, "loading-enemies"], [1, "enemies-list"], ["aria-label", "Registro de combate", 1, "combat-log"], [1, "log-title"], [1, "log-entries"], [1, "log-entry", 3, "log-system"], ["aria-label", "Cartas en mano", 1, "hand-zone"], [1, "hand-header"], [1, "hand-label"], [1, "pile-info"], [1, "hand-hint"], [1, "result-card"], [1, "result-title"], [1, "result-sub"], ["type", "button", 1, "action-btn", "result-btn", 3, "click"], [1, "floating-damage", 3, "floating-crit", "floating-block", "left", "top", "animation"], [1, "floating-damage"], [3, "dmg-crit"], [1, "loading-text"], [1, "enemy-card", 3, "enemy-selected", "enemy-dead"], [1, "enemy-card"], [1, "float-container", "enemy-floats"], [1, "enemy-intent"], ["aria-hidden", "true", 1, "avatar", "enemy-avatar"], [1, "avatar-icon"], [1, "bar-fill", "hp-fill", "enemy-fill"], ["type", "button", 1, "target-btn", 3, "target-active"], [1, "intent-badge"], [1, "intent-dmg"], [1, "intent-block"], [1, "intent-name"], ["type", "button", 1, "target-btn", 3, "click"], [1, "log-entry"], [1, "hand-cards"], ["type", "button", 1, "card", 3, "card-attack", "card-skill", "card-power", "card-played", "card-disabled", "card-targetable"], [1, "hand-actions"], ["type", "button", 1, "action-btn", "draw-btn", 3, "click", "disabled"], ["type", "button", 1, "action-btn", "end-turn-btn", 3, "click", "disabled"], ["type", "button", 1, "card", 3, "click"], [1, "card-cost"], ["aria-hidden", "true", 1, "card-art"], [1, "card-art-icon"], [1, "card-name"], [1, "card-desc"]], template: function GamePageComponent_Template(rf, ctx) {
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
    \u0275\u0275conditionalCreate(10, GamePageComponent_Conditional_10_Template, 8, 6, "div", 6);
    \u0275\u0275domElementStart(11, "section", 7)(12, "div", 8)(13, "p", 9);
    \u0275\u0275text(14);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(15, "div", 10);
    \u0275\u0275domElement(16, "img", 11);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "div", 12);
    \u0275\u0275repeaterCreate(18, GamePageComponent_For_19_Template, 1, 1, null, null, _forTrack0);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(20, "div", 13)(21, "div", 14)(22, "span", 15);
    \u0275\u0275text(23, "Vida");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(24, "span", 16);
    \u0275\u0275text(25);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(26, "div", 17);
    \u0275\u0275domElement(27, "div", 18);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(28, "div", 19);
    \u0275\u0275conditionalCreate(29, GamePageComponent_Conditional_29_Template, 2, 1, "span", 20)(30, GamePageComponent_Conditional_30_Template, 2, 0, "span", 21);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(31, "div", 22)(32, "p", 23);
    \u0275\u0275text(33, "Enemigos");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(34, GamePageComponent_Conditional_34_Template, 3, 0, "div", 24)(35, GamePageComponent_Conditional_35_Template, 3, 0, "div", 25);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(36, "section", 26)(37, "p", 27);
    \u0275\u0275text(38, "Combate");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(39, "div", 28);
    \u0275\u0275repeaterCreate(40, GamePageComponent_For_41_Template, 2, 3, "div", 29, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(42, "section", 30)(43, "div", 31)(44, "p", 32);
    \u0275\u0275text(45);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(46, "p", 33);
    \u0275\u0275text(47);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(48, GamePageComponent_Conditional_48_Template, 2, 0, "p", 34)(49, GamePageComponent_Conditional_49_Template, 2, 0, "p", 34)(50, GamePageComponent_Conditional_50_Template, 2, 0, "p", 34)(51, GamePageComponent_Conditional_51_Template, 11, 3);
    \u0275\u0275domElementEnd()();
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
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.player.name);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx.floatingDamage());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", ctx.player.hp, " / ", ctx.player.maxHp);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx.hpPercent(ctx.player), "%");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.player.block > 0 ? 29 : 30);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx.loadingEnemies() ? 34 : 35);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx.combatLog());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("Tu mano (", ctx.hand().length, " / ", ctx.HAND_SIZE, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" Mazo: ", ctx.drawPile().length, " \xB7 Descarte: ", ctx.discardPile().length, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loadingCards() ? 48 : ctx.loadCardsError() ? 49 : ctx.turn() === "enemy" ? 50 : 51);
  }
}, styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  color: #e8e0d4;\n  line-height: 1.4;\n}\n[_nghost-%COMP%] {\n  --%NS%bg: #0f0c0b;\n  --%NS%panel: rgba(20, 18, 16, 0.75);\n  --%NS%border: #4a4032;\n  --%NS%accent: #d4b87a;\n  --%NS%text: #e8e0d4;\n  --%NS%muted: #a89a86;\n  --%NS%danger: #c0392b;\n  --%NS%skill: #2980b9;\n  --%NS%power: #8e44ad;\n  --%NS%success: #66bb6a;\n  --%NS%block: #8ec5d8;\n}\n.game-screen[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background:\n    radial-gradient(\n      ellipse 60% 40% at 30% 20%,\n      rgba(120, 30, 20, 0.15) 0%,\n      transparent 50%),\n    radial-gradient(\n      ellipse 50% 35% at 75% 30%,\n      rgba(60, 15, 8, 0.2) 0%,\n      transparent 45%),\n    linear-gradient(\n      180deg,\n      #0f0c0b 0%,\n      #141210 35%,\n      #0f0c0b 100%);\n  padding: 12px 12px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  box-sizing: border-box;\n  overflow-y: auto;\n}\n.game-topbar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  padding: 7px 11px;\n  border: 1px solid var(--%NS%border);\n  background: rgba(0, 0, 0, 0.45);\n  font-size: 0.72rem;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: #b89b6a;\n}\n.energy-label[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--%NS%text);\n}\n.energy-label.energy-low[_ngcontent-%COMP%] {\n  color: #e88070;\n}\n.turn-badge[_ngcontent-%COMP%] {\n  padding: 3px 9px;\n  border-radius: 12px;\n  border: 1px solid rgba(201, 168, 108, 0.35);\n  font-weight: 700;\n  font-size: 0.7rem;\n  white-space: nowrap;\n}\n.turn-badge.turn-player[_ngcontent-%COMP%] {\n  background: rgba(102, 187, 106, 0.15);\n  border-color: rgba(102, 187, 106, 0.45);\n  color: var(--%NS%success);\n}\n.turn-badge.turn-enemy[_ngcontent-%COMP%] {\n  background: rgba(231, 76, 60, 0.15);\n  border-color: rgba(231, 76, 60, 0.45);\n  color: #f5b7b1;\n}\n.result-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.8);\n  z-index: 100;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  padding: 20px;\n  box-sizing: border-box;\n}\n.result-card[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 30px 24px;\n  border-radius: 12px;\n  border: 2px solid var(--%NS%border);\n  background: rgba(16, 14, 12, 0.95);\n  max-width: 400px;\n  width: 100%;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);\n  animation: _ngcontent-%COMP%_resultPop 0.35s ease both;\n}\n@keyframes _ngcontent-%COMP%_resultPop {\n  from {\n    opacity: 0;\n    transform: scale(0.92);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n.result-card.result-win[_ngcontent-%COMP%] {\n  border-color: var(--%NS%success);\n}\n.result-card.result-lose[_ngcontent-%COMP%] {\n  border-color: var(--%NS%danger);\n}\n.result-title[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-family: Georgia, serif;\n  font-size: 1.7rem;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n}\n.result-card.result-win[_ngcontent-%COMP%]   .result-title[_ngcontent-%COMP%] {\n  color: var(--%NS%success);\n}\n.result-card.result-lose[_ngcontent-%COMP%]   .result-title[_ngcontent-%COMP%] {\n  color: var(--%NS%danger);\n}\n.result-sub[_ngcontent-%COMP%] {\n  margin: 0 0 20px;\n  font-size: 0.9rem;\n  color: var(--%NS%muted);\n}\n.result-btn[_ngcontent-%COMP%] {\n  padding: 0.6rem 1.5rem;\n  border-radius: 8px;\n  border: 1px solid currentColor;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  font-weight: 700;\n  font-size: 0.85rem;\n}\n.result-btn[_ngcontent-%COMP%]:hover {\n  filter: brightness(1.25);\n}\n.combat-area[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1.7fr;\n  gap: 16px;\n  align-items: start;\n  min-height: 240px;\n}\n@media (max-width: 768px) {\n  .combat-area[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    min-height: auto;\n    gap: 14px;\n  }\n}\n.entity-panel[_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%border);\n  background: var(--%NS%panel);\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  border-radius: 7px;\n}\n.player-panel[_ngcontent-%COMP%] {\n  justify-content: center;\n  max-width: 320px;\n}\n.panel-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 0.78rem;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n  color: var(--%NS%accent);\n  text-align: center;\n}\n.entity-name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 1.05rem;\n  color: var(--%NS%text);\n  text-align: center;\n}\n.avatar[_ngcontent-%COMP%] {\n  width: 92px;\n  height: 92px;\n  margin: 0 auto 5px;\n  border: 2px solid var(--%NS%border);\n  background:\n    radial-gradient(\n      circle at 40% 30%,\n      #2a2218 0%,\n      #0b0a09 70%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}\n.avatar-icon[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  opacity: 0.9;\n}\n.player-avatar[_ngcontent-%COMP%] {\n  border-color: var(--%NS%accent);\n  box-shadow: 0 0 22px rgba(201, 168, 108, 0.18);\n}\n.enemy-avatar[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  margin: 0 auto 7px;\n}\n.enemy-avatar[_ngcontent-%COMP%]   .avatar-icon[_ngcontent-%COMP%] {\n  font-size: 2rem;\n}\n.stats[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.stat-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.7rem;\n  color: var(--%NS%muted);\n}\n.stat-value[_ngcontent-%COMP%] {\n  color: var(--%NS%text);\n  font-variant-numeric: tabular-nums;\n}\n.bar[_ngcontent-%COMP%] {\n  height: 9px;\n  background: #161310;\n  border: 1px solid var(--%NS%border);\n  overflow: hidden;\n  border-radius: 4px;\n}\n.bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  transition: width 0.3s ease;\n}\n.hp-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #8b2020 0%,\n      #c43a2a 100%);\n}\n.enemy-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #7a1f1f 0%,\n      #a83228 100%);\n}\n.block-row[_ngcontent-%COMP%] {\n  justify-content: flex-start;\n  margin-top: 3px;\n}\n.block-badge[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: var(--%NS%block);\n  background: rgba(142, 197, 216, 0.12);\n  border: 1px solid rgba(142, 197, 216, 0.35);\n  padding: 2px 8px;\n  border-radius: 9px;\n}\n.block-badge.empty[_ngcontent-%COMP%] {\n  color: #6b6358;\n  background: transparent;\n  border-color: #3d352a;\n}\n.enemies-panel[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.enemies-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  justify-content: center;\n  align-items: flex-start;\n}\n.enemy-card[_ngcontent-%COMP%] {\n  flex: 1 1 160px;\n  max-width: 220px;\n  border: 1px solid var(--%NS%border);\n  background: rgba(10, 9, 8, 0.7);\n  padding: 11px;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  border-radius: 7px;\n  position: relative;\n  transition:\n    border-color 0.2s,\n    box-shadow 0.2s,\n    transform 0.2s;\n}\n.enemy-card.enemy-selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%accent);\n  box-shadow: 0 0 0 2px rgba(212, 184, 122, 0.25), 0 6px 18px rgba(0, 0, 0, 0.4);\n}\n.enemy-card.enemy-dead[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  filter: grayscale(1) brightness(0.7);\n  border-color: #3d352a;\n}\n.enemy-intent[_ngcontent-%COMP%] {\n  margin-bottom: 3px;\n  text-align: center;\n}\n.intent-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 9px;\n  border-radius: 10px;\n  font-size: 0.72rem;\n  font-weight: 800;\n  border: 1px solid currentColor;\n  background: rgba(0, 0, 0, 0.35);\n}\n.intent-badge.intent-attack[_ngcontent-%COMP%] {\n  color: #ff6b6b;\n  border-color: #ff6b6b;\n}\n.intent-badge.intent-defend[_ngcontent-%COMP%] {\n  color: #8ec5d8;\n  border-color: #8ec5d8;\n}\n.intent-dmg[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n}\n.intent-block[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n}\n.intent-name[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  color: #b8a994;\n  margin-top: 2px;\n  display: block;\n}\n.target-btn[_ngcontent-%COMP%] {\n  margin-top: 5px;\n  padding: 3px 7px;\n  border-radius: 6px;\n  border: 1px solid var(--%NS%accent);\n  background: rgba(212, 184, 122, 0.1);\n  color: var(--%NS%accent);\n  cursor: pointer;\n  font-size: 0.64rem;\n  font-weight: 700;\n  width: 100%;\n}\n.target-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(212, 184, 122, 0.25);\n}\n.target-btn.target-active[_ngcontent-%COMP%] {\n  background: var(--%NS%accent);\n  color: #0f0c0b;\n}\n.hand-zone[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--%NS%border);\n  padding-top: 11px;\n  flex-shrink: 0;\n}\n.hand-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 9px;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.hand-label[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.68rem;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n  color: #6b5f50;\n}\n.pile-info[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.78rem;\n  color: var(--%NS%muted);\n  white-space: nowrap;\n}\n.hand-cards[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 8px;\n  min-height: 180px;\n  padding-bottom: 4px;\n}\n.card[_ngcontent-%COMP%] {\n  width: 120px;\n  min-height: 178px;\n  max-height: 210px;\n  background:\n    linear-gradient(\n      180deg,\n      rgba(212, 184, 122, 0.05) 0%,\n      transparent 35%),\n    linear-gradient(\n      180deg,\n      #252019 0%,\n      #161310 60%,\n      #0f0d0b 100%);\n  border: 2px solid var(--%NS%border);\n  border-radius: 6px;\n  color: var(--%NS%text);\n  padding: 5px 5px 9px;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3px;\n  transition:\n    transform 0.18s ease,\n    border-color 0.18s ease,\n    box-shadow 0.18s ease,\n    filter 0.18s ease;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.45);\n  position: relative;\n  overflow: visible;\n  box-sizing: border-box;\n}\n.card[_ngcontent-%COMP%]:not(.card-disabled):hover {\n  transform: translateY(-8px);\n  border-color: var(--%NS%accent);\n  filter: brightness(1.08);\n  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.6), 0 0 16px rgba(201, 168, 108, 0.12);\n}\n.card[_ngcontent-%COMP%]:active {\n  transform: translateY(-3px) scale(0.98);\n}\n.card-disabled[_ngcontent-%COMP%] {\n  opacity: 0.55;\n  filter: grayscale(0.7) brightness(0.85);\n  cursor: not-allowed;\n  border-color: #3d352a;\n}\n.card-disabled[_ngcontent-%COMP%]:hover {\n  transform: none;\n  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.45);\n}\n.card-played[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_cardPlay 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;\n  pointer-events: none;\n}\n@keyframes _ngcontent-%COMP%_cardPlay {\n  0% {\n    transform: translateY(0) scale(1) rotate(0);\n    opacity: 1;\n    filter: brightness(1);\n  }\n  40% {\n    transform: translateY(-26px) scale(1.04) rotate(-3deg);\n    opacity: 1;\n    filter: brightness(1.3);\n  }\n  100% {\n    transform: translateY(-100px) scale(0.68) rotate(-8deg);\n    opacity: 0;\n    filter: brightness(1.5);\n  }\n}\n.card-cost[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background:\n    radial-gradient(\n      circle at 35% 30%,\n      #4a7ba0 0%,\n      #1e3a52 70%,\n      #142838 100%);\n  border: 2px solid #6ea8d4;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.78rem;\n  font-weight: 800;\n  color: #e8f4ff;\n  flex-shrink: 0;\n  margin-bottom: 2px;\n}\n.card-art[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 56px;\n  border: 1px solid #5a4a32;\n  border-radius: 4px;\n  background:\n    radial-gradient(\n      ellipse at 50% 30%,\n      rgba(201, 168, 108, 0.12) 0%,\n      transparent 55%),\n    linear-gradient(\n      180deg,\n      #2a241c 0%,\n      #1a1610 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  margin-bottom: 3px;\n}\n.card-art-icon[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  color: var(--%NS%accent);\n  opacity: 0.85;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);\n}\n.card-name[_ngcontent-%COMP%] {\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 0.78rem;\n  font-weight: 800;\n  color: #f0e6d2;\n  text-align: center;\n  line-height: 1.15;\n  padding: 2px 3px;\n  width: 100%;\n  border-top: 1px solid rgba(122, 100, 66, 0.5);\n  border-bottom: 1px solid rgba(122, 100, 66, 0.5);\n  letter-spacing: 0.02em;\n  flex-shrink: 0;\n  margin-bottom: 2px;\n  overflow: hidden;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n}\n.card-desc[_ngcontent-%COMP%] {\n  font-size: 0.58rem;\n  line-height: 1.25;\n  color: #b8a994;\n  text-align: center;\n  padding: 0 2px;\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  -webkit-box-orient: vertical;\n}\n.card-attack[_ngcontent-%COMP%] {\n  border-color: var(--%NS%danger);\n}\n.card-skill[_ngcontent-%COMP%] {\n  border-color: var(--%NS%skill);\n}\n.card-power[_ngcontent-%COMP%] {\n  border-color: var(--%NS%power);\n}\n.card-attack[_ngcontent-%COMP%]   .card-cost[_ngcontent-%COMP%] {\n  background:\n    radial-gradient(\n      circle at 35% 30%,\n      #a83228 0%,\n      #5b1a18 70%,\n      #2d0d0c 100%);\n  border-color: #c46a6a;\n}\n.card-skill[_ngcontent-%COMP%]   .card-cost[_ngcontent-%COMP%] {\n  background:\n    radial-gradient(\n      circle at 35% 30%,\n      #2980b9 0%,\n      #1a4a7a 70%,\n      #0d253d 100%);\n  border-color: #6fa8dc;\n}\n.card-power[_ngcontent-%COMP%]   .card-cost[_ngcontent-%COMP%] {\n  background:\n    radial-gradient(\n      circle at 35% 30%,\n      #8e44ad 0%,\n      #4f2a6b 70%,\n      #271536 100%);\n  border-color: #b388cc;\n}\n.hand-hint[_ngcontent-%COMP%] {\n  margin: 9px 0 0;\n  text-align: center;\n  font-size: 0.66rem;\n  letter-spacing: 0.1em;\n  color: #5c5346;\n}\n.hand-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 9px;\n  margin-top: 9px;\n  flex-wrap: wrap;\n}\n.action-btn[_ngcontent-%COMP%] {\n  padding: 0.5rem 1.2rem;\n  border-radius: 7px;\n  border: 1px solid currentColor;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  font-weight: 700;\n  font-size: 0.78rem;\n  transition: filter 0.2s;\n  white-space: nowrap;\n}\n.action-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(1.25);\n}\n.action-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.combat-log[_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%border);\n  background: rgba(8, 7, 6, 0.6);\n  border-radius: 7px;\n  padding: 9px 11px;\n  max-height: 130px;\n  overflow-y: auto;\n  flex-shrink: 0;\n}\n.log-title[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 0.66rem;\n  letter-spacing: 0.15em;\n  text-transform: uppercase;\n  color: #8a7a66;\n  text-align: center;\n}\n.log-entries[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.log-entry[_ngcontent-%COMP%] {\n  font-size: 0.66rem;\n  line-height: 1.3;\n  padding: 2px 5px;\n  border-radius: 4px;\n  text-align: left;\n  white-space: pre-wrap;\n}\n.log-entry.log-player[_ngcontent-%COMP%] {\n  color: #a5d6a7;\n}\n.log-entry.log-enemy[_ngcontent-%COMP%] {\n  color: #f5b7b1;\n}\n.log-entry.log-system[_ngcontent-%COMP%] {\n  color: #b8a994;\n  font-style: italic;\n}\n.float-container[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  overflow: visible;\n}\n.player-floats[_ngcontent-%COMP%] {\n}\n.enemy-floats[_ngcontent-%COMP%] {\n}\n.floating-damage[_ngcontent-%COMP%] {\n  position: absolute;\n  font-weight: 900;\n  font-size: 1.1rem;\n  letter-spacing: 0.5px;\n  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);\n  pointer-events: none;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.floating-damage[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-block;\n}\n.floating-damage.floating-crit[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #ffd700;\n  text-shadow: 0 2px 6px rgba(255, 215, 0, 0.6);\n  filter: drop-shadow(0 0 3px rgba(255, 215, 0, 0.8));\n}\n.floating-damage.floating-block[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #8ec5d8;\n  text-shadow: 0 2px 6px rgba(142, 197, 216, 0.6);\n}\n.floating-damage[_ngcontent-%COMP%]:not(.floating-block):not(.floating-crit)   span[_ngcontent-%COMP%] {\n  color: #ff4444;\n}\n@keyframes _ngcontent-%COMP%_floatDamage {\n  0% {\n    transform: translateY(0) scale(1);\n    opacity: 1;\n  }\n  60% {\n    transform: translateY(-30px) scale(1.2);\n    opacity: 1;\n  }\n  100% {\n    transform: translateY(-50px) scale(0.9);\n    opacity: 0;\n  }\n}\n.entity-panel[_ngcontent-%COMP%] {\n  position: relative;\n}\n@media (max-width: 1100px) {\n  .card[_ngcontent-%COMP%] {\n    width: 112px;\n    min-height: 168px;\n  }\n  .card-name[_ngcontent-%COMP%] {\n    font-size: 0.74rem;\n  }\n  .card-desc[_ngcontent-%COMP%] {\n    font-size: 0.56rem;\n  }\n}\n@media (max-width: 900px) {\n  .combat-area[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    min-height: auto;\n  }\n  .card[_ngcontent-%COMP%] {\n    width: 105px;\n    min-height: 160px;\n  }\n  .hand-cards[_ngcontent-%COMP%] {\n    gap: 6px;\n    min-height: 170px;\n  }\n  .game-topbar[_ngcontent-%COMP%] {\n    font-size: 0.68rem;\n    gap: 6px;\n  }\n}\n@media (max-width: 640px) {\n  .card[_ngcontent-%COMP%] {\n    width: 98px;\n    min-height: 150px;\n    padding: 4px 4px 8px;\n  }\n  .card-cost[_ngcontent-%COMP%] {\n    width: 22px;\n    height: 22px;\n    font-size: 0.72rem;\n  }\n  .card-art[_ngcontent-%COMP%] {\n    height: 50px;\n  }\n  .card-name[_ngcontent-%COMP%] {\n    font-size: 0.7rem;\n  }\n  .card-desc[_ngcontent-%COMP%] {\n    font-size: 0.54rem;\n  }\n  .hand-cards[_ngcontent-%COMP%] {\n    gap: 5px;\n    min-height: 160px;\n  }\n  .combat-log[_ngcontent-%COMP%] {\n    max-height: 110px;\n  }\n  .entity-panel[_ngcontent-%COMP%] {\n    padding: 10px;\n  }\n}\n/*# sourceMappingURL=game-page.component.css.map */'] });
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
    <span class="turn-badge" [class.turn-player]="turn() === 'player'" [class.turn-enemy]="turn() === 'enemy'">
      {{ turn() === 'player' ? '\u{1FA84} Tu turno' : '\u{1F479} Turno enemigo' }}
    </span>
  </header>

  <!-- Victoria / Derrota -->
  @if (gameStatus() !== 'playing') {
  <div class="result-overlay">
    <div class="result-card" [class.result-win]="gameStatus() === 'victory'" [class.result-lose]="gameStatus() === 'defeat'">
      <h2 class="result-title">{{ gameStatus() === 'victory' ? '\xA1VICTORIA!' : 'DERROTA' }}</h2>
      <p class="result-sub">
        {{ gameStatus() === 'victory' ? 'Has derrotado a todos los enemigos del piso ' + floor : 'Has sido derrotado en el piso ' + floor }}
      </p>
      <button type="button" class="action-btn result-btn" (click)="restartGame()">
        Volver a jugar
      </button>
    </div>
  </div>
  }

  <section class="combat-area" aria-label="\xC1rea de combate">
    <!-- Jugador -->
    <div class="entity-panel player-panel">
      <p class="entity-name">{{ player.name }}</p>
      <div class="avatar player-avatar" aria-hidden="true">
        <img class="avatar-icon" src="assets/icon/Luna-guerrera.png" alt="Avatar del jugador">
      </div>
      <!-- Textos flotantes de da\xF1o sobre el jugador -->
      <div class="float-container player-floats">
        @for (dmg of floatingDamage(); track dmg.id) {
        @if (dmg.target === 'player') {
        <div class="floating-damage"
             [class.floating-crit]="dmg.isCrit"
             [class.floating-block]="dmg.isBlock"
             [style.left.%]="dmg.x"
             [style.top.%]="dmg.y"
             [style.animation]="'floatDamage 1.2s ease-out forwards'">
          @if (dmg.isBlock && dmg.amount === 0) {
          <span>BLOQUEADO</span>
          } @else {
          <span [class.dmg-crit]="dmg.isCrit">{{ dmg.amount }}</span>
          }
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
      <p class="panel-title">Enemigos</p>
      @if (loadingEnemies()) {
      <div class="loading-enemies">
        <span class="loading-text">Cargando enemigos...</span>
      </div>
      } @else {
      <div class="enemies-list">
        @for (enemy of enemies(); track enemy.name; let i = $index) {
        <div class="enemy-card" [class.enemy-selected]="selectedEnemyIndex === i" [class.enemy-dead]="enemy.hp <= 0">
          <!-- Textos flotantes de da\xF1o sobre el enemigo -->
          <div class="float-container enemy-floats">
            @for (dmg of floatingDamage(); track dmg.id) {
            @if (dmg.target === 'enemy' && dmg.enemyIndex === i) {
            <div class="floating-damage"
                 [class.floating-crit]="dmg.isCrit"
                 [class.floating-block]="dmg.isBlock"
                 [style.left.%]="dmg.x"
                 [style.top.%]="dmg.y"
                 [style.animation]="'floatDamage 1.2s ease-out forwards'">
              @if (dmg.isBlock && dmg.amount === 0) {
              <span>BLOQUEADO</span>
              } @else {
              <span [class.dmg-crit]="dmg.isCrit">{{ dmg.amount }}</span>
              }
            </div>
            }
            }
          </div>
          <!-- Intenci\xF3n del enemigo (se muestra antes de que act\xFAe, durante tu turno) -->
          @if (enemy.hp > 0 && enemyIntents().some((x) => x.enemyIndex === i)) {
          <div class="enemy-intent">
            @for (intent of enemyIntents(); track intent.enemyIndex; let j = $index) {
            @if (intent.enemyIndex === i) {
            <span class="intent-badge"
              [class.intent-attack]="intent.damage > 0"
              [class.intent-defend]="intent.block > 0">
              @if (intent.damage > 0) {
              <span class="intent-dmg">\u2694 {{ intent.damage }}</span>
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
          <div class="avatar enemy-avatar" aria-hidden="true">
            <span class="avatar-icon">\u2620</span>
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
          @if (turn() === 'player' && enemy.hp > 0 && enemies().filter(e => e.hp > 0).length > 1) {
          <button type="button" class="target-btn" [class.target-active]="selectedEnemyIndex === i" (click)="selectedEnemyIndex = i">
            Atacar a {{ enemy.name }}
          </button>
          }
        </div>
        }
      </div>
      }
    </div>
  </section>

  <!-- Registro de combate -->
  <section class="combat-log" aria-label="Registro de combate">
    <p class="log-title">Combate</p>
    <div class="log-entries">
      @for (entry of combatLog(); track $index) {
      <div class="log-entry" [class.log-system]="true">
        {{ entry.text }}
      </div>
      }
    </div>
  </section>

  <!-- Mano de cartas -->
  <section class="hand-zone" aria-label="Cartas en mano">
    <div class="hand-header">
      <p class="hand-label">Tu mano ({{ hand().length }} / {{ HAND_SIZE }})</p>
      <p class="pile-info">
        Mazo: {{ drawPile().length }} \xB7 Descarte: {{ discardPile().length }}
      </p>
    </div>

    @if (loadingCards()) {
    <p class="hand-hint">Cargando cartas...</p>
    } @else if (loadCardsError()) {
    <p class="hand-hint">Error al cargar las cartas</p>
    } @else if (turn() === 'enemy') {
    <p class="hand-hint">Esperando a que los enemigos terminen su turno...</p>
    } @else {
    <div class="hand-cards">
      @for (card of hand(); track card.uid) {
      <button type="button" class="card"
        [class.card-attack]="card.type === 'attack'"
        [class.card-skill]="card.type === 'skill'"
        [class.card-power]="card.type === 'power'"
        [class.card-played]="playedCardId === card.uid"
        [class.card-disabled]="!canPlayCard(card)"
        [class.card-targetable]="card.target === 'enemy' && canPlayCard(card)"
        (click)="playCard(card)">
        <span class="card-cost">{{ card.cost }}</span>
        <div class="card-art" aria-hidden="true">
          <span class="card-art-icon">\u2726</span>
        </div>
        <span class="card-name">{{ card.name }}</span>
        <span class="card-desc">{{ card.desc }}</span>
      </button>
      } @empty {
      <p class="hand-hint">No tienes cartas en la mano</p>
      }
    </div>

    <div class="hand-actions">
      <button type="button" class="action-btn draw-btn" [disabled]="!canDraw()" (click)="drawOne()">
        \u26A11 Robar carta
      </button>
      <button type="button" class="action-btn end-turn-btn" [disabled]="turn() !== 'player'" (click)="endTurn()">
        Terminar turno
      </button>
    </div>

    <p class="hand-hint">Haz clic en una carta para jugarla. Las cartas rojas atacan, azules defienden, moradas son de poder.</p>
    }
  </section>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/game-page/game-page.component.scss */\n:host {\n  display: block;\n  min-height: 100vh;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  color: #e8e0d4;\n  line-height: 1.4;\n}\n:host {\n  --bg: #0f0c0b;\n  --panel: rgba(20, 18, 16, 0.75);\n  --border: #4a4032;\n  --accent: #d4b87a;\n  --text: #e8e0d4;\n  --muted: #a89a86;\n  --danger: #c0392b;\n  --skill: #2980b9;\n  --power: #8e44ad;\n  --success: #66bb6a;\n  --block: #8ec5d8;\n}\n.game-screen {\n  min-height: 100vh;\n  background:\n    radial-gradient(\n      ellipse 60% 40% at 30% 20%,\n      rgba(120, 30, 20, 0.15) 0%,\n      transparent 50%),\n    radial-gradient(\n      ellipse 50% 35% at 75% 30%,\n      rgba(60, 15, 8, 0.2) 0%,\n      transparent 45%),\n    linear-gradient(\n      180deg,\n      #0f0c0b 0%,\n      #141210 35%,\n      #0f0c0b 100%);\n  padding: 12px 12px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  box-sizing: border-box;\n  overflow-y: auto;\n}\n.game-topbar {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  padding: 7px 11px;\n  border: 1px solid var(--border);\n  background: rgba(0, 0, 0, 0.45);\n  font-size: 0.72rem;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: #b89b6a;\n}\n.energy-label {\n  font-weight: 700;\n  color: var(--text);\n}\n.energy-label.energy-low {\n  color: #e88070;\n}\n.turn-badge {\n  padding: 3px 9px;\n  border-radius: 12px;\n  border: 1px solid rgba(201, 168, 108, 0.35);\n  font-weight: 700;\n  font-size: 0.7rem;\n  white-space: nowrap;\n}\n.turn-badge.turn-player {\n  background: rgba(102, 187, 106, 0.15);\n  border-color: rgba(102, 187, 106, 0.45);\n  color: var(--success);\n}\n.turn-badge.turn-enemy {\n  background: rgba(231, 76, 60, 0.15);\n  border-color: rgba(231, 76, 60, 0.45);\n  color: #f5b7b1;\n}\n.result-overlay {\n  position: fixed;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.8);\n  z-index: 100;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  padding: 20px;\n  box-sizing: border-box;\n}\n.result-card {\n  text-align: center;\n  padding: 30px 24px;\n  border-radius: 12px;\n  border: 2px solid var(--border);\n  background: rgba(16, 14, 12, 0.95);\n  max-width: 400px;\n  width: 100%;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);\n  animation: resultPop 0.35s ease both;\n}\n@keyframes resultPop {\n  from {\n    opacity: 0;\n    transform: scale(0.92);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n.result-card.result-win {\n  border-color: var(--success);\n}\n.result-card.result-lose {\n  border-color: var(--danger);\n}\n.result-title {\n  margin: 0 0 8px;\n  font-family: Georgia, serif;\n  font-size: 1.7rem;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n}\n.result-card.result-win .result-title {\n  color: var(--success);\n}\n.result-card.result-lose .result-title {\n  color: var(--danger);\n}\n.result-sub {\n  margin: 0 0 20px;\n  font-size: 0.9rem;\n  color: var(--muted);\n}\n.result-btn {\n  padding: 0.6rem 1.5rem;\n  border-radius: 8px;\n  border: 1px solid currentColor;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  font-weight: 700;\n  font-size: 0.85rem;\n}\n.result-btn:hover {\n  filter: brightness(1.25);\n}\n.combat-area {\n  display: grid;\n  grid-template-columns: 1fr 1.7fr;\n  gap: 16px;\n  align-items: start;\n  min-height: 240px;\n}\n@media (max-width: 768px) {\n  .combat-area {\n    grid-template-columns: 1fr;\n    min-height: auto;\n    gap: 14px;\n  }\n}\n.entity-panel {\n  border: 1px solid var(--border);\n  background: var(--panel);\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  border-radius: 7px;\n}\n.player-panel {\n  justify-content: center;\n  max-width: 320px;\n}\n.panel-title {\n  margin: 0;\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 0.78rem;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n  color: var(--accent);\n  text-align: center;\n}\n.entity-name {\n  margin: 0;\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 1.05rem;\n  color: var(--text);\n  text-align: center;\n}\n.avatar {\n  width: 92px;\n  height: 92px;\n  margin: 0 auto 5px;\n  border: 2px solid var(--border);\n  background:\n    radial-gradient(\n      circle at 40% 30%,\n      #2a2218 0%,\n      #0b0a09 70%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n}\n.avatar-icon {\n  font-size: 2.4rem;\n  opacity: 0.9;\n}\n.player-avatar {\n  border-color: var(--accent);\n  box-shadow: 0 0 22px rgba(201, 168, 108, 0.18);\n}\n.enemy-avatar {\n  width: 72px;\n  height: 72px;\n  margin: 0 auto 7px;\n}\n.enemy-avatar .avatar-icon {\n  font-size: 2rem;\n}\n.stats {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.stat-row {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.7rem;\n  color: var(--muted);\n}\n.stat-value {\n  color: var(--text);\n  font-variant-numeric: tabular-nums;\n}\n.bar {\n  height: 9px;\n  background: #161310;\n  border: 1px solid var(--border);\n  overflow: hidden;\n  border-radius: 4px;\n}\n.bar-fill {\n  height: 100%;\n  transition: width 0.3s ease;\n}\n.hp-fill {\n  background:\n    linear-gradient(\n      90deg,\n      #8b2020 0%,\n      #c43a2a 100%);\n}\n.enemy-fill {\n  background:\n    linear-gradient(\n      90deg,\n      #7a1f1f 0%,\n      #a83228 100%);\n}\n.block-row {\n  justify-content: flex-start;\n  margin-top: 3px;\n}\n.block-badge {\n  font-size: 0.7rem;\n  color: var(--block);\n  background: rgba(142, 197, 216, 0.12);\n  border: 1px solid rgba(142, 197, 216, 0.35);\n  padding: 2px 8px;\n  border-radius: 9px;\n}\n.block-badge.empty {\n  color: #6b6358;\n  background: transparent;\n  border-color: #3d352a;\n}\n.enemies-panel {\n  flex: 1;\n}\n.enemies-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  justify-content: center;\n  align-items: flex-start;\n}\n.enemy-card {\n  flex: 1 1 160px;\n  max-width: 220px;\n  border: 1px solid var(--border);\n  background: rgba(10, 9, 8, 0.7);\n  padding: 11px;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  border-radius: 7px;\n  position: relative;\n  transition:\n    border-color 0.2s,\n    box-shadow 0.2s,\n    transform 0.2s;\n}\n.enemy-card.enemy-selected {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(212, 184, 122, 0.25), 0 6px 18px rgba(0, 0, 0, 0.4);\n}\n.enemy-card.enemy-dead {\n  opacity: 0.5;\n  filter: grayscale(1) brightness(0.7);\n  border-color: #3d352a;\n}\n.enemy-intent {\n  margin-bottom: 3px;\n  text-align: center;\n}\n.intent-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 9px;\n  border-radius: 10px;\n  font-size: 0.72rem;\n  font-weight: 800;\n  border: 1px solid currentColor;\n  background: rgba(0, 0, 0, 0.35);\n}\n.intent-badge.intent-attack {\n  color: #ff6b6b;\n  border-color: #ff6b6b;\n}\n.intent-badge.intent-defend {\n  color: #8ec5d8;\n  border-color: #8ec5d8;\n}\n.intent-dmg {\n  font-size: 0.85rem;\n}\n.intent-block {\n  font-size: 0.85rem;\n}\n.intent-name {\n  font-size: 0.68rem;\n  color: #b8a994;\n  margin-top: 2px;\n  display: block;\n}\n.target-btn {\n  margin-top: 5px;\n  padding: 3px 7px;\n  border-radius: 6px;\n  border: 1px solid var(--accent);\n  background: rgba(212, 184, 122, 0.1);\n  color: var(--accent);\n  cursor: pointer;\n  font-size: 0.64rem;\n  font-weight: 700;\n  width: 100%;\n}\n.target-btn:hover {\n  background: rgba(212, 184, 122, 0.25);\n}\n.target-btn.target-active {\n  background: var(--accent);\n  color: #0f0c0b;\n}\n.hand-zone {\n  border-top: 1px solid var(--border);\n  padding-top: 11px;\n  flex-shrink: 0;\n}\n.hand-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 9px;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.hand-label {\n  margin: 0;\n  font-size: 0.68rem;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n  color: #6b5f50;\n}\n.pile-info {\n  margin: 0;\n  font-size: 0.78rem;\n  color: var(--muted);\n  white-space: nowrap;\n}\n.hand-cards {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 8px;\n  min-height: 180px;\n  padding-bottom: 4px;\n}\n.card {\n  width: 120px;\n  min-height: 178px;\n  max-height: 210px;\n  background:\n    linear-gradient(\n      180deg,\n      rgba(212, 184, 122, 0.05) 0%,\n      transparent 35%),\n    linear-gradient(\n      180deg,\n      #252019 0%,\n      #161310 60%,\n      #0f0d0b 100%);\n  border: 2px solid var(--border);\n  border-radius: 6px;\n  color: var(--text);\n  padding: 5px 5px 9px;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3px;\n  transition:\n    transform 0.18s ease,\n    border-color 0.18s ease,\n    box-shadow 0.18s ease,\n    filter 0.18s ease;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.45);\n  position: relative;\n  overflow: visible;\n  box-sizing: border-box;\n}\n.card:not(.card-disabled):hover {\n  transform: translateY(-8px);\n  border-color: var(--accent);\n  filter: brightness(1.08);\n  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.6), 0 0 16px rgba(201, 168, 108, 0.12);\n}\n.card:active {\n  transform: translateY(-3px) scale(0.98);\n}\n.card-disabled {\n  opacity: 0.55;\n  filter: grayscale(0.7) brightness(0.85);\n  cursor: not-allowed;\n  border-color: #3d352a;\n}\n.card-disabled:hover {\n  transform: none;\n  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.45);\n}\n.card-played {\n  animation: cardPlay 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;\n  pointer-events: none;\n}\n@keyframes cardPlay {\n  0% {\n    transform: translateY(0) scale(1) rotate(0);\n    opacity: 1;\n    filter: brightness(1);\n  }\n  40% {\n    transform: translateY(-26px) scale(1.04) rotate(-3deg);\n    opacity: 1;\n    filter: brightness(1.3);\n  }\n  100% {\n    transform: translateY(-100px) scale(0.68) rotate(-8deg);\n    opacity: 0;\n    filter: brightness(1.5);\n  }\n}\n.card-cost {\n  align-self: flex-start;\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background:\n    radial-gradient(\n      circle at 35% 30%,\n      #4a7ba0 0%,\n      #1e3a52 70%,\n      #142838 100%);\n  border: 2px solid #6ea8d4;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.78rem;\n  font-weight: 800;\n  color: #e8f4ff;\n  flex-shrink: 0;\n  margin-bottom: 2px;\n}\n.card-art {\n  width: 100%;\n  height: 56px;\n  border: 1px solid #5a4a32;\n  border-radius: 4px;\n  background:\n    radial-gradient(\n      ellipse at 50% 30%,\n      rgba(201, 168, 108, 0.12) 0%,\n      transparent 55%),\n    linear-gradient(\n      180deg,\n      #2a241c 0%,\n      #1a1610 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  margin-bottom: 3px;\n}\n.card-art-icon {\n  font-size: 1.6rem;\n  color: var(--accent);\n  opacity: 0.85;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);\n}\n.card-name {\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 0.78rem;\n  font-weight: 800;\n  color: #f0e6d2;\n  text-align: center;\n  line-height: 1.15;\n  padding: 2px 3px;\n  width: 100%;\n  border-top: 1px solid rgba(122, 100, 66, 0.5);\n  border-bottom: 1px solid rgba(122, 100, 66, 0.5);\n  letter-spacing: 0.02em;\n  flex-shrink: 0;\n  margin-bottom: 2px;\n  overflow: hidden;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n}\n.card-desc {\n  font-size: 0.58rem;\n  line-height: 1.25;\n  color: #b8a994;\n  text-align: center;\n  padding: 0 2px;\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  -webkit-box-orient: vertical;\n}\n.card-attack {\n  border-color: var(--danger);\n}\n.card-skill {\n  border-color: var(--skill);\n}\n.card-power {\n  border-color: var(--power);\n}\n.card-attack .card-cost {\n  background:\n    radial-gradient(\n      circle at 35% 30%,\n      #a83228 0%,\n      #5b1a18 70%,\n      #2d0d0c 100%);\n  border-color: #c46a6a;\n}\n.card-skill .card-cost {\n  background:\n    radial-gradient(\n      circle at 35% 30%,\n      #2980b9 0%,\n      #1a4a7a 70%,\n      #0d253d 100%);\n  border-color: #6fa8dc;\n}\n.card-power .card-cost {\n  background:\n    radial-gradient(\n      circle at 35% 30%,\n      #8e44ad 0%,\n      #4f2a6b 70%,\n      #271536 100%);\n  border-color: #b388cc;\n}\n.hand-hint {\n  margin: 9px 0 0;\n  text-align: center;\n  font-size: 0.66rem;\n  letter-spacing: 0.1em;\n  color: #5c5346;\n}\n.hand-actions {\n  display: flex;\n  justify-content: center;\n  gap: 9px;\n  margin-top: 9px;\n  flex-wrap: wrap;\n}\n.action-btn {\n  padding: 0.5rem 1.2rem;\n  border-radius: 7px;\n  border: 1px solid currentColor;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  font-weight: 700;\n  font-size: 0.78rem;\n  transition: filter 0.2s;\n  white-space: nowrap;\n}\n.action-btn:hover:not(:disabled) {\n  filter: brightness(1.25);\n}\n.action-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.combat-log {\n  border: 1px solid var(--border);\n  background: rgba(8, 7, 6, 0.6);\n  border-radius: 7px;\n  padding: 9px 11px;\n  max-height: 130px;\n  overflow-y: auto;\n  flex-shrink: 0;\n}\n.log-title {\n  margin: 0 0 6px;\n  font-size: 0.66rem;\n  letter-spacing: 0.15em;\n  text-transform: uppercase;\n  color: #8a7a66;\n  text-align: center;\n}\n.log-entries {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.log-entry {\n  font-size: 0.66rem;\n  line-height: 1.3;\n  padding: 2px 5px;\n  border-radius: 4px;\n  text-align: left;\n  white-space: pre-wrap;\n}\n.log-entry.log-player {\n  color: #a5d6a7;\n}\n.log-entry.log-enemy {\n  color: #f5b7b1;\n}\n.log-entry.log-system {\n  color: #b8a994;\n  font-style: italic;\n}\n.float-container {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  overflow: visible;\n}\n.player-floats {\n}\n.enemy-floats {\n}\n.floating-damage {\n  position: absolute;\n  font-weight: 900;\n  font-size: 1.1rem;\n  letter-spacing: 0.5px;\n  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);\n  pointer-events: none;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.floating-damage span {\n  display: inline-block;\n}\n.floating-damage.floating-crit span {\n  color: #ffd700;\n  text-shadow: 0 2px 6px rgba(255, 215, 0, 0.6);\n  filter: drop-shadow(0 0 3px rgba(255, 215, 0, 0.8));\n}\n.floating-damage.floating-block span {\n  color: #8ec5d8;\n  text-shadow: 0 2px 6px rgba(142, 197, 216, 0.6);\n}\n.floating-damage:not(.floating-block):not(.floating-crit) span {\n  color: #ff4444;\n}\n@keyframes floatDamage {\n  0% {\n    transform: translateY(0) scale(1);\n    opacity: 1;\n  }\n  60% {\n    transform: translateY(-30px) scale(1.2);\n    opacity: 1;\n  }\n  100% {\n    transform: translateY(-50px) scale(0.9);\n    opacity: 0;\n  }\n}\n.entity-panel {\n  position: relative;\n}\n@media (max-width: 1100px) {\n  .card {\n    width: 112px;\n    min-height: 168px;\n  }\n  .card-name {\n    font-size: 0.74rem;\n  }\n  .card-desc {\n    font-size: 0.56rem;\n  }\n}\n@media (max-width: 900px) {\n  .combat-area {\n    grid-template-columns: 1fr;\n    min-height: auto;\n  }\n  .card {\n    width: 105px;\n    min-height: 160px;\n  }\n  .hand-cards {\n    gap: 6px;\n    min-height: 170px;\n  }\n  .game-topbar {\n    font-size: 0.68rem;\n    gap: 6px;\n  }\n}\n@media (max-width: 640px) {\n  .card {\n    width: 98px;\n    min-height: 150px;\n    padding: 4px 4px 8px;\n  }\n  .card-cost {\n    width: 22px;\n    height: 22px;\n    font-size: 0.72rem;\n  }\n  .card-art {\n    height: 50px;\n  }\n  .card-name {\n    font-size: 0.7rem;\n  }\n  .card-desc {\n    font-size: 0.54rem;\n  }\n  .hand-cards {\n    gap: 5px;\n    min-height: 160px;\n  }\n  .combat-log {\n    max-height: 110px;\n  }\n  .entity-panel {\n    padding: 10px;\n  }\n}\n/*# sourceMappingURL=game-page.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GamePageComponent, { className: "GamePageComponent", filePath: "src/app/game-page/game-page.component.ts", lineNumber: 85 });
})();
export {
  GamePageComponent
};
//# debugId=10aa2541-d108-5cee-9d91-13d696284931
//# sourceMappingURL=game-page.component-GRM6I4QU.js.map
