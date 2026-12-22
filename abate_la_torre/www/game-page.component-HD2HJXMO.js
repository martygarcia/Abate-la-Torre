import {
  Component,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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
} from "./chunk-4RYWMQRC.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-GOMI4DH3.js";

// src/app/game-page/game-page.component.ts
var _forTrack0 = ($index, $item) => $item.name;
var _forTrack1 = ($index, $item) => $item.uid;
function GamePageComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F6E1} ", ctx_r0.player.block);
  }
}
function GamePageComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 18);
    \u0275\u0275text(1, "\u{1F6E1} 0");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 21)(1, "span", 28);
    \u0275\u0275text(2, "Cargando enemigos...");
    \u0275\u0275domElementEnd()();
  }
}
function GamePageComponent_Conditional_29_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const enemy_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F6E1} ", enemy_r2.block);
  }
}
function GamePageComponent_Conditional_29_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 18);
    \u0275\u0275text(1, "\u{1F6E1} 0");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_29_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 29)(1, "p", 7);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 30)(4, "span", 31);
    \u0275\u0275text(5, "\u2620");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "div", 10)(7, "div", 11)(8, "span", 12);
    \u0275\u0275text(9, "Vida");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "span", 13);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(12, "div", 14);
    \u0275\u0275domElement(13, "div", 32);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(14, "div", 16);
    \u0275\u0275conditionalCreate(15, GamePageComponent_Conditional_29_For_2_Conditional_15_Template, 2, 1, "span", 17)(16, GamePageComponent_Conditional_29_For_2_Conditional_16_Template, 2, 0, "span", 18);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const enemy_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(enemy_r2.name);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate2("", enemy_r2.hp, " / ", enemy_r2.maxHp);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.hpPercent(enemy_r2), "%");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(enemy_r2.block > 0 ? 15 : 16);
  }
}
function GamePageComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 22);
    \u0275\u0275repeaterCreate(1, GamePageComponent_Conditional_29_For_2_Template, 17, 6, "div", 29, _forTrack0);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.enemies());
  }
}
function GamePageComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 27);
    \u0275\u0275text(1, "Cargando cartas...");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 27);
    \u0275\u0275text(1, "Error al cargar las cartas");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_38_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 38);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_38_For_2_Template_button_click_0_listener() {
      const card_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.playCard(card_r5));
    });
    \u0275\u0275domElementStart(1, "span", 39);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 40)(4, "span", 41);
    \u0275\u0275text(5, "\u2726");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "span", 42);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(8, "span", 43);
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const card_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("card-attack", card_r5.type === "attack")("card-skill", card_r5.type === "skill")("card-power", card_r5.type === "power")("card-played", ctx_r0.playedCardId === card_r5.uid);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r5.cost);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(card_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r5.desc);
  }
}
function GamePageComponent_Conditional_38_ForEmpty_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 27);
    \u0275\u0275text(1, "No tienes cartas en la mano");
    \u0275\u0275domElementEnd();
  }
}
function GamePageComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 33);
    \u0275\u0275repeaterCreate(1, GamePageComponent_Conditional_38_For_2_Template, 10, 11, "button", 34, _forTrack1, false, GamePageComponent_Conditional_38_ForEmpty_3_Template, 2, 0, "p", 27);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "div", 35)(5, "button", 36);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_38_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.drawOne());
    });
    \u0275\u0275text(6, " Robar carta ");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "button", 37);
    \u0275\u0275domListener("click", function GamePageComponent_Conditional_38_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.endTurn());
    });
    \u0275\u0275text(8, " Terminar turno ");
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.hand());
    \u0275\u0275advance(4);
    \u0275\u0275domProperty("disabled", !ctx_r0.canDraw());
  }
}
var _GamePageComponent = class _GamePageComponent {
  constructor() {
    this.nickname = "";
    this.floor = 1;
    this.energy = 3;
    this.player = {
      name: "Viajero",
      hp: 65,
      maxHp: 80,
      block: 6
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
    this.nextUid = 0;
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
  }
  toInstance(card) {
    return __spreadProps(__spreadValues({}, card), { uid: `${card.id}-${this.nextUid++}` });
  }
  // ids de las cartas del mazo inicial (un id repetido = varias copias)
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
      this.drawCards(this.HAND_SIZE);
      console.log("esto es tu mano ");
      console.log(this.hand);
      console.log("esto es tu deck ");
      console.log(this.deck);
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
  // true si se puede robar: mano no llena y queda algo en mazo o descarte
  canDraw() {
    return this.hand().length < this.HAND_SIZE && this.drawPile().length + this.discardPile().length > 0;
  }
  // total de cartas de tu mazo (mazo + mano + descarte)
  deckSize() {
    return this.drawPile().length + this.hand().length + this.discardPile().length;
  }
  drawOne() {
    if (!this.canDraw())
      return;
    this.drawCards(1);
  }
  playCard(card) {
    this.playedCardId = card.uid;
    setTimeout(() => {
      this.hand.update((h) => h.filter((c) => c.uid !== card.uid));
      if (!card.exhaust) {
        this.discardPile.update((d) => [...d, card]);
      }
      this.playedCardId = null;
      if (card.draw > 0)
        this.drawCards(card.draw);
    }, 350);
  }
  endTurn() {
    this.discardPile.update((d) => [...d, ...this.hand()]);
    this.hand.set([]);
    this.drawCards(this.HAND_SIZE);
  }
  addCardToDeck(card) {
    if (this.deckSize() >= this.MAX_DECK_SIZE)
      return false;
    this.discardPile.update((d) => [...d, this.toInstance(card)]);
    return true;
  }
  //se calcula el % real de vida 
  hpPercent(entity) {
    return Math.max(0, Math.min(100, entity.hp / entity.maxHp * 100));
  }
};
_GamePageComponent.\u0275fac = function GamePageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _GamePageComponent)();
};
_GamePageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GamePageComponent, selectors: [["app-game-page"]], decls: 41, vars: 16, consts: [[1, "game-screen"], [1, "game-topbar"], [1, "floor-label"], [1, "deck-label"], [1, "energy-label"], ["aria-label", "\xC1rea de combate", 1, "combat-area"], [1, "entity-panel", "player-panel"], [1, "entity-name"], ["aria-hidden", "true", 1, "avatar", "player-avatar"], ["src", "assets/icon/Luna-guerrera.png", "alt", "Avatar del jugador", 1, "avatar-icon"], [1, "stats"], [1, "stat-row"], [1, "stat-label"], [1, "stat-value"], [1, "bar", "hp-bar"], [1, "bar-fill", "hp-fill"], [1, "stat-row", "block-row"], [1, "block-badge"], [1, "block-badge", "empty"], [1, "entity-panel", "enemies-panel"], [1, "panel-title"], [1, "loading-enemies"], [1, "enemies-list"], ["aria-label", "Cartas en mano", 1, "hand-zone"], [1, "hand-header"], [1, "hand-label"], [1, "pile-info"], [1, "hand-hint"], [1, "loading-text"], [1, "enemy-card"], ["aria-hidden", "true", 1, "avatar", "enemy-avatar"], [1, "avatar-icon"], [1, "bar-fill", "hp-fill", "enemy-fill"], [1, "hand-cards"], ["type", "button", 1, "card", 3, "card-attack", "card-skill", "card-power", "card-played"], [1, "hand-actions"], ["type", "button", 1, "action-btn", "draw-btn", 3, "click", "disabled"], ["type", "button", 1, "action-btn", "end-turn-btn", 3, "click"], ["type", "button", 1, "card", 3, "click"], [1, "card-cost"], ["aria-hidden", "true", 1, "card-art"], [1, "card-art-icon"], [1, "card-name"], [1, "card-desc"]], template: function GamePageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 0)(1, "header", 1)(2, "span", 2);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 3);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "span", 4);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(8, "section", 5)(9, "div", 6)(10, "p", 7);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(12, "div", 8);
    \u0275\u0275domElement(13, "img", 9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(14, "div", 10)(15, "div", 11)(16, "span", 12);
    \u0275\u0275text(17, "Vida");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(18, "span", 13);
    \u0275\u0275text(19);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(20, "div", 14);
    \u0275\u0275domElement(21, "div", 15);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(22, "div", 16);
    \u0275\u0275conditionalCreate(23, GamePageComponent_Conditional_23_Template, 2, 1, "span", 17)(24, GamePageComponent_Conditional_24_Template, 2, 0, "span", 18);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(25, "div", 19)(26, "p", 20);
    \u0275\u0275text(27, "Enemigos");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(28, GamePageComponent_Conditional_28_Template, 3, 0, "div", 21)(29, GamePageComponent_Conditional_29_Template, 3, 0, "div", 22);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(30, "section", 23)(31, "div", 24)(32, "p", 25);
    \u0275\u0275text(33);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(34, "p", 26);
    \u0275\u0275text(35);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(36, GamePageComponent_Conditional_36_Template, 2, 0, "p", 27)(37, GamePageComponent_Conditional_37_Template, 2, 0, "p", 27)(38, GamePageComponent_Conditional_38_Template, 9, 2);
    \u0275\u0275domElementStart(39, "p", 27);
    \u0275\u0275text(40, "Haz clic en una carta para jugarla (demo)");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Piso ", ctx.floor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Mazo total: ", ctx.deckSize(), " / ", ctx.MAX_DECK_SIZE);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Energ\xEDa: ", ctx.energy, " / 3");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.player.name);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate2("", ctx.player.hp, " / ", ctx.player.maxHp);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx.hpPercent(ctx.player), "%");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx.player.block > 0 ? 23 : 24);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx.loadingEnemies() ? 28 : 29);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("Tu mano (", ctx.hand().length, " / ", ctx.HAND_SIZE, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" Mazo: ", ctx.drawPile().length, " \xB7 Descarte: ", ctx.discardPile().length, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.loadingCards() ? 36 : ctx.loadCardsError() ? 37 : 38);
  }
}, styles: ['\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  color: #e8e0d4;\n}\n.game-screen[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background:\n    radial-gradient(\n      ellipse 70% 50% at 30% 20%,\n      rgba(120, 30, 20, 0.2) 0%,\n      transparent 55%),\n    radial-gradient(\n      ellipse 60% 40% at 70% 30%,\n      rgba(60, 15, 8, 0.25) 0%,\n      transparent 50%),\n    linear-gradient(\n      180deg,\n      rgba(11, 9, 8, 0.6) 0%,\n      rgba(18, 16, 14, 0.45) 20%,\n      rgba(10, 8, 7, 0.7) 70%),\n    url(/assets/icon/fondo-batalla.jpeg) center/cover no-repeat;\n  padding: 16px 16px 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.game-topbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 8px 12px;\n  border: 1px solid #4a4032;\n  background: rgba(0, 0, 0, 0.35);\n  font-size: 0.8rem;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: #b89b6a;\n}\n.combat-area[_ngcontent-%COMP%] {\n  flex: 1;\n  display: grid;\n  grid-template-columns: 1fr 1.6fr;\n  gap: 20px;\n  align-items: stretch;\n  min-height: 280px;\n}\n@media (max-width: 768px) {\n  .combat-area[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.entity-panel[_ngcontent-%COMP%] {\n  border: 1px solid #4a4032;\n  background: rgba(20, 18, 16, 0.7);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.player-panel[_ngcontent-%COMP%] {\n  justify-content: center;\n  max-width: 280px;\n}\n.panel-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 0.85rem;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n  color: #c9a86c;\n}\n.entity-name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 1.1rem;\n  color: #e8dcc8;\n  text-align: center;\n}\n.avatar[_ngcontent-%COMP%] {\n  width: 96px;\n  height: 96px;\n  margin: 0 auto;\n  border: 2px solid #6b5a42;\n  background:\n    radial-gradient(\n      circle at 40% 30%,\n      #2a2218 0%,\n      #0f0d0b 70%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.avatar-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  opacity: 0.9;\n}\n.player-avatar[_ngcontent-%COMP%] {\n  border-color: #c9a86c;\n  box-shadow: 0 0 24px rgba(201, 168, 108, 0.15);\n}\n.enemy-avatar[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n}\n.enemy-avatar[_ngcontent-%COMP%]   .avatar-icon[_ngcontent-%COMP%] {\n  font-size: 2rem;\n}\n.stats[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.stat-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.75rem;\n  color: #a89a86;\n}\n.stat-value[_ngcontent-%COMP%] {\n  color: #e8e0d4;\n  font-variant-numeric: tabular-nums;\n}\n.bar[_ngcontent-%COMP%] {\n  height: 10px;\n  background: #1a1612;\n  border: 1px solid #3d352a;\n  overflow: hidden;\n}\n.bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  transition: width 0.25s ease;\n}\n.hp-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #8b2020 0%,\n      #c43a2a 100%);\n}\n.enemy-fill[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #7a1f1f 0%,\n      #a83228 100%);\n}\n.block-row[_ngcontent-%COMP%] {\n  justify-content: flex-start;\n  margin-top: 4px;\n}\n.block-badge[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #8ec5d8;\n  background: rgba(60, 90, 110, 0.25);\n  border: 1px solid rgba(100, 140, 160, 0.4);\n  padding: 2px 8px;\n}\n.block-badge.empty[_ngcontent-%COMP%] {\n  color: #6b6358;\n  background: transparent;\n  border-color: #3d352a;\n}\n.enemies-panel[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.enemies-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n  justify-content: center;\n  align-items: flex-start;\n}\n.enemy-card[_ngcontent-%COMP%] {\n  flex: 1 1 180px;\n  max-width: 220px;\n  border: 1px solid #4a4032;\n  background: rgba(10, 9, 8, 0.6);\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.hand-zone[_ngcontent-%COMP%] {\n  border-top: 1px solid #4a4032;\n  padding-top: 16px;\n}\n.hand-label[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n  font-size: 0.7rem;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n  color: #6b5f50;\n  text-align: center;\n}\n.hand-cards[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 12px;\n}\n.card[_ngcontent-%COMP%] {\n  width: 132px;\n  min-height: 190px;\n  background:\n    linear-gradient(\n      180deg,\n      rgba(212, 184, 122, 0.06) 0%,\n      transparent 35%),\n    linear-gradient(\n      180deg,\n      #252019 0%,\n      #161310 55%,\n      #0f0d0b 100%);\n  border: 2px solid #7a6442;\n  border-radius: 4px;\n  color: #e8e0d4;\n  padding: 6px 6px 10px;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  transition:\n    transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1),\n    box-shadow 0.22s ease,\n    border-color 0.22s ease,\n    filter 0.22s ease;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  box-shadow: inset 0 1px 0 rgba(212, 184, 122, 0.15), 0 4px 12px rgba(0, 0, 0, 0.45);\n  will-change: transform;\n  animation: _ngcontent-%COMP%_cardEnter 0.35s ease both;\n}\n.card[_ngcontent-%COMP%]:nth-child(1) {\n  animation-delay: 0s;\n}\n.card[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.05s;\n}\n.card[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.1s;\n}\n.card[_ngcontent-%COMP%]:nth-child(4) {\n  animation-delay: 0.15s;\n}\n.card[_ngcontent-%COMP%]:nth-child(5) {\n  animation-delay: 0.2s;\n}\n@keyframes _ngcontent-%COMP%_cardEnter {\n  from {\n    opacity: 0;\n    transform: translateY(18px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-14px) rotate(-1.5deg) scale(1.03);\n  border-color: #d4b87a;\n  filter: brightness(1.08);\n  box-shadow:\n    inset 0 1px 0 rgba(212, 184, 122, 0.25),\n    0 14px 32px rgba(0, 0, 0, 0.6),\n    0 0 28px rgba(201, 168, 108, 0.28);\n}\n.card[_ngcontent-%COMP%]:active {\n  transform: translateY(-6px) scale(0.98);\n}\n.card-played[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_cardPlay 0.45s cubic-bezier(0.4, 0, 0.2, 1) forwards;\n  pointer-events: none;\n}\n@keyframes _ngcontent-%COMP%_cardPlay {\n  0% {\n    transform: translateY(0) scale(1) rotate(0deg);\n    opacity: 1;\n    filter: brightness(1);\n  }\n  40% {\n    transform: translateY(-30px) scale(1.08) rotate(-3deg);\n    opacity: 1;\n    filter: brightness(1.3);\n  }\n  100% {\n    transform: translateY(-90px) scale(0.75) rotate(-8deg);\n    opacity: 0;\n    filter: brightness(1.5);\n  }\n}\n.card-cost[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  background:\n    radial-gradient(\n      circle at 35% 30%,\n      #4a7ba0 0%,\n      #1e3a52 70%,\n      #142838 100%);\n  border: 2px solid #6ea8d4;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  font-weight: 700;\n  color: #e8f4ff;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15);\n  flex-shrink: 0;\n}\n.card-art[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 72px;\n  border: 1px solid #5a4a32;\n  background:\n    radial-gradient(\n      ellipse at 50% 30%,\n      rgba(201, 168, 108, 0.15) 0%,\n      transparent 60%),\n    linear-gradient(\n      180deg,\n      #2a241c 0%,\n      #1a1610 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.card-art-icon[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  color: #c9a86c;\n  opacity: 0.85;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);\n}\n.card-name[_ngcontent-%COMP%] {\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #f0e6d2;\n  text-align: center;\n  line-height: 1.2;\n  padding: 3px 4px;\n  width: 100%;\n  border-top: 1px solid rgba(122, 100, 66, 0.6);\n  border-bottom: 1px solid rgba(122, 100, 66, 0.6);\n  letter-spacing: 0.02em;\n  flex-shrink: 0;\n}\n.card-desc[_ngcontent-%COMP%] {\n  font-size: 0.64rem;\n  line-height: 1.35;\n  color: #b8a994;\n  text-align: center;\n  padding: 2px 2px 0;\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.hand-hint[_ngcontent-%COMP%] {\n  margin: 12px 0 0;\n  text-align: center;\n  font-size: 0.68rem;\n  letter-spacing: 0.1em;\n  color: #5c5346;\n}\n.card-attack[_ngcontent-%COMP%] {\n  border-color: #c0392b;\n}\n.card-skill[_ngcontent-%COMP%] {\n  border-color: #2980b9;\n}\n.card-power[_ngcontent-%COMP%] {\n  border-color: #8e44ad;\n}\n.hand-cards[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n  justify-content: center;\n}\n.hand-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.pile-info[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.85rem;\n  opacity: 0.8;\n}\n.hand-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 0.75rem;\n  margin-top: 0.75rem;\n}\n.action-btn[_ngcontent-%COMP%] {\n  padding: 0.5rem 1.25rem;\n  border-radius: 8px;\n  border: 1px solid currentColor;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  font-weight: 600;\n}\n.action-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(1.2);\n}\n.action-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=game-page.component.css.map */'] });
var GamePageComponent = _GamePageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GamePageComponent, [{
    type: Component,
    args: [{ selector: "app-game-page", standalone: true, imports: [], template: `<div class="game-screen">\r
  <header class="game-topbar">\r
    <span class="floor-label">Piso {{ floor }}</span>\r
    <span class="deck-label">Mazo total: {{ deckSize() }} / {{ MAX_DECK_SIZE }}</span>\r
    <span class="energy-label">Energ\xEDa: {{ energy }} / 3</span>\r
  </header>\r
\r
  <section class="combat-area" aria-label="\xC1rea de combate">\r
    <!-- Jugador (izquierda) -->\r
    <div class="entity-panel player-panel">\r
      <p class="entity-name">{{ player.name }}</p>\r
      <div class="avatar player-avatar" aria-hidden="true">\r
        <img class="avatar-icon" src="assets/icon/Luna-guerrera.png" alt="Avatar del jugador">\r
      </div>\r
      <div class="stats">\r
        <div class="stat-row">\r
          <span class="stat-label">Vida</span>\r
          <span class="stat-value">{{ player.hp }} / {{ player.maxHp }}</span>\r
        </div>\r
        <div class="bar hp-bar">\r
          <div class="bar-fill hp-fill" [style.width.%]="hpPercent(player)"></div>\r
        </div>\r
        <div class="stat-row block-row">\r
          @if (player.block > 0) {\r
          <span class="block-badge">\u{1F6E1} {{ player.block }}</span>\r
          } @else {\r
          <span class="block-badge empty">\u{1F6E1} 0</span>\r
          }\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- Enemigos (derecha) -->\r
    <div class="entity-panel enemies-panel">\r
      <p class="panel-title">Enemigos</p>\r
      @if (loadingEnemies()) {\r
      <div class="loading-enemies">\r
        <span class="loading-text">Cargando enemigos...</span>\r
      </div>\r
      } @else {\r
      <div class="enemies-list">\r
        @for (enemy of enemies(); track enemy.name) {\r
        <div class="enemy-card">\r
          <p class="entity-name">{{ enemy.name }}</p>\r
          <div class="avatar enemy-avatar" aria-hidden="true">\r
            <span class="avatar-icon">\u2620</span>\r
          </div>\r
          <div class="stats">\r
            <div class="stat-row">\r
              <span class="stat-label">Vida</span>\r
              <span class="stat-value">{{ enemy.hp }} / {{ enemy.maxHp }}</span>\r
            </div>\r
            <div class="bar hp-bar">\r
              <div class="bar-fill hp-fill enemy-fill" [style.width.%]="hpPercent(enemy)"></div>\r
            </div>\r
            <div class="stat-row block-row">\r
              @if (enemy.block > 0) {\r
              <span class="block-badge">\u{1F6E1} {{ enemy.block }}</span>\r
              } @else {\r
              <span class="block-badge empty">\u{1F6E1} 0</span>\r
              }\r
            </div>\r
          </div>\r
        </div>\r
        }\r
      </div>\r
      }\r
    </div>\r
  </section>\r
\r
  <!-- Mano de cartas (abajo) -->\r
  <section class="hand-zone" aria-label="Cartas en mano">\r
    <div class="hand-header">\r
      <p class="hand-label">Tu mano ({{ hand().length }} / {{ HAND_SIZE }})</p>\r
      <p class="pile-info">\r
        Mazo: {{ drawPile().length }} \xB7 Descarte: {{ discardPile().length }}\r
      </p>\r
    </div>\r
\r
    @if (loadingCards()) {\r
    <p class="hand-hint">Cargando cartas...</p>\r
    } @else if (loadCardsError()) {\r
    <p class="hand-hint">Error al cargar las cartas</p>\r
    } @else {\r
    <div class="hand-cards">\r
      @for (card of hand(); track card.uid) {\r
      <button type="button" class="card" [class.card-attack]="card.type === 'attack'"\r
        [class.card-skill]="card.type === 'skill'" [class.card-power]="card.type === 'power'"\r
        [class.card-played]="playedCardId === card.uid" (click)="playCard(card)">\r
        <span class="card-cost">{{ card.cost }}</span>\r
        <div class="card-art" aria-hidden="true">\r
          <span class="card-art-icon">\u2726</span>\r
        </div>\r
        <span class="card-name">{{ card.name }}</span>\r
        <span class="card-desc">{{ card.desc }}</span>\r
      </button>\r
      } @empty {\r
      <p class="hand-hint">No tienes cartas en la mano</p>\r
      }\r
    </div>\r
\r
    <div class="hand-actions">\r
      <button type="button" class="action-btn draw-btn" [disabled]="!canDraw()" (click)="drawOne()">\r
        Robar carta\r
      </button>\r
      <button type="button" class="action-btn end-turn-btn" (click)="endTurn()">\r
        Terminar turno\r
      </button>\r
    </div>\r
    }\r
\r
    <p class="hand-hint">Haz clic en una carta para jugarla (demo)</p>\r
  </section>\r
</div>`, styles: ['/* src/app/game-page/game-page.component.scss */\n:host {\n  display: block;\n  min-height: 100vh;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  color: #e8e0d4;\n}\n.game-screen {\n  min-height: 100vh;\n  background:\n    radial-gradient(\n      ellipse 70% 50% at 30% 20%,\n      rgba(120, 30, 20, 0.2) 0%,\n      transparent 55%),\n    radial-gradient(\n      ellipse 60% 40% at 70% 30%,\n      rgba(60, 15, 8, 0.25) 0%,\n      transparent 50%),\n    linear-gradient(\n      180deg,\n      rgba(11, 9, 8, 0.6) 0%,\n      rgba(18, 16, 14, 0.45) 20%,\n      rgba(10, 8, 7, 0.7) 70%),\n    url(/assets/icon/fondo-batalla.jpeg) center/cover no-repeat;\n  padding: 16px 16px 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.game-topbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 8px 12px;\n  border: 1px solid #4a4032;\n  background: rgba(0, 0, 0, 0.35);\n  font-size: 0.8rem;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: #b89b6a;\n}\n.combat-area {\n  flex: 1;\n  display: grid;\n  grid-template-columns: 1fr 1.6fr;\n  gap: 20px;\n  align-items: stretch;\n  min-height: 280px;\n}\n@media (max-width: 768px) {\n  .combat-area {\n    grid-template-columns: 1fr;\n  }\n}\n.entity-panel {\n  border: 1px solid #4a4032;\n  background: rgba(20, 18, 16, 0.7);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.player-panel {\n  justify-content: center;\n  max-width: 280px;\n}\n.panel-title {\n  margin: 0;\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 0.85rem;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n  color: #c9a86c;\n}\n.entity-name {\n  margin: 0;\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 1.1rem;\n  color: #e8dcc8;\n  text-align: center;\n}\n.avatar {\n  width: 96px;\n  height: 96px;\n  margin: 0 auto;\n  border: 2px solid #6b5a42;\n  background:\n    radial-gradient(\n      circle at 40% 30%,\n      #2a2218 0%,\n      #0f0d0b 70%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.avatar-icon {\n  font-size: 2.5rem;\n  opacity: 0.9;\n}\n.player-avatar {\n  border-color: #c9a86c;\n  box-shadow: 0 0 24px rgba(201, 168, 108, 0.15);\n}\n.enemy-avatar {\n  width: 72px;\n  height: 72px;\n}\n.enemy-avatar .avatar-icon {\n  font-size: 2rem;\n}\n.stats {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.stat-row {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.75rem;\n  color: #a89a86;\n}\n.stat-value {\n  color: #e8e0d4;\n  font-variant-numeric: tabular-nums;\n}\n.bar {\n  height: 10px;\n  background: #1a1612;\n  border: 1px solid #3d352a;\n  overflow: hidden;\n}\n.bar-fill {\n  height: 100%;\n  transition: width 0.25s ease;\n}\n.hp-fill {\n  background:\n    linear-gradient(\n      90deg,\n      #8b2020 0%,\n      #c43a2a 100%);\n}\n.enemy-fill {\n  background:\n    linear-gradient(\n      90deg,\n      #7a1f1f 0%,\n      #a83228 100%);\n}\n.block-row {\n  justify-content: flex-start;\n  margin-top: 4px;\n}\n.block-badge {\n  font-size: 0.75rem;\n  color: #8ec5d8;\n  background: rgba(60, 90, 110, 0.25);\n  border: 1px solid rgba(100, 140, 160, 0.4);\n  padding: 2px 8px;\n}\n.block-badge.empty {\n  color: #6b6358;\n  background: transparent;\n  border-color: #3d352a;\n}\n.enemies-panel {\n  flex: 1;\n}\n.enemies-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n  justify-content: center;\n  align-items: flex-start;\n}\n.enemy-card {\n  flex: 1 1 180px;\n  max-width: 220px;\n  border: 1px solid #4a4032;\n  background: rgba(10, 9, 8, 0.6);\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.hand-zone {\n  border-top: 1px solid #4a4032;\n  padding-top: 16px;\n}\n.hand-label {\n  margin: 0 0 12px;\n  font-size: 0.7rem;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n  color: #6b5f50;\n  text-align: center;\n}\n.hand-cards {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 12px;\n}\n.card {\n  width: 132px;\n  min-height: 190px;\n  background:\n    linear-gradient(\n      180deg,\n      rgba(212, 184, 122, 0.06) 0%,\n      transparent 35%),\n    linear-gradient(\n      180deg,\n      #252019 0%,\n      #161310 55%,\n      #0f0d0b 100%);\n  border: 2px solid #7a6442;\n  border-radius: 4px;\n  color: #e8e0d4;\n  padding: 6px 6px 10px;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  transition:\n    transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1),\n    box-shadow 0.22s ease,\n    border-color 0.22s ease,\n    filter 0.22s ease;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  box-shadow: inset 0 1px 0 rgba(212, 184, 122, 0.15), 0 4px 12px rgba(0, 0, 0, 0.45);\n  will-change: transform;\n  animation: cardEnter 0.35s ease both;\n}\n.card:nth-child(1) {\n  animation-delay: 0s;\n}\n.card:nth-child(2) {\n  animation-delay: 0.05s;\n}\n.card:nth-child(3) {\n  animation-delay: 0.1s;\n}\n.card:nth-child(4) {\n  animation-delay: 0.15s;\n}\n.card:nth-child(5) {\n  animation-delay: 0.2s;\n}\n@keyframes cardEnter {\n  from {\n    opacity: 0;\n    transform: translateY(18px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.card:hover {\n  transform: translateY(-14px) rotate(-1.5deg) scale(1.03);\n  border-color: #d4b87a;\n  filter: brightness(1.08);\n  box-shadow:\n    inset 0 1px 0 rgba(212, 184, 122, 0.25),\n    0 14px 32px rgba(0, 0, 0, 0.6),\n    0 0 28px rgba(201, 168, 108, 0.28);\n}\n.card:active {\n  transform: translateY(-6px) scale(0.98);\n}\n.card-played {\n  animation: cardPlay 0.45s cubic-bezier(0.4, 0, 0.2, 1) forwards;\n  pointer-events: none;\n}\n@keyframes cardPlay {\n  0% {\n    transform: translateY(0) scale(1) rotate(0deg);\n    opacity: 1;\n    filter: brightness(1);\n  }\n  40% {\n    transform: translateY(-30px) scale(1.08) rotate(-3deg);\n    opacity: 1;\n    filter: brightness(1.3);\n  }\n  100% {\n    transform: translateY(-90px) scale(0.75) rotate(-8deg);\n    opacity: 0;\n    filter: brightness(1.5);\n  }\n}\n.card-cost {\n  align-self: flex-start;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  background:\n    radial-gradient(\n      circle at 35% 30%,\n      #4a7ba0 0%,\n      #1e3a52 70%,\n      #142838 100%);\n  border: 2px solid #6ea8d4;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.9rem;\n  font-weight: 700;\n  color: #e8f4ff;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15);\n  flex-shrink: 0;\n}\n.card-art {\n  width: 100%;\n  height: 72px;\n  border: 1px solid #5a4a32;\n  background:\n    radial-gradient(\n      ellipse at 50% 30%,\n      rgba(201, 168, 108, 0.15) 0%,\n      transparent 60%),\n    linear-gradient(\n      180deg,\n      #2a241c 0%,\n      #1a1610 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.card-art-icon {\n  font-size: 2rem;\n  color: #c9a86c;\n  opacity: 0.85;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);\n}\n.card-name {\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: #f0e6d2;\n  text-align: center;\n  line-height: 1.2;\n  padding: 3px 4px;\n  width: 100%;\n  border-top: 1px solid rgba(122, 100, 66, 0.6);\n  border-bottom: 1px solid rgba(122, 100, 66, 0.6);\n  letter-spacing: 0.02em;\n  flex-shrink: 0;\n}\n.card-desc {\n  font-size: 0.64rem;\n  line-height: 1.35;\n  color: #b8a994;\n  text-align: center;\n  padding: 2px 2px 0;\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.hand-hint {\n  margin: 12px 0 0;\n  text-align: center;\n  font-size: 0.68rem;\n  letter-spacing: 0.1em;\n  color: #5c5346;\n}\n.card-attack {\n  border-color: #c0392b;\n}\n.card-skill {\n  border-color: #2980b9;\n}\n.card-power {\n  border-color: #8e44ad;\n}\n.hand-cards {\n  flex-wrap: wrap;\n  justify-content: center;\n}\n.hand-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.pile-info {\n  margin: 0;\n  font-size: 0.85rem;\n  opacity: 0.8;\n}\n.hand-actions {\n  display: flex;\n  justify-content: center;\n  gap: 0.75rem;\n  margin-top: 0.75rem;\n}\n.action-btn {\n  padding: 0.5rem 1.25rem;\n  border-radius: 8px;\n  border: 1px solid currentColor;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  font-weight: 600;\n}\n.action-btn:hover:not(:disabled) {\n  filter: brightness(1.2);\n}\n.action-btn:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=game-page.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GamePageComponent, { className: "GamePageComponent", filePath: "src/app/game-page/game-page.component.ts", lineNumber: 47 });
})();
export {
  GamePageComponent
};
//# debugId=10d43a04-6e1e-5902-9103-c1191879ee20
//# sourceMappingURL=game-page.component-HD2HJXMO.js.map
