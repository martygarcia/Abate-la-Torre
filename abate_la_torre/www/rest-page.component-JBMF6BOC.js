import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext
} from "./chunk-4RYWMQRC.js";
import "./chunk-GOMI4DH3.js";

// src/app/rest-page/rest-page.component.ts
var _RestPageComponent = class _RestPageComponent {
  constructor() {
  }
  ngOnInit() {
  }
};
_RestPageComponent.\u0275fac = function RestPageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RestPageComponent)();
};
_RestPageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RestPageComponent, selectors: [["app-rest-page"]], decls: 2, vars: 0, template: function RestPageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p");
    \u0275\u0275text(1, "rest-page works!");
    \u0275\u0275domElementEnd();
  }
}, styles: ["\n/*# sourceMappingURL=rest-page.component.css.map */"] });
var RestPageComponent = _RestPageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RestPageComponent, [{
    type: Component,
    args: [{ selector: "app-rest-page", imports: [], template: "<p>rest-page works!</p>\r\n", styles: ["/* src/app/rest-page/rest-page.component.scss */\n/*# sourceMappingURL=rest-page.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RestPageComponent, { className: "RestPageComponent", filePath: "src/app/rest-page/rest-page.component.ts", lineNumber: 9 });
})();
export {
  RestPageComponent
};
//# debugId=9be9b523-fb85-527d-b8db-f7dc310d3535
//# sourceMappingURL=rest-page.component-JBMF6BOC.js.map
