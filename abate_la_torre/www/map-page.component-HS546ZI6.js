import {
  RouterLink
} from "./chunk-V35FOWFP.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnamespaceSVG,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵstyleProp,
  ɵɵtext
} from "./chunk-4RYWMQRC.js";
import "./chunk-GOMI4DH3.js";

// src/app/map-page/map-page.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function MapPageComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "line");
  }
  if (rf & 2) {
    const line_r1 = ctx.$implicit;
    \u0275\u0275attribute("x1", line_r1.x1)("y1", line_r1.y1)("x2", line_r1.x2)("y2", line_r1.y2);
  }
}
function MapPageComponent_For_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 9);
    \u0275\u0275element(1, "img", 14);
    \u0275\u0275elementEnd();
  }
}
function MapPageComponent_For_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 9);
    \u0275\u0275element(1, "img", 15);
    \u0275\u0275elementEnd();
  }
}
function MapPageComponent_For_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 10);
    \u0275\u0275element(1, "img", 16);
    \u0275\u0275elementEnd();
  }
}
function MapPageComponent_For_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 11);
    \u0275\u0275element(1, "img", 17);
    \u0275\u0275elementEnd();
  }
}
function MapPageComponent_For_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 12);
  }
}
function MapPageComponent_For_12_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 13);
  }
}
function MapPageComponent_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275conditionalCreate(1, MapPageComponent_For_12_Conditional_1_Template, 2, 0, "a", 9)(2, MapPageComponent_For_12_Conditional_2_Template, 2, 0, "a", 9)(3, MapPageComponent_For_12_Conditional_3_Template, 2, 0, "a", 10)(4, MapPageComponent_For_12_Conditional_4_Template, 2, 0, "a", 11)(5, MapPageComponent_For_12_Conditional_5_Template, 1, 0, "img", 12)(6, MapPageComponent_For_12_Conditional_6_Template, 1, 0, "span", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r2 = ctx.$implicit;
    \u0275\u0275styleProp("left", node_r2.x, "%")("top", node_r2.y, "%");
    \u0275\u0275attribute("data-type", node_r2.type);
    \u0275\u0275advance();
    \u0275\u0275conditional(node_r2.type === "battle" ? 1 : node_r2.type === "elite" ? 2 : node_r2.type === "rest" ? 3 : node_r2.type === "treasure" ? 4 : node_r2.type === "start" ? 5 : 6);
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
      return [{ id: `${e.from}-${e.to}`, x1: from.x, y1: from.y, x2: to.x, y2: to.y }];
    });
  }
};
_MapPageComponent.\u0275fac = function MapPageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MapPageComponent)();
};
_MapPageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MapPageComponent, selectors: [["app-map-page"]], decls: 13, vars: 0, consts: [[1, "map-screen"], [1, "map-topbar"], [1, "map-title"], [1, "map-subtitle"], [1, "map-scroll"], ["aria-label", "Mapa de la partida", 1, "map-canvas"], ["viewBox", "0 0 100 100", "preserveAspectRatio", "none", "aria-hidden", "true", "focusable", "false", 1, "map-paths"], [1, "map-node", 3, "left", "top"], [1, "map-node"], ["routerLink", "/game"], ["routerLink", "/rest"], ["routerLink", "/treasure"], ["src", "assets/icon/LunaAngelical.jpeg", "alt", "", 1, "node-art"], ["aria-hidden", "true", 1, "node-art"], ["src", "assets/icon/batalla-normal-mapa.jpeg", "alt", "", 1, "node-art"], ["src", "assets/icon/batalla-elite-mapa.jpeg", "alt", "", 1, "node-art"], ["src", "assets/icon/hoguera-mapa.jpeg", "alt", "", 1, "node-art"], ["src", "assets/icon/cofre-mapa.jpeg", "alt", "", 1, "node-art"]], template: function MapPageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "span", 2);
    \u0275\u0275text(3, "Mapa de la Torre");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 3);
    \u0275\u0275text(5, "Elige tu camino");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "main", 4)(7, "div", 5);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(8, "svg", 6);
    \u0275\u0275repeaterCreate(9, MapPageComponent_For_10_Template, 1, 4, "line", null, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(11, MapPageComponent_For_12_Template, 7, 6, "div", 7, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx.lines);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx.nodes);
  }
}, dependencies: [RouterLink], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  color: #e8e0d4;\n}\n.map-screen[_ngcontent-%COMP%] {\n  height: 100vh;\n  height: 100dvh;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  background: #0b0908;\n}\n.map-topbar[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  border-bottom: 1px solid #4a4032;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.map-title[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #b89b6a;\n}\n.map-subtitle[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  letter-spacing: 0.08em;\n  color: #7a6a52;\n}\n.map-scroll[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 24px 16px 48px;\n}\n.map-scroll[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 8px;\n}\n.map-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #16120f;\n}\n.map-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #4a4032;\n  border-radius: 4px;\n}\n.map-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #b89b6a;\n}\n.map-scroll[_ngcontent-%COMP%] {\n  scrollbar-width: thin;\n  scrollbar-color: #4a4032 #16120f;\n}\n.map-canvas[_ngcontent-%COMP%] {\n  position: relative;\n  width: min(100%, 520px);\n  margin: 0 auto;\n  aspect-ratio: 1/2.5;\n}\n.map-paths[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n  z-index: 1;\n}\n.map-paths[_ngcontent-%COMP%]   line[_ngcontent-%COMP%] {\n  stroke: #b89b6a;\n  stroke-width: 2;\n  stroke-linecap: round;\n  vector-effect: non-scaling-stroke;\n  opacity: 0.7;\n}\n.map-node[_ngcontent-%COMP%] {\n  position: absolute;\n  transform: translate(-50%, -50%);\n  z-index: 2;\n  width: 11%;\n}\n.node-art[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  aspect-ratio: 1/1;\n  object-fit: cover;\n  background: #ffffff;\n  border: 2px solid #4a4032;\n  border-radius: 8px;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);\n  cursor: pointer;\n}\n.map-node[data-type=start][_ngcontent-%COMP%] {\n  width: 27%;\n}\n.map-node[data-type=start][_ngcontent-%COMP%]   .node-art[_ngcontent-%COMP%] {\n  aspect-ratio: 1/1.3;\n  border-radius: 50%;\n}\n.map-node[data-type=boss][_ngcontent-%COMP%] {\n  width: 15%;\n}\n/*# sourceMappingURL=map-page.component.css.map */'] });
var MapPageComponent = _MapPageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MapPageComponent, [{
    type: Component,
    args: [{ selector: "app-map-page", imports: [RouterLink], template: `<div class="map-screen">\r
  <header class="map-topbar">\r
    <span class="map-title">Mapa de la Torre</span>\r
    <span class="map-subtitle">Elige tu camino</span>\r
  </header>\r
\r
  <main class="map-scroll">\r
    <div class="map-canvas" aria-label="Mapa de la partida">\r
      <!-- L\xEDneas de conexi\xF3n entre nodos (las "rallitas") -->\r
      <svg\r
        class="map-paths"\r
        viewBox="0 0 100 100"\r
        preserveAspectRatio="none"\r
        aria-hidden="true"\r
        focusable="false"\r
      >\r
        @for (line of lines; track line.id) {\r
          <line\r
            [attr.x1]="line.x1"\r
            [attr.y1]="line.y1"\r
            [attr.x2]="line.x2"\r
            [attr.y2]="line.y2"\r
          />\r
        }\r
      </svg>\r
\r
      <!-- Nodos: cajas en blanco donde ir\xE1n las im\xE1genes de cada sala -->\r
      @for (node of nodes; track node.id) {\r
        <div\r
          class="map-node"\r
          [attr.data-type]="node.type"\r
          [style.left.%]="node.x"\r
          [style.top.%]="node.y"\r
        >\r
          @if (node.type === 'battle') {\r
            <a routerLink="/game">\r
              <img class="node-art" src="assets/icon/batalla-normal-mapa.jpeg" alt="" />\r
            </a>\r
          } @else if(node.type === 'elite'){\r
            <a routerLink="/game">\r
              <img class="node-art" src="assets/icon/batalla-elite-mapa.jpeg" alt="" />\r
            </a>\r
          } @else if(node.type === 'rest'){\r
            <a routerLink="/rest">\r
              <img class="node-art" src="assets/icon/hoguera-mapa.jpeg" alt="" />\r
            </a>\r
          } @else if(node.type === 'treasure') {\r
            <a routerLink="/treasure">\r
              <img class="node-art" src="assets/icon/cofre-mapa.jpeg" alt="" />\r
            </a>\r
          } @else if(node.type === 'start') {\r
            <img class="node-art" src="assets/icon/LunaAngelical.jpeg" alt="" />\r
          } @else {\r
            <span class="node-art" aria-hidden="true"></span>\r
          }\r
        </div>\r
      }\r
    </div>\r
  </main>\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/map-page/map-page.component.scss */\n:host {\n  display: block;\n  min-height: 100vh;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  color: #e8e0d4;\n}\n.map-screen {\n  height: 100vh;\n  height: 100dvh;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  background: #0b0908;\n}\n.map-topbar {\n  padding: 14px 16px;\n  border-bottom: 1px solid #4a4032;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.map-title {\n  font-size: 0.8rem;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #b89b6a;\n}\n.map-subtitle {\n  font-size: 0.72rem;\n  letter-spacing: 0.08em;\n  color: #7a6a52;\n}\n.map-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 24px 16px 48px;\n}\n.map-scroll::-webkit-scrollbar {\n  width: 8px;\n}\n.map-scroll::-webkit-scrollbar-track {\n  background: #16120f;\n}\n.map-scroll::-webkit-scrollbar-thumb {\n  background: #4a4032;\n  border-radius: 4px;\n}\n.map-scroll::-webkit-scrollbar-thumb:hover {\n  background: #b89b6a;\n}\n.map-scroll {\n  scrollbar-width: thin;\n  scrollbar-color: #4a4032 #16120f;\n}\n.map-canvas {\n  position: relative;\n  width: min(100%, 520px);\n  margin: 0 auto;\n  aspect-ratio: 1/2.5;\n}\n.map-paths {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n  z-index: 1;\n}\n.map-paths line {\n  stroke: #b89b6a;\n  stroke-width: 2;\n  stroke-linecap: round;\n  vector-effect: non-scaling-stroke;\n  opacity: 0.7;\n}\n.map-node {\n  position: absolute;\n  transform: translate(-50%, -50%);\n  z-index: 2;\n  width: 11%;\n}\n.node-art {\n  display: block;\n  width: 100%;\n  aspect-ratio: 1/1;\n  object-fit: cover;\n  background: #ffffff;\n  border: 2px solid #4a4032;\n  border-radius: 8px;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);\n  cursor: pointer;\n}\n.map-node[data-type=start] {\n  width: 27%;\n}\n.map-node[data-type=start] .node-art {\n  aspect-ratio: 1/1.3;\n  border-radius: 50%;\n}\n.map-node[data-type=boss] {\n  width: 15%;\n}\n/*# sourceMappingURL=map-page.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MapPageComponent, { className: "MapPageComponent", filePath: "src/app/map-page/map-page.component.ts", lineNumber: 49 });
})();
export {
  MapPageComponent
};
//# debugId=d5c1c828-7c6a-532f-886b-7cff8e56b76f
//# sourceMappingURL=map-page.component-HS546ZI6.js.map
