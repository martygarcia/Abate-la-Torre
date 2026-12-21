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

// src/app/rest-page/rest-page.component.ts
function RestPageComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Consigue 10 de bloqueo para el pr\xF3ximo combate. Sustituye la bonificaci\xF3n anterior.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 2);
    \u0275\u0275listener("click", function RestPageComponent_Conditional_4_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.claim());
    });
    \u0275\u0275text(3, "Descansar");
    \u0275\u0275elementEnd();
  }
}
function RestPageComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1, "Sala completada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 4);
    \u0275\u0275text(3, "Volver al mapa");
    \u0275\u0275elementEnd();
  }
}
var _RestPageComponent = class _RestPageComponent {
  constructor() {
    this.claimed = localStorage.getItem("map.pending") !== "/rest";
  }
  claim() {
    if (this.claimed)
      return;
    localStorage.setItem("map.bonus", "rest");
    localStorage.removeItem("map.pending");
    this.claimed = true;
  }
};
_RestPageComponent.\u0275fac = function RestPageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RestPageComponent)();
};
_RestPageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RestPageComponent, selectors: [["app-rest-page"]], decls: 6, vars: 3, consts: [[1, "sanctuary"], ["src", "assets/icon/hoguera-mapa.jpeg", "alt", ""], ["type", "button", 1, "rune", 3, "click"], ["role", "status"], ["routerLink", "/map", 1, "rune"]], template: function RestPageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "main", 0);
    \u0275\u0275element(1, "img", 1);
    \u0275\u0275elementStart(2, "h1");
    \u0275\u0275text(3, "Hoguera");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, RestPageComponent_Conditional_4_Template, 4, 0)(5, RestPageComponent_Conditional_5_Template, 4, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275classProp("claimed", ctx.claimed);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx.claimed ? 4 : 5);
  }
}, dependencies: [RouterLink], encapsulation: 2 });
var RestPageComponent = _RestPageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RestPageComponent, [{
    type: Component,
    args: [{ selector: "app-rest-page", imports: [RouterLink], template: '<main class="sanctuary" [class.claimed]="claimed">\n  <img src="assets/icon/hoguera-mapa.jpeg" alt="" />\n  <h1>Hoguera</h1>\n  @if (!claimed) {\n    <p>Consigue 10 de bloqueo para el pr\xF3ximo combate. Sustituye la bonificaci\xF3n anterior.</p>\n    <button type="button" class="rune" (click)="claim()">Descansar</button>\n  } @else {\n    <p role="status">Sala completada</p>\n    <a class="rune" routerLink="/map">Volver al mapa</a>\n  }\n</main>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RestPageComponent, { className: "RestPageComponent", filePath: "src/app/rest-page/rest-page.component.ts", lineNumber: 4 });
})();
export {
  RestPageComponent
};
//# debugId=11d55643-0e1c-58c1-b02c-578c34f4e6fa
//# sourceMappingURL=rest-page.component-P6VM6IRJ.js.map
