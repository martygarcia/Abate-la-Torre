import {
  Component,
  RouterLink,
  afterNextRender,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-DZIAGXAQ.js";
import "./chunk-GOMI4DH3.js";

// src/app/map-page/map-page.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function MapPageComponent_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "line");
  }
  if (rf & 2) {
    const line_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("is-active", line_r1.from === ctx_r1.currentId);
    \u0275\u0275attribute("x1", line_r1.x1)("y1", line_r1.y1)("x2", line_r1.x2)("y2", line_r1.y2);
  }
}
function MapPageComponent_For_14_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 12);
  }
}
function MapPageComponent_For_14_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 13);
  }
}
function MapPageComponent_For_14_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 14);
  }
}
function MapPageComponent_For_14_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 15);
  }
}
function MapPageComponent_For_14_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 16);
  }
}
function MapPageComponent_For_14_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 13);
  }
}
function MapPageComponent_For_14_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "b");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.stateOf(node_r4.id) === "current" ? "Aqu\xED" : ctx_r1.labels[node_r4.type]);
  }
}
function MapPageComponent_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "a", 11);
    \u0275\u0275listener("keydown.space", function MapPageComponent_For_14_Template_a_keydown_space_1_listener($event) {
      const node_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r1.onEnter(node_r4));
    })("click", function MapPageComponent_For_14_Template_a_click_1_listener() {
      const node_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.moveTo(node_r4.id));
    })("keydown.enter", function MapPageComponent_For_14_Template_a_keydown_enter_1_listener() {
      const node_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onEnter(node_r4));
    });
    \u0275\u0275conditionalCreate(2, MapPageComponent_For_14_Case_2_Template, 1, 0, "img", 12)(3, MapPageComponent_For_14_Case_3_Template, 1, 0, "img", 13)(4, MapPageComponent_For_14_Case_4_Template, 1, 0, "img", 14)(5, MapPageComponent_For_14_Case_5_Template, 1, 0, "img", 15)(6, MapPageComponent_For_14_Case_6_Template, 1, 0, "img", 16)(7, MapPageComponent_For_14_Case_7_Template, 1, 0, "img", 13);
    \u0275\u0275conditionalCreate(8, MapPageComponent_For_14_Conditional_8_Template, 2, 1, "b");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_19_0;
    const node_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("left", node_r4.x, "%")("top", node_r4.y, "%");
    \u0275\u0275attribute("data-type", node_r4.type)("data-state", ctx_r1.stateOf(node_r4.id));
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r1.linkFor(node_r4));
    \u0275\u0275attribute("aria-label", ctx_r1.labels[node_r4.type])("title", ctx_r1.labels[node_r4.type])("role", node_r4.type === "start" ? "button" : null)("tabindex", ctx_r1.stateOf(node_r4.id) === "available" ? 0 : null);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_19_0 = node_r4.type) === "battle" ? 2 : tmp_19_0 === "elite" ? 3 : tmp_19_0 === "rest" ? 4 : tmp_19_0 === "treasure" ? 5 : tmp_19_0 === "start" ? 6 : 7);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.stateOf(node_r4.id) !== "locked" || node_r4.type === "boss" ? 8 : -1);
  }
}
function rollType() {
  const roll = Math.random() * 10;
  if (roll < 4)
    return "battle";
  if (roll < 6)
    return "rest";
  if (roll < 8)
    return "treasure";
  return "elite";
}
var _MapPageComponent = class _MapPageComponent {
  constructor() {
    this.nodes = [
      { id: "start", x: 46, y: 7, type: "start" },
      { id: "a1", x: 20, y: 17, type: rollType() },
      { id: "a2", x: 52, y: 17, type: rollType() },
      { id: "a3", x: 80, y: 17, type: rollType() },
      { id: "b1", x: 10, y: 27, type: rollType() },
      { id: "b2", x: 36, y: 27, type: rollType() },
      { id: "b3", x: 62, y: 27, type: rollType() },
      { id: "b4", x: 87, y: 27, type: rollType() },
      { id: "c1", x: 24, y: 37, type: rollType() },
      { id: "c2", x: 50, y: 37, type: rollType() },
      { id: "c3", x: 76, y: 37, type: rollType() },
      { id: "d1", x: 14, y: 47, type: rollType() },
      { id: "d2", x: 42, y: 47, type: rollType() },
      { id: "d3", x: 68, y: 47, type: rollType() },
      { id: "d4", x: 90, y: 47, type: rollType() },
      { id: "e1", x: 26, y: 57, type: rollType() },
      { id: "e2", x: 55, y: 57, type: rollType() },
      { id: "e3", x: 82, y: 57, type: rollType() },
      { id: "f1", x: 16, y: 67, type: rollType() },
      { id: "f2", x: 46, y: 67, type: rollType() },
      { id: "f3", x: 74, y: 67, type: rollType() },
      { id: "g1", x: 30, y: 77, type: rollType() },
      { id: "g2", x: 58, y: 77, type: rollType() },
      { id: "g3", x: 86, y: 77, type: rollType() },
      { id: "h1", x: 40, y: 87, type: rollType() },
      { id: "h2", x: 68, y: 87, type: rollType() },
      { id: "boss", x: 52, y: 96, type: "boss" }
    ];
    this.edges = [
      { from: "start", to: "a1" },
      { from: "start", to: "a2" },
      { from: "start", to: "a3" },
      { from: "a1", to: "b1" },
      { from: "a1", to: "b2" },
      { from: "a2", to: "b2" },
      { from: "a2", to: "b3" },
      { from: "a3", to: "b3" },
      { from: "a3", to: "b4" },
      { from: "b1", to: "c1" },
      { from: "b2", to: "c1" },
      { from: "b2", to: "c2" },
      { from: "b3", to: "c2" },
      { from: "b3", to: "c3" },
      { from: "b4", to: "c3" },
      { from: "c1", to: "d1" },
      { from: "c1", to: "d2" },
      { from: "c2", to: "d2" },
      { from: "c2", to: "d3" },
      { from: "c3", to: "d3" },
      { from: "c3", to: "d4" },
      { from: "d1", to: "e1" },
      { from: "d2", to: "e1" },
      { from: "d2", to: "e2" },
      { from: "d3", to: "e2" },
      { from: "d3", to: "e3" },
      { from: "d4", to: "e3" },
      { from: "e1", to: "f1" },
      { from: "e1", to: "f2" },
      { from: "e2", to: "f2" },
      { from: "e2", to: "f3" },
      { from: "e3", to: "f3" },
      { from: "f1", to: "g1" },
      { from: "f2", to: "g1" },
      { from: "f2", to: "g2" },
      { from: "f3", to: "g2" },
      { from: "f3", to: "g3" },
      { from: "g1", to: "h1" },
      { from: "g2", to: "h1" },
      { from: "g2", to: "h2" },
      { from: "g3", to: "h2" },
      { from: "h1", to: "boss" },
      { from: "h2", to: "boss" }
    ];
    this.positions = new Map(this.nodes.map((n) => [n.id, n]));
    this.lines = this.edges.flatMap((e) => {
      const from = this.positions.get(e.from);
      const to = this.positions.get(e.to);
      if (!from || !to) {
        return [];
      }
      return [{ id: `${e.from}-${e.to}`, from: e.from, x1: from.x, y1: from.y, x2: to.x, y2: to.y }];
    });
    this.labels = {
      start: "Inicio",
      rest: "Hoguera",
      treasure: "Tesoro",
      battle: "Batalla",
      elite: "\xC9lite",
      boss: "Jefe"
    };
    afterNextRender(() => this.centerRoom());
    const rooms = localStorage.getItem("map.rooms")?.split(",");
    if (rooms?.length === this.nodes.length) {
      this.nodes.forEach((node, i) => {
        if (["battle", "elite", "rest", "treasure"].includes(rooms[i]) && node.type !== "start" && node.type !== "boss")
          node.type = rooms[i];
      });
    }
    localStorage.setItem("map.rooms", this.nodes.map((n) => n.type).join(","));
    const saved = localStorage.getItem(_MapPageComponent.STORE_KEY);
    this.currentId = saved !== null && this.positions.has(saved) ? saved : _MapPageComponent.IDLE;
    for (const edge of this.edges) {
      const from = this.positions.get(edge.from);
      const to = this.positions.get(edge.to);
      if (!from || !to) {
        console.warn(`[map] L\xEDnea inexistente: ${edge.from} -> ${edge.to}`);
      } else if (to.y <= from.y) {
        console.warn(`[map] L\xEDnea hacia atr\xE1s: ${edge.from} -> ${edge.to}`);
      }
    }
  }
  /**
   * Únicos movimientos posibles: los destinos de las líneas que salen de donde
   * estás. De aquí salen solas las tres reglas pedidas:
   *   · sólo hacia delante -> ninguna línea retrocede (comprobado en el constructor)
   *   · sólo conectados    -> hay que ser el origen de la línea
   *   · sin saltos         -> "e1 -> boss" no existe como línea, luego es imposible
   * Antes de empezar (IDLE) no hay posición, así que sólo se ofrece el `start`.
   */
  get available() {
    if (this.currentId === _MapPageComponent.IDLE) {
      return /* @__PURE__ */ new Set(["start"]);
    }
    return new Set(this.edges.filter((e) => e.from === this.currentId).map((e) => e.to));
  }
  /** 'current' = dónde estás · 'available' = siguiente paso · 'locked' = capado */
  stateOf(id) {
    if (this.currentId !== _MapPageComponent.IDLE && id === this.currentId) {
      return "current";
    }
    return this.available.has(id) ? "available" : "locked";
  }
  /**
   * Ruta de la sala, pero sólo si el nodo es un movimiento posible.
   * `null` desactiva el <a>: no navega y no entra en el tabulador.
   * Cuando existan /rest y /treasure, añádelos aquí.
   */
  linkFor(node) {
    if (this.stateOf(node.id) !== "available")
      return null;
    if (node.type === "start")
      return null;
    return node.type === "rest" || node.type === "treasure" ? "/" + node.type : "/game";
  }
  /** Mueve al jugador. Si la sala no está conectada con una línea, no hace nada. */
  moveTo(id) {
    if (!this.available.has(id))
      return;
    const node = this.positions.get(id);
    const route = this.linkFor(node);
    if (route === "/game")
      localStorage.setItem("map.encounter", node.type);
    if (route)
      localStorage.setItem("map.pending", route);
    this.currentId = id;
    localStorage.setItem(_MapPageComponent.STORE_KEY, id);
  }
  /**
   * Enter sólo actúa en las salas sin href. Si lo tienen, el navegador dispara
   * el click por su cuenta: mover aquí borraría el href antes de que el
   * navegador lo siga y se perdería la navegación.
   */
  centerRoom() {
    document.querySelector('.map-screen .map-node[data-state="current"]')?.scrollIntoView({ block: "center" });
  }
  onEnter(node) {
    if (this.linkFor(node) === null) {
      this.moveTo(node.id);
    }
  }
};
_MapPageComponent.STORE_KEY = "map.current";
_MapPageComponent.IDLE = "";
_MapPageComponent.\u0275fac = function MapPageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MapPageComponent)();
};
_MapPageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapPageComponent, selectors: [["app-map-page"]], decls: 15, vars: 1, consts: [[1, "map-screen"], [1, "map-topbar"], [1, "map-title"], [1, "map-subtitle"], ["routerLink", "/home"], [1, "map-scroll"], ["aria-label", "Mapa de la partida", 1, "map-canvas"], ["viewBox", "0 0 100 100", "preserveAspectRatio", "none", "aria-hidden", "true", "focusable", "false", 1, "map-paths"], [3, "is-active"], [1, "map-node", 3, "left", "top"], [1, "map-node"], [3, "keydown.space", "click", "keydown.enter", "routerLink"], ["src", "assets/icon/batalla-normal-mapa.jpeg", "alt", "", 1, "node-art"], ["src", "assets/icon/batalla-elite-mapa.jpeg", "alt", "", 1, "node-art"], ["src", "assets/icon/hoguera-mapa.jpeg", "alt", "", 1, "node-art"], ["src", "assets/icon/cofre-mapa.jpeg", "alt", "", 1, "node-art"], ["src", "assets/icon/LunaAngelical.jpeg", "alt", "", 1, "node-art"]], template: function MapPageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "span", 2);
    \u0275\u0275text(3, "Mapa de la Torre");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 3);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 4);
    \u0275\u0275text(7, "Men\xFA");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "main", 5)(9, "div", 6);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(10, "svg", 7);
    \u0275\u0275repeaterCreate(11, MapPageComponent_For_12_Template, 1, 6, "line", 8, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(13, MapPageComponent_For_14_Template, 9, 13, "div", 9, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx.currentId === "boss" ? "\xA1Has conquistado la torre!" : ctx.currentId ? "Elige una sala dorada" : "Pulsa Inicio para entrar");
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx.lines);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx.nodes);
  }
}, dependencies: [RouterLink], styles: ["\n.map-screen[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100dvh;\n  color: var(--%NS%ivory);\n  background: linear-gradient(rgba(7, 18, 37, 0.7882352941), rgba(12, 16, 32, 0.9294117647)), url(/assets/icon/fondo-inicio.jpeg) center/cover;\n}\n.map-topbar[_ngcontent-%COMP%] {\n  position: relative;\n  text-align: center;\n  padding: 16px 0;\n  background: rgba(10, 16, 33, 0.9098039216);\n  border-bottom: 1px solid #816441;\n}\n.map-title[_ngcontent-%COMP%] {\n  display: block;\n  color: var(--%NS%gold);\n  font: bold clamp(18px, 4vw, 27px) Georgia;\n  margin-bottom: 5px;\n}\n.map-subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.map-topbar[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 2%;\n  top: 16px;\n  color: var(--%NS%ice);\n  padding: 10px;\n}\n.map-scroll[_ngcontent-%COMP%] {\n  overflow: auto;\n  flex: 1;\n  padding: 12px 10px 60px;\n  scrollbar-color: #ad8d58 #10182a;\n}\n.map-canvas[_ngcontent-%COMP%] {\n  position: relative;\n  margin: auto;\n  width: min(100%, 690px);\n  height: clamp(1040px, 145vw, 1340px);\n}\n.map-paths[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n}\nline[_ngcontent-%COMP%] {\n  stroke: #baa98b;\n  stroke-width: 2;\n  vector-effect: non-scaling-stroke;\n  opacity: 0.5;\n}\nline.is-active[_ngcontent-%COMP%] {\n  stroke: var(--%NS%gold);\n  stroke-width: 4;\n  stroke-dasharray: 8 6;\n  opacity: 1;\n  animation: _ngcontent-%COMP%_path 1s linear 3;\n}\n@keyframes _ngcontent-%COMP%_path {\n  to {\n    stroke-dashoffset: -28;\n  }\n}\n.map-node[_ngcontent-%COMP%] {\n  position: absolute;\n  transform: translate(-50%, -50%);\n  width: clamp(46px, 12vw, 76px);\n  text-align: center;\n}\n.map-node[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.node-art[_ngcontent-%COMP%] {\n  display: block;\n  border-radius: 50%;\n}\n.node-art[_ngcontent-%COMP%] {\n  width: 100%;\n  aspect-ratio: 1;\n  object-fit: cover;\n  border: 2px solid #827764;\n  transition: transform 0.22s, box-shadow 0.22s;\n}\nb[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 98%;\n  left: 50%;\n  transform: translateX(-50%);\n  background: #121729;\n  color: var(--%NS%gold);\n  font: bold 14px Georgia;\n  padding: 3px 6px;\n  border-radius: 5px;\n}\n[data-state=locked][_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  filter: saturate(0.45) brightness(0.66);\n}\n[data-state=current][_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  border-color: var(--%NS%ice);\n  box-shadow: 0 0 22px rgba(85, 236, 232, 0.6117647059);\n}\n[data-state=current][_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  color: var(--%NS%ice);\n}\n[data-state=available][_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  border-color: var(--%NS%gold);\n  box-shadow: 0 0 0 4px rgba(220, 163, 90, 0.3333333333), 0 0 25px rgba(244, 177, 64, 0.5333333333);\n}\n[data-state=available][_ngcontent-%COMP%]:is(:hover, :focus-within)   img[_ngcontent-%COMP%] {\n  transform: translateY(-5px) scale(1.09);\n  box-shadow: 0 0 30px #ffc060;\n}\n[data-type=boss][_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  border-color: #ff765c;\n  border-radius: 24%;\n}\n/*# sourceMappingURL=map-page.component.css.map */"] });
var MapPageComponent = _MapPageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapPageComponent, [{
    type: Component,
    args: [{ selector: "app-map-page", imports: [RouterLink], template: `<div class="map-screen">
  <header class="map-topbar">
    <span class="map-title">Mapa de la Torre</span>
    <span class="map-subtitle">{{
      currentId === 'boss'
        ? '\xA1Has conquistado la torre!'
        : currentId
          ? 'Elige una sala dorada'
          : 'Pulsa Inicio para entrar'
    }}</span>
    <a routerLink="/home">Men\xFA</a>
  </header>

  <main class="map-scroll">
    <div class="map-canvas" aria-label="Mapa de la partida">
      <!-- L\xEDneas de conexi\xF3n entre nodos (las "rallitas") -->
      <svg class="map-paths" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        @for (line of lines; track line.id) {
          <line
            [attr.x1]="line.x1"
            [attr.y1]="line.y1"
            [attr.x2]="line.x2"
            [attr.y2]="line.y2"
            [class.is-active]="line.from === currentId"
          />
        }
      </svg>

      <!-- Nodos: cajas en blanco donde ir\xE1n las im\xE1genes de cada sala -->
      @for (node of nodes; track node.id) {
        <div
          class="map-node"
          [attr.data-type]="node.type"
          [attr.data-state]="stateOf(node.id)"
          [style.left.%]="node.x"
          [style.top.%]="node.y"
        >
          <!--
            routerLink recibe null cuando NO es un movimiento posible desde donde
            est\xE1s: entonces el <a> no tiene href, no navega y no se tabula.
          -->
          <a
            [routerLink]="linkFor(node)"
            [attr.aria-label]="labels[node.type]"
            [attr.title]="labels[node.type]"
            [attr.role]="node.type === 'start' ? 'button' : null"
            (keydown.space)="$event.preventDefault(); onEnter(node)"
            [attr.tabindex]="stateOf(node.id) === 'available' ? 0 : null"
            (click)="moveTo(node.id)"
            (keydown.enter)="onEnter(node)"
          >
            @switch (node.type) {
              @case ('battle') {
                <img class="node-art" src="assets/icon/batalla-normal-mapa.jpeg" alt="" />
              }
              @case ('elite') {
                <img class="node-art" src="assets/icon/batalla-elite-mapa.jpeg" alt="" />
              }
              @case ('rest') {
                <img class="node-art" src="assets/icon/hoguera-mapa.jpeg" alt="" />
              }
              @case ('treasure') {
                <img class="node-art" src="assets/icon/cofre-mapa.jpeg" alt="" />
              }
              @case ('start') {
                <img class="node-art" src="assets/icon/LunaAngelical.jpeg" alt="" />
              }
              @default {
                <img class="node-art" src="assets/icon/batalla-elite-mapa.jpeg" alt="" />
              }
            }
            @if (stateOf(node.id) !== 'locked' || node.type === 'boss') {
              <b>{{ stateOf(node.id) === 'current' ? 'Aqu\xED' : labels[node.type] }}</b>
            }
          </a>
        </div>
      }
    </div>
  </main>
</div>
`, styles: ["/* src/app/map-page/map-page.component.scss */\n.map-screen {\n  display: flex;\n  flex-direction: column;\n  height: 100dvh;\n  color: var(--ivory);\n  background: linear-gradient(rgba(7, 18, 37, 0.7882352941), rgba(12, 16, 32, 0.9294117647)), url(/assets/icon/fondo-inicio.jpeg) center/cover;\n}\n.map-topbar {\n  position: relative;\n  text-align: center;\n  padding: 16px 0;\n  background: rgba(10, 16, 33, 0.9098039216);\n  border-bottom: 1px solid #816441;\n}\n.map-title {\n  display: block;\n  color: var(--gold);\n  font: bold clamp(18px, 4vw, 27px) Georgia;\n  margin-bottom: 5px;\n}\n.map-subtitle {\n  font-size: 14px;\n}\n.map-topbar a {\n  position: absolute;\n  right: 2%;\n  top: 16px;\n  color: var(--ice);\n  padding: 10px;\n}\n.map-scroll {\n  overflow: auto;\n  flex: 1;\n  padding: 12px 10px 60px;\n  scrollbar-color: #ad8d58 #10182a;\n}\n.map-canvas {\n  position: relative;\n  margin: auto;\n  width: min(100%, 690px);\n  height: clamp(1040px, 145vw, 1340px);\n}\n.map-paths {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n}\nline {\n  stroke: #baa98b;\n  stroke-width: 2;\n  vector-effect: non-scaling-stroke;\n  opacity: 0.5;\n}\nline.is-active {\n  stroke: var(--gold);\n  stroke-width: 4;\n  stroke-dasharray: 8 6;\n  opacity: 1;\n  animation: path 1s linear 3;\n}\n@keyframes path {\n  to {\n    stroke-dashoffset: -28;\n  }\n}\n.map-node {\n  position: absolute;\n  transform: translate(-50%, -50%);\n  width: clamp(46px, 12vw, 76px);\n  text-align: center;\n}\n.map-node a,\n.node-art {\n  display: block;\n  border-radius: 50%;\n}\n.node-art {\n  width: 100%;\n  aspect-ratio: 1;\n  object-fit: cover;\n  border: 2px solid #827764;\n  transition: transform 0.22s, box-shadow 0.22s;\n}\nb {\n  position: absolute;\n  top: 98%;\n  left: 50%;\n  transform: translateX(-50%);\n  background: #121729;\n  color: var(--gold);\n  font: bold 14px Georgia;\n  padding: 3px 6px;\n  border-radius: 5px;\n}\n[data-state=locked] img {\n  filter: saturate(0.45) brightness(0.66);\n}\n[data-state=current] img {\n  border-color: var(--ice);\n  box-shadow: 0 0 22px rgba(85, 236, 232, 0.6117647059);\n}\n[data-state=current] b {\n  color: var(--ice);\n}\n[data-state=available] img {\n  border-color: var(--gold);\n  box-shadow: 0 0 0 4px rgba(220, 163, 90, 0.3333333333), 0 0 25px rgba(244, 177, 64, 0.5333333333);\n}\n[data-state=available]:is(:hover, :focus-within) img {\n  transform: translateY(-5px) scale(1.09);\n  box-shadow: 0 0 30px #ffc060;\n}\n[data-type=boss] img {\n  border-color: #ff765c;\n  border-radius: 24%;\n}\n/*# sourceMappingURL=map-page.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapPageComponent, { className: "MapPageComponent", filePath: "src/app/map-page/map-page.component.ts", lineNumber: 45 });
})();
export {
  MapPageComponent
};
//# debugId=fbc64bb8-b038-5c3c-8e68-d4e06ac2152b
//# sourceMappingURL=map-page.component-Z2BBBKX3.js.map
