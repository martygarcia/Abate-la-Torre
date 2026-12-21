import {
  IonApp,
  IonRouterOutlet,
  IonicRouteStrategy,
  provideIonicAngular
} from "./chunk-PN527HMY.js";
import "./chunk-GPGADFHQ.js";
import {
  PreloadAllModules,
  RouteReuseStrategy,
  bootstrapApplication,
  provideRouter,
  withComponentInputBinding,
  withPreloading
} from "./chunk-M74WHREK.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart
} from "./chunk-XL3UHA7O.js";
import "./chunk-L7ELWGFO.js";
import "./chunk-44PZUNHO.js";
import "./chunk-OWLTUI6B.js";
import "./chunk-LEU6XF6F.js";
import "./chunk-XL5AMBOO.js";
import "./chunk-3JURHGCQ.js";
import "./chunk-ETB6QYVF.js";
import "./chunk-B2FR76ZV.js";
import "./chunk-KQQH3YTO.js";
import "./chunk-DI3VEDFV.js";
import "./chunk-GOMI4DH3.js";

// src/app/app.component.ts
var _AppComponent = class _AppComponent {
  constructor() {
  }
};
_AppComponent.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppComponent)();
};
_AppComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 2, vars: 0, template: function AppComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-app");
    \u0275\u0275element(1, "ion-router-outlet");
    \u0275\u0275elementEnd();
  }
}, dependencies: [IonApp, IonRouterOutlet], encapsulation: 2 });
var AppComponent = _AppComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", imports: [IonApp, IonRouterOutlet], template: "<ion-app>\n  <ion-router-outlet></ion-router-outlet>\n</ion-app>\n" }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 9 });
})();

// src/app/app.routes.ts
var routes = [
  {
    path: "home",
    loadComponent: () => import("./home.page-AKSXDHBI.js").then((m) => m.HomePage)
  },
  {
    path: "game",
    loadComponent: () => import("./game-page.component-GRM6I4QU.js").then((m) => m.GamePageComponent)
  },
  {
    path: "map",
    loadComponent: () => import("./map-page.component-4ESOBM7X.js").then((m) => m.MapPageComponent)
  },
  {
    path: "rest",
    loadComponent: () => import("./rest-page.component-LFQC27OE.js").then((m) => m.RestPageComponent)
  },
  {
    path: "treasure",
    loadComponent: () => import("./treasure-page.component-LGQ5ZXTE.js").then((m) => m.TreasurePageComponent)
  },
  {
    path: "",
    redirectTo: "home",
    pathMatch: "full"
  }
];

// src/main.ts
bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding())
  ]
});
//# debugId=d0362c25-0a92-5dd8-9cd3-a7ee03d6a1ec
//# sourceMappingURL=main.js.map
