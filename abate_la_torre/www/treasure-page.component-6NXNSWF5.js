import {
  Component,
  RouterLink,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-DZIAGXAQ.js";
import "./chunk-GOMI4DH3.js";

// src/app/treasure-page/treasure-page.component.ts
function TreasurePageComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Consigue 15 de vida m\xE1xima para el pr\xF3ximo combate. Sustituye la bonificaci\xF3n anterior.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 2);
    \u0275\u0275listener("click", function TreasurePageComponent_Conditional_4_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.claim());
    });
    \u0275\u0275text(3, "Abrir cofre");
    \u0275\u0275elementEnd();
  }
}
function TreasurePageComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1, "Sala completada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 4);
    \u0275\u0275text(3, "Volver al mapa");
    \u0275\u0275elementEnd();
  }
}
var _TreasurePageComponent = class _TreasurePageComponent {
  constructor() {
    this.claimed = localStorage.getItem("map.pending") !== "/treasure";
  }
  claim() {
    if (this.claimed)
      return;
    localStorage.setItem("map.bonus", "treasure");
    localStorage.removeItem("map.pending");
    this.claimed = true;
  }
};
_TreasurePageComponent.\u0275fac = function TreasurePageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _TreasurePageComponent)();
};
_TreasurePageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TreasurePageComponent, selectors: [["app-treasure-page"]], decls: 6, vars: 3, consts: [[1, "sanctuary"], ["src", "assets/icon/cofre-mapa.jpeg", "alt", ""], ["type", "button", 1, "rune", 3, "click"], ["role", "status"], ["routerLink", "/map", 1, "rune"]], template: function TreasurePageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "img", 1);
    \u0275\u0275elementStart(2, "h1");
    \u0275\u0275text(3, "Cofre de la torre");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, TreasurePageComponent_Conditional_4_Template, 4, 0)(5, TreasurePageComponent_Conditional_5_Template, 4, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275classProp("claimed", ctx.claimed);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx.claimed ? 4 : 5);
  }
}, dependencies: [RouterLink], encapsulation: 2 });
var TreasurePageComponent = _TreasurePageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TreasurePageComponent, [{
    type: Component,
    args: [{ selector: "app-treasure-page", imports: [RouterLink], template: '<main class="sanctuary" [class.claimed]="claimed">\n  <img src="assets/icon/cofre-mapa.jpeg" alt="" />\n  <h1>Cofre de la torre</h1>\n  @if (!claimed) {\n    <p>Consigue 15 de vida m\xE1xima para el pr\xF3ximo combate. Sustituye la bonificaci\xF3n anterior.</p>\n    <button type="button" class="rune" (click)="claim()">Abrir cofre</button>\n  } @else {\n    <p role="status">Sala completada</p>\n    <a class="rune" routerLink="/map">Volver al mapa</a>\n  }\n</main>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TreasurePageComponent, { className: "TreasurePageComponent", filePath: "src/app/treasure-page/treasure-page.component.ts", lineNumber: 4 });
})();
export {
  TreasurePageComponent
};
//# debugId=1363113d-c814-5b84-b6b2-c5fdcc6d9d96
//# sourceMappingURL=treasure-page.component-6NXNSWF5.js.map
