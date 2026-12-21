import {
  a,
  i as i2,
  l as l4,
  m as m2,
  n as n4,
  p as p2,
  u as u2,
  v as v2
} from "./chunk-54FVMDQY.js";
import {
  APP_INITIALIZER,
  ActivatedRoute,
  ApplicationRef,
  Attribute,
  BehaviorSubject,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ChildrenOutletContexts,
  Component,
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  EnvironmentInjector,
  EventEmitter,
  Host,
  HostListener,
  Inject,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  Location,
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationSkipped,
  NavigationStart,
  NgModule,
  NgZone,
  Optional,
  Output,
  PRIMARY_OUTLET,
  Renderer2,
  Router,
  RuntimeError,
  Self,
  Service,
  SkipSelf,
  Subject,
  Subscription,
  UrlSerializer,
  Version,
  ViewContainerRef,
  __decorate,
  afterNextRender,
  booleanAttribute,
  combineLatest,
  computed,
  createComponent,
  distinctUntilChanged,
  effect,
  filter,
  forkJoin,
  formatRuntimeError,
  forwardRef,
  from,
  fromEvent,
  getDOM,
  inject,
  isPromise,
  isSubscribable,
  makeEnvironmentProviders,
  map,
  of,
  reflectComponentType,
  setClassMetadata,
  signal,
  switchMap,
  untracked,
  ɵɵControlFeature,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefineService,
  ɵɵdirectiveInject,
  ɵɵgetInheritedFactory,
  ɵɵinject,
  ɵɵinjectAttribute,
  ɵɵlistener,
  ɵɵprojection,
  ɵɵprojectionDef
} from "./chunk-DZIAGXAQ.js";
import {
  E,
  L,
  c as c2,
  l as l3,
  r,
  r2 as r3,
  s as s3,
  t
} from "./chunk-T2UE3WPJ.js";
import {
  c as c3,
  d as d4,
  n as n3,
  s as s4
} from "./chunk-7FQHTU4O.js";
import {
  b,
  c,
  d as d3,
  f,
  h as h2,
  j,
  l as l2,
  m,
  n,
  o as o3,
  p,
  r as r2,
  s as s2,
  u,
  v
} from "./chunk-P64JEH6T.js";
import {
  i,
  n as n2
} from "./chunk-3JURHGCQ.js";
import {
  A,
  G,
  J,
  Jt,
  Kn,
  Rt,
  Vn,
  Y,
  Yt,
  _t,
  d,
  e,
  h,
  l,
  nn,
  o,
  re,
  s
} from "./chunk-T5G66Q2B.js";
import {
  o as o4
} from "./chunk-B2FR76ZV.js";
import {
  r as r4
} from "./chunk-KQQH3YTO.js";
import {
  d as d2,
  o as o2
} from "./chunk-DI3VEDFV.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-GOMI4DH3.js";

// node_modules/@ionic/angular/dist/common/utils/routing.js
var IonicRouteStrategy = class {
  /**
   * Whether the given route should detach for later reuse.
   */
  shouldDetach(_route) {
    return false;
  }
  /**
   * Returns `false`, meaning the route (and its subtree) is never reattached
   */
  shouldAttach(_route) {
    return false;
  }
  /**
   * A no-op; the route is never stored since this strategy never detaches routes for later re-use.
   */
  store(_route, _detachedTree) {
    return;
  }
  /**
   * Returns `null` because this strategy does not store routes for later re-use.
   */
  retrieve(_route) {
    return null;
  }
  /**
   * Determines if a route should be reused.
   * This strategy returns `true` when the future route config and
   * current route config are identical and all route parameters are identical.
   */
  shouldReuseRoute(future, curr) {
    if (future.routeConfig !== curr.routeConfig) {
      return false;
    }
    const futureParams = future.params;
    const currentParams = curr.params;
    const keysA = Object.keys(futureParams);
    const keysB = Object.keys(currentParams);
    if (keysA.length !== keysB.length) {
      return false;
    }
    for (const key of keysA) {
      if (currentParams[key] !== futureParams[key]) {
        return false;
      }
    }
    return true;
  }
};

// node_modules/@ionic/core/components/p-hHmYLOfE.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var t2 = (t9, M5, r17, n8, e5) => h3(t9[1], M5[1], r17[1], n8[1], e5).map(((h7) => a2(t9[0], M5[0], r17[0], n8[0], h7)));
var a2 = (t9, a7, h7, M5, r17) => r17 * (3 * a7 * Math.pow(r17 - 1, 2) + r17 * (-3 * h7 * r17 + 3 * h7 + M5 * r17)) - t9 * Math.pow(r17 - 1, 3);
var h3 = (t9, a7, h7, r17, n8) => M((r17 -= n8) - 3 * (h7 -= n8) + 3 * (a7 -= n8) - (t9 -= n8), 3 * h7 - 6 * a7 + 3 * t9, 3 * a7 - 3 * t9, t9).filter(((t10) => t10 >= 0 && t10 <= 1));
var M = (t9, a7, h7, M5) => {
  if (0 === t9) return ((t10, a8, h8) => {
    const M6 = a8 * a8 - 4 * t10 * h8;
    return M6 < 0 ? [] : [(-a8 + Math.sqrt(M6)) / (2 * t10), (-a8 - Math.sqrt(M6)) / (2 * t10)];
  })(a7, h7, M5);
  const r17 = (3 * (h7 /= t9) - (a7 /= t9) * a7) / 3, n8 = (2 * a7 * a7 * a7 - 9 * a7 * h7 + 27 * (M5 /= t9)) / 27;
  if (0 === r17) return [Math.pow(-n8, 1 / 3)];
  if (0 === n8) return [Math.sqrt(-r17), -Math.sqrt(-r17)];
  const e5 = Math.pow(n8 / 2, 2) + Math.pow(r17 / 3, 3);
  if (0 === e5) return [Math.pow(n8 / 2, 0.5) - a7 / 3];
  if (e5 > 0) return [Math.pow(-n8 / 2 + Math.sqrt(e5), 1 / 3) - Math.pow(n8 / 2 + Math.sqrt(e5), 1 / 3) - a7 / 3];
  const u9 = Math.sqrt(Math.pow(-r17 / 3, 3)), o8 = Math.acos(-n8 / (2 * Math.sqrt(Math.pow(-r17 / 3, 3)))), s11 = 2 * Math.pow(u9, 1 / 3);
  return [s11 * Math.cos(o8 / 3) - a7 / 3, s11 * Math.cos((o8 + 2 * Math.PI) / 3) - a7 / 3, s11 * Math.cos((o8 + 4 * Math.PI) / 3) - a7 / 3];
};

// node_modules/@ionic/core/components/p-DFlkSd5_.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var a3 = (o8) => c4(o8);
var d5 = (o8, i6) => ("string" == typeof o8 && (i6 = o8, o8 = void 0), a3(o8).includes(i6));
var c4 = (o8 = window) => {
  if (void 0 === o8) return [];
  o8.Ionic = o8.Ionic || {};
  let i6 = o8.Ionic.platforms;
  return null == i6 && (i6 = o8.Ionic.platforms = p3(o8), i6.forEach(((i7) => o8.document.documentElement.classList.add(`plt-${i7}`)))), i6;
};
var p3 = (i6) => {
  const t9 = e.get("platform");
  return Object.keys(g).filter(((o8) => {
    const e5 = t9?.[o8];
    return "function" == typeof e5 ? e5(i6) : g[o8](i6);
  }));
};
var m3 = (o8) => !!b2(o8, /iPad/i) || !(!b2(o8, /Macintosh/i) || !f2(o8));
var l5 = (o8) => b2(o8, /android|sink/i);
var f2 = (o8) => y(o8, "(any-pointer:coarse)");
var u3 = (o8) => w(o8) || h4(o8);
var w = (o8) => !!(o8.cordova || o8.phonegap || o8.PhoneGap);
var h4 = (o8) => {
  const i6 = o8.Capacitor;
  return !!i6?.isNativePlatform?.();
};
var b2 = (o8, i6) => i6.test(o8.navigator.userAgent);
var y = (o8, i6) => o8.matchMedia?.(i6).matches;
var g = { ipad: m3, iphone: (o8) => b2(o8, /iPhone/i), ios: (o8) => b2(o8, /iPhone|iPod/i) || m3(o8), android: l5, phablet: (o8) => {
  const i6 = o8.innerWidth, t9 = o8.innerHeight, e5 = Math.min(i6, t9), n8 = Math.max(i6, t9);
  return e5 > 390 && e5 < 520 && n8 > 620 && n8 < 800;
}, tablet: (o8) => {
  const i6 = o8.innerWidth, t9 = o8.innerHeight, e5 = Math.min(i6, t9), n8 = Math.max(i6, t9);
  return m3(o8) || ((o9) => l5(o9) && !b2(o9, /mobile/i))(o8) || e5 > 460 && e5 < 820 && n8 > 780 && n8 < 1400;
}, cordova: w, capacitor: h4, electron: (o8) => b2(o8, /electron/i), pwa: (o8) => !(!o8.matchMedia?.("(display-mode: standalone)").matches && !o8.navigator.standalone), mobile: f2, mobileweb: (o8) => f2(o8) && !u3(o8), desktop: (o8) => !f2(o8), hybrid: u3 };
var M2;
var P = (o8) => o8 && Yt(o8) || M2;
var v3 = (n8 = {}) => {
  if ("undefined" == typeof window) return;
  const a7 = window.document, p8 = window, m12 = p8.Ionic = p8.Ionic || {}, l11 = __spreadValues(__spreadValues(__spreadValues(__spreadProps(__spreadValues({}, o(p8)), { persistConfig: false }), m12.config), l(p8)), n8);
  e.reset(l11), e.getBoolean("persistConfig") && s(p8, l11), c4(p8), m12.config = e, m12.mode = M2 = e.get("mode", a7.documentElement.getAttribute("mode") || (d5(p8, "ios") ? "ios" : "md")), e.set("mode", M2), a7.documentElement.setAttribute("mode", M2), a7.documentElement.classList.add(M2), e.getBoolean("_testing") && e.set("animated", false);
  const f7 = (o8) => o8.tagName?.startsWith("ION-"), u9 = (o8) => ["ios", "md"].includes(o8);
  Jt(((o8) => {
    for (; o8; ) {
      const i6 = o8.mode || o8.getAttribute("mode");
      if (i6) {
        if (u9(i6)) return i6;
        f7(o8) && d('Invalid ionic mode: "' + i6 + '", expected: "ios" or "md"');
      }
      o8 = o8.parentElement;
    }
    return M2;
  }));
};

// node_modules/@ionic/core/components/p-B_SPYtaO.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var o5 = (o8) => {
  try {
    if (o8 instanceof h5) return o8.value;
    if (!r5() || "string" != typeof o8 || "" === o8) return o8;
    if (/onload\s*=/i.test(o8)) return d("sanitizeDOMString - Content was discarded because it appears to contain an onload handler:", o8.substring(0, 100)), "";
    const e5 = document.createDocumentFragment(), n8 = document.createElement("div");
    e5.appendChild(n8), n8.innerHTML = o8, y2.forEach(((t9) => {
      const o9 = e5.querySelectorAll(t9);
      for (let t10 = o9.length - 1; t10 >= 0; t10--) {
        const n9 = o9[t10];
        n9.parentNode ? n9.parentNode.removeChild(n9) : e5.removeChild(n9);
        const r17 = i3(n9);
        for (let t11 = 0; t11 < r17.length; t11++) s5(r17[t11], c5);
      }
    }));
    const a7 = i3(e5);
    for (let t9 = 0; t9 < a7.length; t9++) s5(a7[t9], c5);
    const l11 = document.createElement("div");
    l11.appendChild(e5);
    const d10 = l11.querySelector("div");
    return null !== d10 ? d10.innerHTML : l11.innerHTML;
  } catch (t9) {
    return h("sanitizeDOMString", t9), "";
  }
};
var s5 = (t9, e5, o8 = []) => {
  if (t9.nodeType && 1 !== t9.nodeType) return;
  if ("undefined" != typeof NamedNodeMap && !(t9.attributes instanceof NamedNodeMap)) return void t9.remove();
  t9.removeAttribute("style");
  for (let n9 = t9.attributes.length - 1; n9 >= 0; n9--) {
    const s11 = t9.attributes.item(n9), i6 = s11.name, r17 = i6.toLowerCase();
    if (!f3(r17, e5, o8)) {
      t9.removeAttribute(i6);
      continue;
    }
    const a7 = s11.value;
    if (null == a7) continue;
    const c11 = a7.replace(p4, "").toLowerCase();
    (c11.includes("javascript:") || c11.includes("vbscript:") || u4.includes(r17) && c11.startsWith("data:") && !m4.test(c11)) && t9.removeAttribute(i6);
  }
  const n8 = i3(t9);
  for (let t10 = 0; t10 < n8.length; t10++) s5(n8[t10], e5, o8);
};
var i3 = (t9) => null != t9.children ? t9.children : t9.childNodes;
var r5 = () => {
  const t9 = window, e5 = t9?.Ionic?.config;
  return !e5 || (e5.get ? e5.get("sanitizerEnabled", true) : true === e5.sanitizerEnabled || void 0 === e5.sanitizerEnabled);
};
var c5 = ["class", "id", "href", "src", "name", "slot"];
var f3 = (t9, e5, o8) => !!e5.includes(t9) || o8.some(((e6) => t9.startsWith(e6)));
var p4 = /[\u0000-\u0020\u007f-\u00a0]/g;
var u4 = ["href", "src"];
var m4 = /^data:image\/(?:png|jpe?g|gif|webp|bmp|avif|x-icon|vnd\.microsoft\.icon)[;,]/;
var y2 = ["script", "style", "iframe", "meta", "link", "object", "embed", "base"];
var h5 = class {
  constructor(t9) {
    this.value = t9;
  }
};

// node_modules/@ionic/core/components/p-DWCzVL3Y.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var s6 = false;

// node_modules/@ionic/core/components/p-byZM6qHV.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var n5 = (n8, o8) => null !== o8.closest(n8);
var o6 = (n8, o8) => "string" == typeof n8 && n8.length > 0 ? __spreadValues({ "ion-color": true, [`ion-color-${n8}`]: true }, o8) : o8;
var r6 = (n8) => {
  const o8 = {};
  return ((n9) => void 0 !== n9 ? (Array.isArray(n9) ? n9 : n9.split(" ")).filter(((n10) => null != n10)).map(((n10) => n10.trim())).filter(((n10) => "" !== n10)) : [])(n8).forEach(((n9) => o8[n9] = true)), o8;
};
var t3 = /^[a-z][a-z0-9+\-.]*:/;
var l6 = async (n8, o8, r17, l11) => {
  if (null != n8 && "#" !== n8[0] && !t3.test(n8)) {
    const t9 = document.querySelector("ion-router");
    if (t9) return null != o8 && o8.preventDefault(), t9.push(n8, r17, l11);
  }
  return false;
};

// node_modules/@ionic/core/components/p-BbMAsoPz.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var t4 = async (t9, o8, r17, n8, i6, s11) => {
  if (t9) return t9.attachViewToDom(o8, r17, i6, n8);
  if (!(s11 || "string" == typeof r17 || r17 instanceof HTMLElement)) throw new Error("framework delegate is missing");
  const a7 = "string" == typeof r17 ? o8.ownerDocument?.createElement(r17) : r17;
  return n8 && n8.forEach(((e5) => a7.classList.add(e5))), i6 && Object.assign(a7, i6), o8.appendChild(a7), await new Promise(((t10) => n(a7, t10))), a7;
};
var o7 = (e5, t9) => {
  if (t9) {
    if (e5) return e5.removeViewFromDom(t9.parentElement, t9);
    t9.remove();
  }
  return Promise.resolve();
};
var r7 = () => {
  let t9, o8;
  return { attachViewToDom: async (r17, n8, i6 = {}, s11 = []) => {
    let a7;
    if (t9 = r17, n8) {
      const o9 = "string" == typeof n8 ? t9.ownerDocument?.createElement(n8) : n8;
      s11.forEach(((e5) => o9.classList.add(e5))), Object.assign(o9, i6), t9.appendChild(o9), a7 = o9, await new Promise(((t10) => n(o9, t10)));
    } else if (t9.children.length > 0 && ("ION-MODAL" === t9.tagName || "ION-POPOVER" === t9.tagName) && !(a7 = t9.children[0]).classList.contains("ion-delegate-host")) {
      const e5 = t9.ownerDocument?.createElement("div");
      e5.classList.add("ion-delegate-host"), s11.forEach(((t10) => e5.classList.add(t10))), e5.append(...t9.children), t9.appendChild(e5), a7 = e5;
    }
    const c11 = document.querySelector("ion-app") || document.body;
    return o8 = document.createComment("ionic teleport"), t9.parentNode.insertBefore(o8, t9), c11.appendChild(t9), a7 ?? t9;
  }, removeViewFromDom: () => (t9 && o8 && (o8.parentNode.insertBefore(t9, o8), o8.remove()), Promise.resolve()) };
};

// node_modules/@ionic/core/components/p-C46T-8zV.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var v4 = '[tabindex]:not([tabindex^="-"]):not([hidden]):not([disabled]), input:not([type=hidden]):not([tabindex^="-"]):not([hidden]):not([disabled]), textarea:not([tabindex^="-"]):not([hidden]):not([disabled]), button:not([tabindex^="-"]):not([hidden]):not([disabled]), select:not([tabindex^="-"]):not([hidden]):not([disabled]), ion-checkbox:not([tabindex^="-"]):not([hidden]):not([disabled]), ion-radio:not([tabindex^="-"]):not([hidden]):not([disabled]), .ion-focusable:not([tabindex^="-"]):not([hidden]):not([disabled]), .ion-focusable[disabled="false"]:not([tabindex^="-"]):not([hidden])';
var b3 = (n8, e5) => {
  const o8 = n8.querySelector(v4);
  y3(o8, e5 ?? n8);
};
var w2 = (n8, e5) => {
  const o8 = Array.from(n8.querySelectorAll(v4));
  y3(o8.length > 0 ? o8[o8.length - 1] : null, e5 ?? n8);
};
var y3 = (n8, o8) => {
  let t9 = n8;
  const i6 = n8?.shadowRoot;
  if (i6 && (t9 = i6.querySelector(v4) || n8), t9) {
    const n9 = t9.closest("ion-radio-group");
    n9 ? n9.setFocus() : b(t9);
  } else o8.focus();
};
var g2 = 0;
var x = 0;
var k = "ion-alert,ion-action-sheet,ion-loading,ion-modal,ion-popover";
var O = /* @__PURE__ */ new WeakMap();
var j2 = (n8) => "ION-TOAST" !== n8.tagName && false !== n8.focusTrap && ((n9) => false !== n9.showBackdrop && !((n9.backdropBreakpoint ?? 0) > 0))(n8);
var T = (n8) => ({ create: (e5) => N(n8, e5), dismiss: (e5, o8, t9) => G2(document, e5, o8, n8, t9), getTop: async () => $(document, n8) });
var B = T("ion-alert");
var C = T("ion-action-sheet");
var A2 = T("ion-loading");
var P2 = T("ion-modal");
var D = T("ion-popover");
var S = T("ion-toast");
var I = (n8) => {
  "undefined" != typeof document && F(document);
  const e5 = g2++;
  n8.overlayIndex = e5;
};
var M3 = (n8) => (n8.hasAttribute("id") || (n8.id = "ion-overlay-" + ++x), n8.id);
var N = (n8, e5) => "undefined" != typeof window && void 0 !== window.customElements ? window.customElements.whenDefined(n8).then((() => {
  const t9 = document.createElement(n8);
  return t9.classList.add("overlay-hidden"), Object.assign(t9, __spreadProps(__spreadValues({}, e5), { hasController: true })), Y2(document).appendChild(t9), new Promise(((n9) => n(t9, n9)));
})) : Promise.resolve();
var E2 = (n8, o8) => {
  let t9 = n8;
  const i6 = n8?.shadowRoot;
  i6 && (t9 = i6.querySelector(v4) || n8), t9 ? b(t9) : o8.focus();
};
var F = (n8) => {
  0 === g2 && (g2 = 1, n8.addEventListener("focus", ((e5) => {
    ((n9, e6) => {
      const o8 = $(e6, k), i6 = n9.target;
      o8 && i6 && (o8.classList.contains(ln) || (o8.shadowRoot ? (() => {
        if (o8.contains(i6)) o8.lastFocus = i6;
        else if ("ION-TOAST" === i6.tagName) E2(o8.lastFocus, o8);
        else {
          const n10 = o8.lastFocus;
          b3(o8), n10 === e6.activeElement && w2(o8), o8.lastFocus = e6.activeElement;
        }
      })() : (() => {
        if (o8 === i6) o8.lastFocus = void 0;
        else if ("ION-TOAST" === i6.tagName) E2(o8.lastFocus, o8);
        else {
          const n10 = m(o8);
          if (!n10.contains(i6)) return;
          const e7 = n10.querySelector(".ion-overlay-wrapper");
          if (!e7) return;
          (e7.contains(i6) || i6 === n10.querySelector("ion-backdrop")) && (o8.lastFocus = i6);
        }
      })()));
    })(e5, n8);
  }), true), c3((() => void 0 !== $(n8, k))), n8.addEventListener("ionBackButton", ((e5) => {
    const o8 = $(n8);
    o8?.backdropDismiss && e5.detail.register(d4, (() => {
      o8.dismiss(void 0, an);
    }));
  })), n3() || n8.addEventListener("keydown", ((e5) => {
    if ("Escape" === e5.key) {
      const e6 = $(n8);
      e6?.backdropDismiss && e6.dismiss(void 0, an);
    }
  })));
};
var G2 = (n8, e5, o8, t9, i6) => {
  const a7 = $(n8, t9, i6);
  return a7 ? a7.dismiss(e5, o8) : Promise.reject("overlay does not exist");
};
var L2 = (n8, e5) => ((n9, e6) => (void 0 === e6 && (e6 = "ion-alert,ion-action-sheet,ion-loading,ion-modal,ion-popover,ion-toast"), Array.from(n9.querySelectorAll(e6)).filter(((n10) => n10.overlayIndex > 0))))(n8, e5).filter(((n9) => !n9.classList.contains("overlay-hidden")));
var $ = (n8, e5, o8) => {
  const t9 = L2(n8, e5);
  return (void 0 === o8 ? t9 : t9.filter(((n9) => n9.id === o8))).slice(-1)[0];
};
var _ = () => Y2(document).querySelector("ion-router-outlet, #ion-view-container-root");
var z = (n8 = false) => {
  const e5 = _();
  e5 && (n8 ? e5.setAttribute("aria-hidden", "true") : e5.removeAttribute("aria-hidden"));
};
var V = () => {
  "undefined" != typeof document && (s4(), L2(document).some(((n8) => j2(n8))) || (z(false), document.body.classList.remove(i)));
};
var Z = (n8) => {
  _()?.contains(n8) || z(true), document.body.classList.add(i);
};
var q = (n8) => {
  if ("undefined" == typeof document) return;
  s4();
  const e5 = n8;
  j2(e5) && Z(e5);
};
var J2 = async (n8, e5, o8, i6, a7) => {
  if (n8.presented) return;
  "ION-TOAST" !== n8.el.tagName && K(n8.el);
  const s11 = n8.el, d10 = j2(s11);
  n8.presented = true, n8.willPresent.emit(), d10 && Z(s11), n8.willPresentShorthand?.emit();
  const r17 = P(n8), c11 = n8.enterAnimation ? n8.enterAnimation : e.get(e5, "ios" === r17 ? o8 : i6);
  if (await H(n8, c11, n8.el, a7) && (n8.didPresent.emit(), n8.didPresentShorthand?.emit()), n8.keyboardClose && (null === document.activeElement || !n8.el.contains(document.activeElement))) {
    const e6 = m(n8.el).querySelector('[role="dialog"][tabindex]') ?? n8.el;
    try {
      e6.focus({ preventScroll: true });
    } catch {
      e6.focus();
    }
  }
  n8.el.removeAttribute("aria-hidden"), n8.el.removeAttribute("inert");
};
var K = async (n8) => {
  let e5 = document.activeElement;
  if (!e5) return;
  e5.blur();
  const o8 = e5?.shadowRoot;
  o8 && (e5 = o8.querySelector(v4) || e5), await n8.onDidDismiss(), null !== document.activeElement && document.activeElement !== document.body || e5.focus();
};
var W = async (e5, o8, t9, i6, a7, d10, r17) => {
  if (!e5.presented) return false;
  const c11 = (void 0 !== o2 ? L2(o2) : []).filter(((n8) => j2(n8))), m12 = e5.el;
  j2(m12) && 1 === c11.length && c11[0].id === m12.id && (z(false), document.body.classList.remove(i)), e5.presented = false;
  try {
    e5.el.style.setProperty("pointer-events", "none"), e5.willDismiss.emit({ data: o8, role: t9 }), e5.willDismissShorthand?.emit({ data: o8, role: t9 });
    const n8 = P(e5), s11 = e5.leaveAnimation ? e5.leaveAnimation : e.get(i6, "ios" === n8 ? a7 : d10);
    t9 !== sn && await H(e5, s11, e5.el, r17), e5.didDismiss.emit({ data: o8, role: t9 }), e5.didDismissShorthand?.emit({ data: o8, role: t9 }), (O.get(e5) || []).forEach(((n9) => n9.destroy())), O.delete(e5), e5.el.classList.add("overlay-hidden"), e5.el.style.removeProperty("pointer-events"), void 0 !== e5.el.lastFocus && (e5.el.lastFocus = void 0);
  } catch (n8) {
    h(`[${e5.el.tagName.toLowerCase()}] - `, n8);
  }
  return e5.el.remove(), s4(), true;
};
var Y2 = (n8) => n8.querySelector("ion-app") || n8.body;
var H = async (n8, e5, o8, t9) => {
  o8.classList.remove("overlay-hidden"), s4();
  const i6 = e5(n8.el, t9);
  n8.animated && e.getBoolean("animated", true) || i6.duration(0), n8.keyboardClose && i6.beforeAddWrite((() => {
    const n9 = o8.ownerDocument.activeElement;
    n9?.matches("input,ion-input, ion-textarea") && n9.blur();
  }));
  const a7 = O.get(n8) || [];
  return O.set(n8, [...a7, i6]), await i6.play(), true;
};
var Q = (n8, e5) => {
  let o8;
  const t9 = new Promise(((n9) => o8 = n9));
  return R(n8, e5, ((n9) => {
    o8(n9.detail);
  })), t9;
};
var R = (n8, e5, o8) => {
  const t9 = (i6) => {
    c(n8, e5, t9), o8(i6);
  };
  d3(n8, e5, t9);
};
var U = (n8) => "cancel" === n8 || n8 === an;
var X = (n8) => n8();
var nn2 = (n8, e5) => {
  if ("function" == typeof n8) return e.get("_zoneGate", X)((() => {
    try {
      return n8(e5);
    } catch (n9) {
      throw n9;
    }
  }));
};
var en = ["", "100%", "100vw", "100vh", "100dvw", "100dvh", "100svw", "100svh"];
var on = ["auto", "fit-content", "min-content", "max-content"];
var tn = (n8) => {
  const e5 = n8.trim().toLowerCase();
  return en.includes(e5) ? "fullscreen" : on.some(((n9) => e5.endsWith(n9))) ? "content" : "definite";
};
var an = "backdrop";
var sn = "gesture";
var dn = 39;
var rn = (n8) => {
  let e5, o8 = false;
  const t9 = r7(), i6 = (i7 = false) => {
    if (e5 && !i7) return { delegate: e5, inline: o8 };
    const { el: a7, hasController: s11, delegate: d10 } = n8;
    return o8 = null !== a7.parentNode && !s11, e5 = o8 ? d10 || t9 : d10, { inline: o8, delegate: e5 };
  };
  return { attachViewToDom: async (e6) => {
    const { delegate: o9 } = i6(true);
    if (o9) return await o9.attachViewToDom(n8.el, e6);
    const { hasController: t10 } = n8;
    if (t10 && void 0 !== e6) throw new Error("framework delegate is missing");
    return null;
  }, removeViewFromDom: () => {
    const { delegate: e6 } = i6();
    e6 && void 0 !== n8.el && e6.removeViewFromDom(n8.el.parentElement, n8.el);
  } };
};
var cn = () => {
  let n8;
  const e5 = () => {
    n8 && (n8(), n8 = void 0);
  };
  return { addClickListener: (o8, t9) => {
    e5();
    const i6 = void 0 !== t9 ? document.getElementById(t9) : null;
    i6 ? n8 = ((n9, e6) => {
      const o9 = () => {
        e6.present();
      };
      return n9.addEventListener("click", o9), () => {
        n9.removeEventListener("click", o9);
      };
    })(i6, o8) : d(`[${o8.tagName.toLowerCase()}] - A trigger element with the ID "${t9}" was not found in the DOM. The trigger element must be in the DOM when the "trigger" property is set on an overlay component.`, o8);
  }, removeClickListener: e5 };
};
var ln = "ion-disable-focus-trap";

// node_modules/@ionic/core/components/index.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */

// node_modules/@ionic/angular/dist/common/providers/platform.js
var Platform = class _Platform {
  doc;
  _readyPromise;
  win;
  /**
   * @hidden
   */
  backButton = new Subject();
  /**
   * The keyboardDidShow event emits when the
   * on-screen keyboard is presented.
   */
  keyboardDidShow = new Subject();
  /**
   * The keyboardDidHide event emits when the
   * on-screen keyboard is hidden.
   */
  keyboardDidHide = new Subject();
  /**
   * The pause event emits when the native platform puts the application
   * into the background, typically when the user switches to a different
   * application. This event would emit when a Cordova app is put into
   * the background, however, it would not fire on a standard web browser.
   */
  pause = new Subject();
  /**
   * The resume event emits when the native platform pulls the application
   * out from the background. This event would emit when a Cordova app comes
   * out from the background, however, it would not fire on a standard web browser.
   */
  resume = new Subject();
  /**
   * The resize event emits when the browser window has changed dimensions. This
   * could be from a browser window being physically resized, or from a device
   * changing orientation.
   */
  resize = new Subject();
  constructor(doc, zone) {
    this.doc = doc;
    zone.run(() => {
      this.win = doc.defaultView;
      this.backButton.subscribeWithPriority = function(priority, callback) {
        return this.subscribe((ev) => {
          return ev.register(priority, (processNextHandler) => zone.run(() => callback(processNextHandler)));
        });
      };
      proxyEvent(this.pause, doc, "pause", zone);
      proxyEvent(this.resume, doc, "resume", zone);
      proxyEvent(this.backButton, doc, "ionBackButton", zone);
      proxyEvent(this.resize, this.win, "resize", zone);
      proxyEvent(this.keyboardDidShow, this.win, "ionKeyboardDidShow", zone);
      proxyEvent(this.keyboardDidHide, this.win, "ionKeyboardDidHide", zone);
      let readyResolve;
      this._readyPromise = new Promise((res) => {
        readyResolve = res;
      });
      if (this.win?.["cordova"]) {
        doc.addEventListener("deviceready", () => {
          readyResolve("cordova");
        }, { once: true });
      } else {
        readyResolve("dom");
      }
    });
  }
  /**
   * @returns returns true/false based on platform.
   * @description
   * Depending on the platform the user is on, `is(platformName)` will
   * return `true` or `false`. Note that the same app can return `true`
   * for more than one platform name. For example, an app running from
   * an iPad would return `true` for the platform names: `mobile`,
   * `ios`, `ipad`, and `tablet`. Additionally, if the app was running
   * from Cordova then `cordova` would be true, and if it was running
   * from a web browser on the iPad then `mobileweb` would be `true`.
   *
   * ```
   * import { Platform } from 'ionic-angular';
   *
   * @Component({...})
   * export MyPage {
   *   constructor(public platform: Platform) {
   *     if (this.platform.is('ios')) {
   *       // This will only print when on iOS
   *       console.log('I am an iOS device!');
   *     }
   *   }
   * }
   * ```
   *
   * | Platform Name   | Description                        |
   * |-----------------|------------------------------------|
   * | android         | on a device running Android.       |
   * | capacitor       | on a device running Capacitor.     |
   * | cordova         | on a device running Cordova.       |
   * | ios             | on a device running iOS.           |
   * | ipad            | on an iPad device.                 |
   * | iphone          | on an iPhone device.               |
   * | phablet         | on a phablet device.               |
   * | tablet          | on a tablet device.                |
   * | electron        | in Electron on a desktop device.   |
   * | pwa             | as a PWA app.                      |
   * | mobile          | on a mobile device.                |
   * | mobileweb       | on a mobile device in a browser.   |
   * | desktop         | on a desktop device.               |
   * | hybrid          | is a cordova or capacitor app.     |
   *
   */
  is(platformName) {
    return d5(this.win, platformName);
  }
  /**
   * @returns the array of platforms
   * @description
   * Depending on what device you are on, `platforms` can return multiple values.
   * Each possible value is a hierarchy of platforms. For example, on an iPhone,
   * it would return `mobile`, `ios`, and `iphone`.
   *
   * ```
   * import { Platform } from 'ionic-angular';
   *
   * @Component({...})
   * export MyPage {
   *   constructor(public platform: Platform) {
   *     // This will print an array of the current platforms
   *     console.log(this.platform.platforms());
   *   }
   * }
   * ```
   */
  platforms() {
    return a3(this.win);
  }
  /**
   * Returns a promise when the platform is ready and native functionality
   * can be called. If the app is running from within a web browser, then
   * the promise will resolve when the DOM is ready. When the app is running
   * from an application engine such as Cordova, then the promise will
   * resolve when Cordova triggers the `deviceready` event.
   *
   * The resolved value is the `readySource`, which states which platform
   * ready was used. For example, when Cordova is ready, the resolved ready
   * source is `cordova`. The default ready source value will be `dom`. The
   * `readySource` is useful if different logic should run depending on the
   * platform the app is running from. For example, only Cordova can execute
   * the status bar plugin, so the web should not run status bar plugin logic.
   *
   * ```
   * import { Component } from '@angular/core';
   * import { Platform } from 'ionic-angular';
   *
   * @Component({...})
   * export MyApp {
   *   constructor(public platform: Platform) {
   *     this.platform.ready().then((readySource) => {
   *       console.log('Platform ready from', readySource);
   *       // Platform now ready, execute any required native code
   *     });
   *   }
   * }
   * ```
   */
  ready() {
    return this._readyPromise;
  }
  /**
   * Returns if this app is using right-to-left language direction or not.
   * We recommend the app's `index.html` file already has the correct `dir`
   * attribute value set, such as `<html dir="ltr">` or `<html dir="rtl">`.
   * [W3C: Structural markup and right-to-left text in HTML](http://www.w3.org/International/questions/qa-html-dir)
   */
  get isRTL() {
    return this.doc.dir === "rtl";
  }
  /**
   * Get the query string parameter
   */
  getQueryParam(key) {
    return readQueryParam(this.win.location.href, key);
  }
  /**
   * Returns `true` if the app is in landscape mode.
   */
  isLandscape() {
    return !this.isPortrait();
  }
  /**
   * Returns `true` if the app is in portrait mode.
   */
  isPortrait() {
    return this.win.matchMedia?.("(orientation: portrait)").matches;
  }
  testUserAgent(expression) {
    const nav = this.win.navigator;
    return !!(nav?.userAgent && nav.userAgent.indexOf(expression) >= 0);
  }
  /**
   * Get the current url.
   */
  url() {
    return this.win.location.href;
  }
  /**
   * Gets the width of the platform's viewport using `window.innerWidth`.
   */
  width() {
    return this.win.innerWidth;
  }
  /**
   * Gets the height of the platform's viewport using `window.innerHeight`.
   */
  height() {
    return this.win.innerHeight;
  }
  /** @nocollapse */
  static \u0275fac = function Platform_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Platform)(\u0275\u0275inject(DOCUMENT), \u0275\u0275inject(NgZone));
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _Platform,
    factory: _Platform.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Platform, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [DOCUMENT]
  }] }, { type: NgZone }], null);
})();
var readQueryParam = (url, key) => {
  key = key.replace(/[[\]\\]/g, "\\$&");
  const regex = new RegExp("[\\?&]" + key + "=([^&#]*)");
  const results = regex.exec(url);
  return results ? decodeURIComponent(results[1].replace(/\+/g, " ")) : null;
};
var proxyEvent = (emitter, el, eventName, zone) => {
  if (el) {
    el.addEventListener(eventName, (ev) => {
      zone.run(() => {
        const value = ev != null ? ev.detail : void 0;
        emitter.next(value);
      });
    });
  }
};

// node_modules/@ionic/angular/dist/common/providers/nav-controller.js
var NavController = class _NavController {
  location;
  serializer;
  router;
  topOutlet;
  direction = DEFAULT_DIRECTION;
  animated = DEFAULT_ANIMATED;
  animationBuilder;
  guessDirection = "forward";
  guessAnimation;
  lastNavId = -1;
  /**
   * Navigation ids of the history entries seen so far. `pop()` uses them to
   * tell whether the previous view is the entry directly behind.
   */
  historyEntries = [];
  /** Index of the current entry in `historyEntries`, or `-1` when unknown. */
  historyIndex = -1;
  /** How the navigation in progress changes history, applied on `NavigationEnd`. */
  pendingEntry;
  constructor(platform, location, serializer, router) {
    this.location = location;
    this.serializer = serializer;
    this.router = router;
    if (router) {
      router.events.subscribe((ev) => {
        if (ev instanceof NavigationStart) {
          const id = ev.restoredState ? ev.restoredState.navigationId : ev.id;
          this.guessDirection = this.guessAnimation = id < this.lastNavId ? "back" : "forward";
          this.lastNavId = this.guessDirection === "forward" ? ev.id : id;
          const fromPath = this.location.path();
          const fromTrackedEntry = this.isOnCurrentHistoryEntry();
          if (ev.navigationTrigger === "popstate") {
            this.pendingEntry = {
              id: ev.id,
              kind: "restore",
              fromPath,
              fromTrackedEntry,
              restoredId: ev.restoredState?.navigationId
            };
          } else if (ev.navigationTrigger === "hashchange") {
            this.pendingEntry = { id: void 0, kind: "unknown", fromPath, fromTrackedEntry };
          } else {
            const extras = router.getCurrentNavigation()?.extras ?? {};
            if (extras.skipLocationChange) {
              this.pendingEntry = { id: void 0, kind: "none", fromPath, fromTrackedEntry };
            } else {
              this.pendingEntry = {
                id: ev.id,
                kind: extras.replaceUrl ? "replace" : "push",
                fromPath,
                fromTrackedEntry
              };
            }
          }
        }
        if (ev instanceof NavigationEnd) {
          this.commitHistoryEntry(ev.id);
        }
        if (ev instanceof NavigationCancel || ev instanceof NavigationError) {
          this.direction = DEFAULT_DIRECTION;
          this.animated = DEFAULT_ANIMATED;
          this.animationBuilder = void 0;
          const pending = this.pendingEntry;
          if (ev instanceof NavigationError || pending?.kind === "restore" || !pending?.fromTrackedEntry || !this.isOnCurrentHistoryEntry()) {
            this.resetHistoryEntries();
          }
          this.pendingEntry = void 0;
        }
      });
    }
    platform.backButton.subscribeWithPriority(0, (processNextHandler) => {
      this.pop();
      processNextHandler();
    });
  }
  /**
   * This method uses Angular's [Router](https://angular.io/api/router/Router) under the hood,
   * it's equivalent to calling `this.router.navigateByUrl()`, but it's explicit about the **direction** of the transition.
   *
   * Going **forward** means that a new page is going to be pushed to the stack of the outlet (ion-router-outlet),
   * and that it will show a "forward" animation by default.
   *
   * Navigating forward can also be triggered in a declarative manner by using the `[routerDirection]` directive:
   *
   * ```html
   * <a routerLink="/path/to/page" routerDirection="forward">Link</a>
   * ```
   */
  navigateForward(url, options = {}) {
    this.setDirection("forward", options.animated, options.animationDirection, options.animation);
    return this.navigate(url, options);
  }
  /**
   * This method uses Angular's [Router](https://angular.io/api/router/Router) under the hood,
   * it's equivalent to calling:
   *
   * ```ts
   * this.navController.setDirection('back');
   * this.router.navigateByUrl(path);
   * ```
   *
   * Going **back** means that all the pages in the stack until the navigated page is found will be popped,
   * and that it will show a "back" animation by default.
   *
   * Navigating back can also be triggered in a declarative manner by using the `[routerDirection]` directive:
   *
   * ```html
   * <a routerLink="/path/to/page" routerDirection="back">Link</a>
   * ```
   */
  navigateBack(url, options = {}) {
    this.setDirection("back", options.animated, options.animationDirection, options.animation);
    return this.navigate(url, options);
  }
  /**
   * This method uses Angular's [Router](https://angular.io/api/router/Router) under the hood,
   * it's equivalent to calling:
   *
   * ```ts
   * this.navController.setDirection('root');
   * this.router.navigateByUrl(path);
   * ```
   *
   * Going **root** means that all existing pages in the stack will be removed,
   * and the navigated page will become the single page in the stack.
   *
   * Navigating root can also be triggered in a declarative manner by using the `[routerDirection]` directive:
   *
   * ```html
   * <a routerLink="/path/to/page" routerDirection="root">Link</a>
   * ```
   */
  navigateRoot(url, options = {}) {
    this.setDirection("root", options.animated, options.animationDirection, options.animation);
    return this.navigate(url, options);
  }
  /**
   * Same as [Location](https://angular.io/api/common/Location)'s back() method.
   * It will use the standard `window.history.back()` under the hood, but featuring a `back` animation
   * by default.
   */
  back(options = { animated: true, animationDirection: "back" }) {
    this.setDirection("back", options.animated, options.animationDirection, options.animation);
    return this.location.back();
  }
  /**
   * This methods goes back in the context of Ionic's stack navigation.
   *
   * It recursively finds the top active `ion-router-outlet` and calls `pop()`.
   * This is the recommended way to go back when you are using `ion-router-outlet`.
   *
   * Resolves to `true` if it was able to pop.
   */
  async pop() {
    let outlet = this.topOutlet;
    while (outlet) {
      if (await outlet.pop()) {
        return true;
      } else {
        outlet = outlet.parentOutlet;
      }
    }
    return false;
  }
  /**
   * This methods specifies the direction of the next navigation performed by the Angular router.
   *
   * `setDirection()` does not trigger any transition, it just sets some flags to be consumed by `ion-router-outlet`.
   *
   * It's recommended to use `navigateForward()`, `navigateBack()` and `navigateRoot()` instead of `setDirection()`.
   */
  setDirection(direction, animated, animationDirection, animationBuilder) {
    this.direction = direction;
    this.animated = getAnimation(direction, animated, animationDirection);
    this.animationBuilder = animationBuilder;
  }
  /**
   * @internal
   * Goes back one history entry with a `back` transition and resolves
   * once the router has handled it.
   */
  backInHistory(animationBuilder) {
    const settled = new Promise((resolve) => {
      const sub = this.router.events.subscribe((ev) => {
        if (ev instanceof NavigationSkipped) {
          this.consumeTransition();
        }
        if (ev instanceof NavigationEnd || ev instanceof NavigationCancel || ev instanceof NavigationError || ev instanceof NavigationSkipped) {
          sub.unsubscribe();
          resolve();
        }
      });
    });
    this.back({ animation: animationBuilder });
    return settled;
  }
  /**
   * @internal
   * The id of the history entry the navigation in progress shows,
   * recorded on the view it activates.
   */
  getPendingHistoryEntryId() {
    return this.pendingEntry ? this.pendingEntry.id : this.router?.getCurrentNavigation()?.id;
  }
  /**
   * @internal
   * The id of the history entry currently shown, if known.
   */
  getCurrentHistoryEntryId() {
    return this.historyIndex >= 0 ? this.historyEntries[this.historyIndex] : void 0;
  }
  /**
   * @internal
   * Whether the given history entry is the one directly behind
   * the current entry, so going back in history lands on it.
   */
  isPreviousHistoryEntry(entryId) {
    return entryId !== void 0 && this.historyIndex > 0 && this.isOnCurrentHistoryEntry() && this.historyEntries[this.historyIndex - 1] === entryId;
  }
  /**
   * Entries added outside the router, like with `Location.go()`, aren't
   * tracked, so check the browser is on the tracked entry.
   */
  isOnCurrentHistoryEntry() {
    const currentId = this.location.getState()?.navigationId;
    return this.historyIndex >= 0 && currentId === this.historyEntries[this.historyIndex];
  }
  commitHistoryEntry(navigationId) {
    const pending = this.pendingEntry;
    this.pendingEntry = void 0;
    if (pending?.kind === "none") {
      return;
    }
    let index = -1;
    if (pending?.kind === "restore" && pending.restoredId !== void 0) {
      index = this.historyEntries.indexOf(pending.restoredId);
    } else if ((pending?.kind === "push" || pending?.kind === "replace") && pending.fromTrackedEntry) {
      index = this.historyIndex;
    }
    if (pending === void 0 || pending.kind === "unknown" || index < 0) {
      this.historyEntries = [navigationId];
      this.historyIndex = 0;
      return;
    }
    const replaced = pending.kind !== "push" || this.location.path(true) === pending.fromPath;
    if (!replaced) {
      index++;
      this.historyEntries.length = index;
    }
    this.historyEntries[index] = navigationId;
    this.historyIndex = index;
  }
  resetHistoryEntries() {
    this.historyEntries = [];
    this.historyIndex = -1;
  }
  /**
   * @internal
   */
  setTopOutlet(outlet) {
    this.topOutlet = outlet;
  }
  /**
   * @internal
   */
  consumeTransition() {
    let direction = "root";
    let animation;
    const animationBuilder = this.animationBuilder;
    if (this.direction === "auto") {
      direction = this.guessDirection;
      animation = this.guessAnimation;
    } else {
      animation = this.animated;
      direction = this.direction;
    }
    this.direction = DEFAULT_DIRECTION;
    this.animated = DEFAULT_ANIMATED;
    this.animationBuilder = void 0;
    return {
      direction,
      animation,
      animationBuilder
    };
  }
  navigate(url, options) {
    if (Array.isArray(url)) {
      return this.router.navigate(url, options);
    } else {
      const urlTree = this.serializer.parse(url.toString());
      if (options.queryParams !== void 0) {
        urlTree.queryParams = __spreadValues({}, options.queryParams);
      }
      if (options.fragment !== void 0) {
        urlTree.fragment = options.fragment;
      }
      return this.router.navigateByUrl(urlTree, options);
    }
  }
  /** @nocollapse */
  static \u0275fac = function NavController_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NavController)(\u0275\u0275inject(Platform), \u0275\u0275inject(Location), \u0275\u0275inject(UrlSerializer), \u0275\u0275inject(Router, 8));
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _NavController,
    factory: _NavController.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavController, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: Platform }, { type: Location }, { type: UrlSerializer }, { type: Router, decorators: [{
    type: Optional
  }] }], null);
})();
var getAnimation = (direction, animated, animationDirection) => {
  if (animated === false) {
    return void 0;
  }
  if (animationDirection !== void 0) {
    return animationDirection;
  }
  if (direction === "forward" || direction === "back") {
    return direction;
  } else if (direction === "root" && animated === true) {
    return "forward";
  }
  return void 0;
};
var DEFAULT_DIRECTION = "auto";
var DEFAULT_ANIMATED = void 0;

// node_modules/@ionic/angular/dist/common/providers/config.js
var Config = class _Config {
  get(key, fallback) {
    const c11 = getConfig();
    if (c11) {
      return c11.get(key, fallback);
    }
    return null;
  }
  getBoolean(key, fallback) {
    const c11 = getConfig();
    if (c11) {
      return c11.getBoolean(key, fallback);
    }
    return false;
  }
  getNumber(key, fallback) {
    const c11 = getConfig();
    if (c11) {
      return c11.getNumber(key, fallback);
    }
    return 0;
  }
  /** @nocollapse */
  static \u0275fac = function Config_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Config)();
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _Config,
    factory: _Config.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Config, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var ConfigToken = new InjectionToken("USERCONFIG");
var getConfig = () => {
  if (typeof window !== "undefined") {
    const Ionic = window.Ionic;
    if (Ionic?.config) {
      return Ionic.config;
    }
  }
  return null;
};

// node_modules/@ionic/angular/dist/common/directives/navigation/nav-params.js
var NavParams = class {
  data;
  constructor(data = {}) {
    this.data = data;
    console.warn(`[Ionic Warning]: NavParams has been deprecated in favor of using Angular's input API. Developers should migrate to either the @Input decorator or the Signals-based input API.`);
  }
  /**
   * Get the value of a nav-parameter for the current view
   *
   * ```ts
   * import { NavParams } from 'ionic-angular';
   *
   * export class MyClass{
   *  constructor(public navParams: NavParams){
   *    // userParams is an object we have in our nav-parameters
   *    this.navParams.get('userParams');
   *  }
   * }
   * ```
   *
   * @param param Which param you want to look up
   */
  get(param) {
    return this.data[param];
  }
};

// node_modules/@ionic/angular/dist/common/providers/angular-delegate.js
var IonModalToken = new InjectionToken("IonModalToken");
var AngularDelegate = class _AngularDelegate {
  zone = inject(NgZone);
  applicationRef = inject(ApplicationRef);
  config = inject(ConfigToken);
  create(environmentInjector, injector, elementReferenceKey, customInjector) {
    return new AngularFrameworkDelegate(environmentInjector, injector, this.applicationRef, this.zone, elementReferenceKey, this.config.useSetInputAPI ?? false, customInjector);
  }
  /** @nocollapse */
  static \u0275fac = function AngularDelegate_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AngularDelegate)();
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _AngularDelegate,
    factory: _AngularDelegate.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AngularDelegate, [{
    type: Injectable
  }], null, null);
})();
var AngularFrameworkDelegate = class {
  environmentInjector;
  injector;
  applicationRef;
  zone;
  elementReferenceKey;
  enableSignalsSupport;
  customInjector;
  elRefMap = /* @__PURE__ */ new WeakMap();
  elEventsMap = /* @__PURE__ */ new WeakMap();
  constructor(environmentInjector, injector, applicationRef, zone, elementReferenceKey, enableSignalsSupport, customInjector) {
    this.environmentInjector = environmentInjector;
    this.injector = injector;
    this.applicationRef = applicationRef;
    this.zone = zone;
    this.elementReferenceKey = elementReferenceKey;
    this.enableSignalsSupport = enableSignalsSupport;
    this.customInjector = customInjector;
  }
  attachViewToDom(container, component, params, cssClasses) {
    return this.zone.run(() => {
      return new Promise((resolve) => {
        const componentProps = __spreadValues({}, params);
        if (this.elementReferenceKey !== void 0) {
          componentProps[this.elementReferenceKey] = container;
        }
        const el = attachView(this.zone, this.environmentInjector, this.injector, this.applicationRef, this.elRefMap, this.elEventsMap, container, component, componentProps, cssClasses, this.elementReferenceKey, this.enableSignalsSupport, this.customInjector);
        resolve(el);
      });
    });
  }
  removeViewFromDom(_container, component) {
    return this.zone.run(() => {
      return new Promise((resolve) => {
        const componentRef = this.elRefMap.get(component);
        if (componentRef) {
          componentRef.destroy();
          this.elRefMap.delete(component);
          const unbindEvents = this.elEventsMap.get(component);
          if (unbindEvents) {
            unbindEvents();
            this.elEventsMap.delete(component);
          }
        }
        resolve();
      });
    });
  }
};
var attachView = (zone, environmentInjector, injector, applicationRef, elRefMap, elEventsMap, container, component, params, cssClasses, elementReferenceKey, enableSignalsSupport, customInjector) => {
  const providers = getProviders(params);
  if (container.tagName.toLowerCase() === "ion-modal") {
    providers.push({
      provide: IonModalToken,
      useValue: container
    });
  }
  const childInjector = Injector.create({
    providers,
    parent: customInjector ?? injector
  });
  const componentRef = createComponent(component, {
    environmentInjector,
    elementInjector: childInjector
  });
  const instance = componentRef.instance;
  const hostElement = componentRef.location.nativeElement;
  if (params) {
    if (elementReferenceKey && instance[elementReferenceKey] !== void 0) {
      console.error(`[Ionic Error]: ${elementReferenceKey} is a reserved property when using ${container.tagName.toLowerCase()}. Rename or remove the "${elementReferenceKey}" property from ${component.name}.`);
    }
    if (enableSignalsSupport === true && componentRef.setInput !== void 0) {
      const _a = params, { modal, popover } = _a, otherParams = __objRest(_a, ["modal", "popover"]);
      for (const key in otherParams) {
        componentRef.setInput(key, otherParams[key]);
      }
      if (modal !== void 0) {
        Object.assign(instance, { modal });
      }
      if (popover !== void 0) {
        Object.assign(instance, { popover });
      }
    } else {
      Object.assign(instance, params);
    }
  }
  if (cssClasses) {
    for (const cssClass of cssClasses) {
      hostElement.classList.add(cssClass);
    }
  }
  const unbindEvents = bindLifecycleEvents(zone, componentRef.changeDetectorRef, instance, hostElement);
  container.appendChild(hostElement);
  applicationRef.attachView(componentRef.hostView);
  componentRef.changeDetectorRef.detectChanges();
  elRefMap.set(hostElement, componentRef);
  elEventsMap.set(hostElement, unbindEvents);
  return hostElement;
};
var LIFECYCLES = [
  t,
  r3,
  s3,
  c2,
  l3
];
var bindLifecycleEvents = (zone, changeDetectorRef, instance, element) => {
  return zone.run(() => {
    const unregisters = LIFECYCLES.filter((eventName) => typeof instance[eventName] === "function").map((eventName) => {
      const handler = (ev) => {
        instance[eventName](ev.detail);
        changeDetectorRef.markForCheck();
      };
      element.addEventListener(eventName, handler);
      return () => element.removeEventListener(eventName, handler);
    });
    return () => unregisters.forEach((fn) => fn());
  });
};
var NavParamsToken = new InjectionToken("NavParamsToken");
var getProviders = (params) => {
  return [
    {
      provide: NavParamsToken,
      useValue: params
    },
    {
      provide: NavParams,
      useFactory: provideNavParamsInjectable,
      deps: [NavParamsToken]
    }
  ];
};
var provideNavParamsInjectable = (params) => {
  return new NavParams(params);
};

// node_modules/@ionic/angular/dist/common/directives/navigation/stack-utils.js
var insertView = (views, view, direction) => {
  if (direction === "root") {
    return setRoot(views, view);
  } else if (direction === "forward") {
    return setForward(views, view);
  } else {
    return setBack(views, view);
  }
};
var setRoot = (views, view) => {
  views = views.filter((v9) => v9.stackId !== view.stackId);
  views.push(view);
  return views;
};
var setForward = (views, view) => {
  const index = views.indexOf(view);
  if (index >= 0) {
    views = views.filter((v9) => v9.stackId !== view.stackId || v9.id <= view.id);
  } else {
    views.push(view);
  }
  return views;
};
var setBack = (views, view) => {
  const index = views.indexOf(view);
  if (index >= 0) {
    return views.filter((v9) => v9.stackId !== view.stackId || v9.id <= view.id);
  } else {
    return setRoot(views, view);
  }
};
var hasNavigationGuards = (leaving, entering) => {
  const subtree = (route) => [route, ...route.children.flatMap(subtree)];
  const isSameRoute = (a7, b6) => a7.routeConfig === b6.routeConfig && JSON.stringify(a7.snapshot.params) === JSON.stringify(b6.snapshot.params);
  const leavingPath = leaving.pathFromRoot;
  const enteringPath = entering.pathFromRoot;
  let shared = 0;
  while (shared < leavingPath.length - 1 && shared < enteringPath.length - 1 && isSameRoute(leavingPath[shared], enteringPath[shared])) {
    shared++;
  }
  const deactivated = [...leavingPath.slice(shared, -1), ...subtree(leaving)];
  const activated = [...enteringPath.slice(shared, -1), ...subtree(entering)];
  const matched = [...enteringPath.slice(0, -1), ...subtree(entering)];
  return deactivated.some(runsDeactivateGuard) || activated.some(runsActivateGuardOrResolver) || matched.some(runsOnEveryMatch);
};
var hasResolvers = (config) => Object.keys(config.resolve ?? {}).length > 0 || config.title !== void 0 && typeof config.title !== "string";
var runsDeactivateGuard = ({ routeConfig }) => !!routeConfig?.canDeactivate?.length;
var runsActivateGuardOrResolver = ({ routeConfig }) => !!routeConfig && (!!routeConfig.canActivate?.length || hasResolvers(routeConfig));
var runsOnEveryMatch = ({ routeConfig }) => !!routeConfig && (!!routeConfig.canMatch?.length || !!routeConfig.canActivateChild?.length || routeConfig.runGuardsAndResolvers !== void 0 && routeConfig.runGuardsAndResolvers !== "paramsChange" && (!!routeConfig.canActivate?.length || !!routeConfig.canDeactivate?.length || hasResolvers(routeConfig)));
var getUrl = (router, activatedRoute) => {
  const urlTree = router.createUrlTree(["."], { relativeTo: activatedRoute });
  return router.serializeUrl(urlTree);
};
var isTabSwitch = (enteringView, leavingView) => {
  if (!leavingView) {
    return true;
  }
  return enteringView.stackId !== leavingView.stackId;
};
var computeStackId = (prefixUrl, url) => {
  if (!prefixUrl) {
    return void 0;
  }
  const segments = toSegments(url);
  for (let i6 = 0; i6 < segments.length; i6++) {
    if (i6 >= prefixUrl.length) {
      return segments[i6];
    }
    if (segments[i6] !== prefixUrl[i6]) {
      return void 0;
    }
  }
  return void 0;
};
var toSegments = (path) => {
  return path.split("/").map((s11) => s11.trim()).filter((s11) => s11 !== "");
};
var destroyView = (view) => {
  if (view) {
    view.ref.destroy();
    view.unlistenEvents();
  }
};

// node_modules/@ionic/angular/dist/common/directives/navigation/stack-controller.js
var StackController = class {
  containerEl;
  router;
  navCtrl;
  zone;
  location;
  views = [];
  runningTask;
  historyPop;
  skipTransition = false;
  tabsPrefix;
  activeView;
  nextId = 0;
  constructor(tabsPrefix, containerEl, router, navCtrl, zone, location) {
    this.containerEl = containerEl;
    this.router = router;
    this.navCtrl = navCtrl;
    this.zone = zone;
    this.location = location;
    this.tabsPrefix = tabsPrefix !== void 0 ? toSegments(tabsPrefix) : void 0;
  }
  createView(ref, activatedRoute) {
    const url = getUrl(this.router, activatedRoute);
    const element = ref?.location?.nativeElement;
    const unlistenEvents = bindLifecycleEvents(this.zone, ref.changeDetectorRef, ref.instance, element);
    return {
      id: this.nextId++,
      stackId: computeStackId(this.tabsPrefix, url),
      unlistenEvents,
      element,
      ref,
      url,
      activatedRoute
    };
  }
  getExistingView(activatedRoute) {
    const activatedUrlKey = getUrl(this.router, activatedRoute);
    const view = this.views.find((vw) => vw.url === activatedUrlKey);
    if (view) {
      view.ref.changeDetectorRef.reattach();
    }
    return view;
  }
  setActive(enteringView) {
    const consumeResult = this.navCtrl.consumeTransition();
    let { direction, animation, animationBuilder } = consumeResult;
    const leavingView = this.activeView;
    const tabSwitch = isTabSwitch(enteringView, leavingView);
    if (tabSwitch) {
      direction = "back";
      animation = void 0;
    }
    const viewsSnapshot = this.views.slice();
    let currentNavigation;
    const router = this.router;
    if (router.getCurrentNavigation) {
      currentNavigation = router.getCurrentNavigation();
    } else if (router.navigations?.value) {
      currentNavigation = router.navigations.value;
    }
    if (currentNavigation?.extras?.replaceUrl && currentNavigation.trigger !== "popstate") {
      if (this.views.length > 0) {
        this.views.splice(-1, 1);
      }
    }
    if (leavingView) {
      const showsOwnEntry = leavingView.historyEntryId !== void 0 && getUrl(this.router, leavingView.activatedRoute) === leavingView.url;
      leavingView.historyEntryId = showsOwnEntry ? this.navCtrl.getCurrentHistoryEntryId() : void 0;
    }
    enteringView.historyEntryId = this.navCtrl.getPendingHistoryEntryId();
    const reused = this.views.includes(enteringView);
    const views = this.insertView(enteringView, direction);
    if (!reused) {
      enteringView.ref.changeDetectorRef.detectChanges();
    }
    const customAnimation = enteringView.animationBuilder;
    if (animationBuilder === void 0 && direction === "back" && !tabSwitch && customAnimation !== void 0) {
      animationBuilder = customAnimation;
    }
    if (leavingView) {
      leavingView.animationBuilder = animationBuilder;
    }
    return this.zone.runOutsideAngular(() => {
      return this.wait(() => {
        if (leavingView) {
          leavingView.ref.changeDetectorRef.detach();
        }
        enteringView.ref.changeDetectorRef.reattach();
        return this.transition(enteringView, leavingView, animation, this.canGoBack(1), false, animationBuilder).then(() => cleanupAsync(enteringView, views, viewsSnapshot, this.location, this.zone)).then(() => ({
          enteringView,
          direction,
          animation,
          tabSwitch
        }));
      });
    });
  }
  canGoBack(deep, stackId = this.getActiveStackId()) {
    return this.getStack(stackId).length > deep;
  }
  pop(deep, stackId = this.getActiveStackId()) {
    return this.zone.run(() => {
      if (deep === 1 && this.historyPop) {
        return this.historyPop;
      }
      const views = this.getStack(stackId);
      if (views.length <= deep) {
        return Promise.resolve(false);
      }
      const view = views[views.length - deep - 1];
      let url = view.url;
      const viewSavedData = view.savedData;
      if (viewSavedData) {
        const primaryOutlet = viewSavedData.get("primary");
        if (primaryOutlet?.route?._routerState?.snapshot.url) {
          url = primaryOutlet.route._routerState.snapshot.url;
        }
      }
      const { animationBuilder } = this.navCtrl.consumeTransition();
      const leavingView = views[views.length - 1];
      const navigateBack = () => this.navCtrl.navigateBack(url, __spreadProps(__spreadValues({}, view.savedExtras), { animation: animationBuilder })).then(() => true);
      if (deep === 1 && this.navCtrl.isPreviousHistoryEntry(view.historyEntryId) && !hasNavigationGuards(leavingView.activatedRoute, view.activatedRoute)) {
        return this.popInHistory(animationBuilder, navigateBack);
      }
      return navigateBack();
    });
  }
  /**
   * The router handles `location.back()` only after the current task ends, so
   * a navigation in progress or started in the same task, like a `routerLink`
   * on the same button, would win over it. Navigate by URL in that case.
   */
  popInHistory(animationBuilder, navigateBack) {
    let otherNavigationStarted = this.router.getCurrentNavigation() !== null;
    const sub = this.router.events.subscribe((ev) => {
      if (ev instanceof NavigationStart) {
        otherNavigationStarted = true;
      }
    });
    this.historyPop = new Promise((resolve) => {
      setTimeout(() => {
        sub.unsubscribe();
        this.zone.run(() => {
          const navigation = otherNavigationStarted ? navigateBack() : this.navCtrl.backInHistory(animationBuilder).then(() => true);
          resolve(navigation);
        });
      });
    }).finally(() => {
      this.historyPop = void 0;
    });
    return this.historyPop;
  }
  startBackTransition() {
    const leavingView = this.activeView;
    if (leavingView) {
      const views = this.getStack(leavingView.stackId);
      const enteringView = views[views.length - 2];
      const customAnimation = enteringView.animationBuilder;
      return this.wait(() => {
        return this.transition(
          enteringView,
          // entering view
          leavingView,
          // leaving view
          "back",
          this.canGoBack(2),
          true,
          customAnimation
        );
      });
    }
    return Promise.resolve();
  }
  endBackTransition(shouldComplete) {
    if (shouldComplete) {
      this.skipTransition = true;
      this.pop(1);
    } else if (this.activeView) {
      cleanup(this.activeView, this.views, this.views, this.location, this.zone);
    }
  }
  getLastUrl(stackId) {
    const views = this.getStack(stackId);
    return views.length > 0 ? views[views.length - 1] : void 0;
  }
  /**
   * @internal
   */
  getRootUrl(stackId) {
    const views = this.getStack(stackId);
    return views.length > 0 ? views[0] : void 0;
  }
  getActiveStackId() {
    return this.activeView ? this.activeView.stackId : void 0;
  }
  /**
   * @internal
   */
  getActiveView() {
    return this.activeView;
  }
  hasRunningTask() {
    return this.runningTask !== void 0;
  }
  destroy() {
    this.containerEl = void 0;
    this.views.forEach(destroyView);
    this.activeView = void 0;
    this.views = [];
  }
  getStack(stackId) {
    return this.views.filter((v9) => v9.stackId === stackId);
  }
  insertView(enteringView, direction) {
    this.activeView = enteringView;
    this.views = insertView(this.views, enteringView, direction);
    return this.views.slice();
  }
  transition(enteringView, leavingView, direction, showGoBack, progressAnimation, animationBuilder) {
    if (this.skipTransition) {
      this.skipTransition = false;
      return Promise.resolve(false);
    }
    if (leavingView === enteringView) {
      return Promise.resolve(false);
    }
    const enteringEl = enteringView ? enteringView.element : void 0;
    const leavingEl = leavingView ? leavingView.element : void 0;
    const containerEl = this.containerEl;
    if (enteringEl && enteringEl !== leavingEl) {
      enteringEl.classList.add("ion-page");
      enteringEl.classList.add("ion-page-invisible");
      if (containerEl?.commit) {
        return containerEl.commit(enteringEl, leavingEl, {
          duration: direction === void 0 ? 0 : void 0,
          direction,
          showGoBack,
          progressAnimation,
          animationBuilder
        });
      }
    }
    return Promise.resolve(false);
  }
  async wait(task) {
    if (this.runningTask !== void 0) {
      await this.runningTask;
      this.runningTask = void 0;
    }
    const promise = this.runningTask = task();
    promise.finally(() => this.runningTask = void 0);
    return promise;
  }
};
var cleanupAsync = (activeRoute, views, viewsSnapshot, location, zone) => {
  if (typeof requestAnimationFrame === "function") {
    return new Promise((resolve) => {
      requestAnimationFrame(() => {
        cleanup(activeRoute, views, viewsSnapshot, location, zone);
        resolve();
      });
    });
  }
  return Promise.resolve();
};
var cleanup = (activeRoute, views, viewsSnapshot, location, zone) => {
  zone.run(() => viewsSnapshot.filter((view) => !views.includes(view)).forEach(destroyView));
  views.forEach((view) => {
    const locationWithoutParams = location.path().split("?")[0];
    const locationWithoutFragment = locationWithoutParams.split("#")[0];
    if (view !== activeRoute && view.url !== locationWithoutFragment) {
      const element = view.element;
      element.setAttribute("aria-hidden", "true");
      element.classList.add("ion-page-hidden");
      view.ref.changeDetectorRef.detach();
    }
  });
};

// node_modules/@ionic/angular/dist/common/directives/navigation/router-outlet.js
var blockRepeatLeave = (pageEl) => {
  const block = (ev) => ev.stopImmediatePropagation();
  const unblock = () => {
    pageEl.removeEventListener(s3, block, true);
    pageEl.removeEventListener(c2, block, true);
  };
  pageEl.addEventListener(s3, block, true);
  pageEl.addEventListener(c2, block, true);
  pageEl.addEventListener(r3, unblock, { capture: true, once: true });
};
var IonRouterOutlet = class _IonRouterOutlet {
  parentOutlet;
  nativeEl;
  activatedView = null;
  tabsPrefix;
  _swipeGesture;
  stackCtrl;
  // Maintain map of activated route proxies for each component instance
  proxyMap = /* @__PURE__ */ new WeakMap();
  // Keep the latest activated route in a subject for the proxy routes to switch map to
  currentActivatedRoute$ = new BehaviorSubject(null);
  activated = null;
  unbindParentLifecycle;
  /** @internal */
  get activatedComponentRef() {
    return this.activated;
  }
  _activatedRoute = null;
  /**
   * The name of the outlet
   */
  name = PRIMARY_OUTLET;
  /** @internal */
  stackWillChange = new EventEmitter();
  /** @internal */
  stackDidChange = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-rename
  activateEvents = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-rename
  deactivateEvents = new EventEmitter();
  parentContexts = inject(ChildrenOutletContexts);
  location = inject(ViewContainerRef);
  environmentInjector = inject(EnvironmentInjector);
  inputBinder = inject(INPUT_BINDER, { optional: true });
  /** @nodoc */
  supportsBindingToComponentInputs = true;
  // Ionic providers
  config = inject(Config);
  navCtrl = inject(NavController);
  set animation(animation) {
    this.nativeEl.animation = animation;
  }
  set animated(animated) {
    this.nativeEl.animated = animated;
  }
  set swipeGesture(swipe) {
    this._swipeGesture = swipe;
    this.nativeEl.swipeHandler = swipe ? {
      canStart: () => this.stackCtrl.canGoBack(1) && !this.stackCtrl.hasRunningTask(),
      onStart: () => this.stackCtrl.startBackTransition(),
      onEnd: (shouldContinue) => this.stackCtrl.endBackTransition(shouldContinue)
    } : void 0;
    this.nativeEl.swipeGesture = swipe;
  }
  constructor(name, tabs, commonLocation, elementRef, router, zone, activatedRoute, parentOutlet) {
    this.parentOutlet = parentOutlet;
    this.nativeEl = elementRef.nativeElement;
    this.name = name || PRIMARY_OUTLET;
    this.tabsPrefix = tabs === "true" ? getUrl(router, activatedRoute) : void 0;
    this.stackCtrl = new StackController(this.tabsPrefix, this.nativeEl, router, this.navCtrl, zone, commonLocation);
    this.parentContexts.onChildOutletCreated(this.name, this);
  }
  ngOnDestroy() {
    this.unbindParentLifecycle?.();
    this.stackCtrl.destroy();
    this.inputBinder?.unsubscribeFromRouteData(this);
  }
  getContext() {
    return this.parentContexts.getContext(this.name);
  }
  ngOnInit() {
    this.initializeOutletWithName();
    this.bindParentLifecycle();
  }
  // Note: Ionic deviates from the Angular Router implementation here
  initializeOutletWithName() {
    if (!this.activated) {
      const context = this.getContext();
      if (context?.route) {
        this.activateWith(context.route, context.injector);
      }
    }
    new Promise((resolve) => n(this.nativeEl, resolve)).then(() => {
      if (this._swipeGesture === void 0) {
        this.swipeGesture = this.config.getBoolean("swipeBackEnabled", this.nativeEl.mode === "ios");
      }
    });
  }
  /**
   * Core doesn't bubble lifecycle events, so forward the ones on the page
   * hosting this outlet (such as a page containing `ion-tabs`) to the page
   * active in this outlet. Enter events only go to a page that left with the
   * parent page.
   */
  bindParentLifecycle() {
    const parentPageEl = this.getParentPageElement();
    if (!parentPageEl) {
      return;
    }
    let leftWithParent;
    let parentEventType;
    let activeViewReceived = false;
    const onParentEventStart = (ev) => {
      if (ev.target === parentPageEl) {
        parentEventType = ev.type;
        activeViewReceived = false;
      }
    };
    const onOutletEvent = (ev) => {
      if (ev.type === parentEventType && ev.target === this.stackCtrl.getActiveView()?.element) {
        activeViewReceived = true;
      }
    };
    const forward = (ev) => {
      const alreadyReceived = activeViewReceived;
      parentEventType = void 0;
      activeViewReceived = false;
      const activeView = this.stackCtrl.getActiveView();
      if (!activeView) {
        return;
      }
      const isEnter = ev.type === t || ev.type === r3;
      if (isEnter && activeView !== leftWithParent) {
        return;
      }
      if (!alreadyReceived) {
        activeView.element.dispatchEvent(new CustomEvent(ev.type, { bubbles: false, cancelable: false }));
      }
      if (ev.type === c2) {
        leftWithParent = activeView;
        blockRepeatLeave(activeView.element);
      } else if (ev.type === r3) {
        leftWithParent = void 0;
      }
    };
    const events = [t, r3, s3, c2];
    events.forEach((eventName) => {
      parentPageEl.addEventListener(eventName, onParentEventStart, true);
      parentPageEl.addEventListener(eventName, forward);
      this.nativeEl.addEventListener(eventName, onOutletEvent, true);
    });
    this.unbindParentLifecycle = () => {
      events.forEach((eventName) => {
        parentPageEl.removeEventListener(eventName, onParentEventStart, true);
        parentPageEl.removeEventListener(eventName, forward);
        this.nativeEl.removeEventListener(eventName, onOutletEvent, true);
      });
    };
  }
  /**
   * The page in the parent outlet that contains this outlet, if any.
   */
  getParentPageElement() {
    const parentOutletEl = this.parentOutlet?.nativeEl;
    if (!parentOutletEl) {
      return void 0;
    }
    let el = this.nativeEl;
    while (el && el.parentElement !== parentOutletEl) {
      el = el.parentElement;
    }
    return el ?? void 0;
  }
  get isActivated() {
    return !!this.activated;
  }
  get component() {
    if (!this.activated) {
      throw new Error("Outlet is not activated");
    }
    return this.activated.instance;
  }
  get activatedRoute() {
    if (!this.activated) {
      throw new Error("Outlet is not activated");
    }
    return this._activatedRoute;
  }
  get activatedRouteData() {
    if (this._activatedRoute) {
      return this._activatedRoute.snapshot.data;
    }
    return {};
  }
  /**
   * Called when the `RouteReuseStrategy` instructs to detach the subtree
   */
  detach() {
    throw new Error("incompatible reuse strategy");
  }
  /**
   * Called when the `RouteReuseStrategy` instructs to re-attach a previously detached subtree
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  attach(_ref, _activatedRoute) {
    throw new Error("incompatible reuse strategy");
  }
  deactivate() {
    if (this.activated) {
      if (this.activatedView) {
        const context = this.getContext();
        this.activatedView.savedData = new Map(context.children.contexts);
        const primaryOutlet = this.activatedView.savedData.get("primary");
        if (primaryOutlet && context.route) {
          primaryOutlet.route = __spreadValues({}, context.route);
        }
        this.activatedView.savedExtras = {};
        if (context.route) {
          const contextSnapshot = context.route.snapshot;
          this.activatedView.savedExtras.queryParams = contextSnapshot.queryParams;
          this.activatedView.savedExtras.fragment = contextSnapshot.fragment;
        }
      }
      const c11 = this.component;
      this.activatedView = null;
      this.activated = null;
      this._activatedRoute = null;
      this.deactivateEvents.emit(c11);
    }
  }
  activateWith(activatedRoute, environmentInjector) {
    if (this.isActivated) {
      throw new Error("Cannot activate an already activated outlet");
    }
    this._activatedRoute = activatedRoute;
    let cmpRef;
    let enteringView = this.stackCtrl.getExistingView(activatedRoute);
    if (enteringView) {
      cmpRef = this.activated = enteringView.ref;
      const saved = enteringView.savedData;
      if (saved) {
        const context = this.getContext();
        context.children.contexts = saved;
      }
      this.updateActivatedRouteProxy(cmpRef.instance, activatedRoute);
      enteringView.activatedRoute = activatedRoute;
    } else {
      const snapshot = activatedRoute._futureSnapshot;
      const childContexts = this.parentContexts.getOrCreateContext(this.name).children;
      const component$ = new BehaviorSubject(null);
      const activatedRouteProxy = this.createActivatedRouteProxy(component$, activatedRoute);
      const injector = new OutletInjector(activatedRouteProxy, childContexts, this.location.injector);
      const component = snapshot.routeConfig.component ?? snapshot.component;
      cmpRef = this.activated = this.outletContent.createComponent(component, {
        index: this.outletContent.length,
        injector,
        environmentInjector: environmentInjector ?? this.environmentInjector
      });
      component$.next(cmpRef.instance);
      enteringView = this.stackCtrl.createView(this.activated, activatedRoute);
      this.proxyMap.set(cmpRef.instance, activatedRouteProxy);
      this.currentActivatedRoute$.next({ component: cmpRef.instance, activatedRoute });
    }
    this.inputBinder?.bindActivatedRouteToOutletComponent(this);
    this.activatedView = enteringView;
    this.navCtrl.setTopOutlet(this);
    const leavingView = this.stackCtrl.getActiveView();
    this.stackWillChange.emit({
      enteringView,
      tabSwitch: isTabSwitch(enteringView, leavingView)
    });
    this.stackCtrl.setActive(enteringView).then((data) => {
      this.activateEvents.emit(cmpRef.instance);
      this.stackDidChange.emit(data);
    });
  }
  /**
   * Returns `true` if there are pages in the stack to go back.
   */
  canGoBack(deep = 1, stackId) {
    return this.stackCtrl.canGoBack(deep, stackId);
  }
  /**
   * Resolves to `true` if it the outlet was able to sucessfully pop the last N pages.
   */
  pop(deep = 1, stackId) {
    return this.stackCtrl.pop(deep, stackId);
  }
  /**
   * Returns the URL of the active page of each stack.
   */
  getLastUrl(stackId) {
    const active = this.stackCtrl.getLastUrl(stackId);
    return active ? active.url : void 0;
  }
  /**
   * Returns the RouteView of the active page of each stack.
   * @internal
   */
  getLastRouteView(stackId) {
    return this.stackCtrl.getLastUrl(stackId);
  }
  /**
   * Returns the root view in the tab stack.
   * @internal
   */
  getRootView(stackId) {
    return this.stackCtrl.getRootUrl(stackId);
  }
  /**
   * Returns the active stack ID. In the context of ion-tabs, it means the active tab.
   */
  getActiveStackId() {
    return this.stackCtrl.getActiveStackId();
  }
  /**
   * Since the activated route can change over the life time of a component in an ion router outlet, we create
   * a proxy so that we can update the values over time as a user navigates back to components already in the stack.
   */
  createActivatedRouteProxy(component$, activatedRoute) {
    const proxy = new ActivatedRoute();
    proxy._futureSnapshot = activatedRoute._futureSnapshot;
    proxy._routerState = activatedRoute._routerState;
    bindProxySnapshot(proxy, activatedRoute);
    proxy.outlet = activatedRoute.outlet;
    proxy.component = activatedRoute.component;
    proxy._paramMap = this.proxyObservable(component$, "paramMap");
    proxy._queryParamMap = this.proxyObservable(component$, "queryParamMap");
    proxy.url = this.proxyObservable(component$, "url");
    proxy.params = this.proxyObservable(component$, "params");
    proxy.queryParams = this.proxyObservable(component$, "queryParams");
    proxy.fragment = this.proxyObservable(component$, "fragment");
    proxy.data = this.proxyObservable(component$, "data");
    return proxy;
  }
  /**
   * Create a wrapped observable that will switch to the latest activated route matched by the given component
   */
  proxyObservable(component$, path) {
    return component$.pipe(
      // First wait until the component instance is pushed
      filter((component) => !!component),
      switchMap((component) => this.currentActivatedRoute$.pipe(filter((current) => current !== null && current.component === component), switchMap((current) => current && current.activatedRoute[path]), distinctUntilChanged()))
    );
  }
  /**
   * Updates the activated route proxy for the given component to the new incoming router state
   */
  updateActivatedRouteProxy(component, activatedRoute) {
    const proxy = this.proxyMap.get(component);
    if (!proxy) {
      throw new Error(`Could not find activated route proxy for view`);
    }
    proxy._futureSnapshot = activatedRoute._futureSnapshot;
    proxy._routerState = activatedRoute._routerState;
    bindProxySnapshot(proxy, activatedRoute);
    proxy.outlet = activatedRoute.outlet;
    proxy.component = activatedRoute.component;
    this.currentActivatedRoute$.next({ component, activatedRoute });
  }
  /** @nocollapse */
  static \u0275fac = function IonRouterOutlet_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _IonRouterOutlet)(\u0275\u0275injectAttribute("name"), \u0275\u0275injectAttribute("tabs"), \u0275\u0275directiveInject(Location), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(NgZone), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(_IonRouterOutlet, 12));
  };
  /** @nocollapse */
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _IonRouterOutlet,
    selectors: [["ion-router-outlet"]],
    inputs: {
      animated: "animated",
      animation: "animation",
      mode: "mode",
      swipeGesture: "swipeGesture",
      name: "name"
    },
    outputs: {
      stackWillChange: "stackWillChange",
      stackDidChange: "stackDidChange",
      activateEvents: "activate",
      deactivateEvents: "deactivate"
    },
    exportAs: ["outlet"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonRouterOutlet, [{
    type: Directive,
    args: [{
      selector: "ion-router-outlet",
      exportAs: "outlet",
      // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
      inputs: ["animated", "animation", "mode", "swipeGesture"]
    }]
  }], () => [{ type: void 0, decorators: [{
    type: Attribute,
    args: ["name"]
  }] }, { type: void 0, decorators: [{
    type: Optional
  }, {
    type: Attribute,
    args: ["tabs"]
  }] }, { type: Location }, { type: ElementRef }, { type: Router }, { type: NgZone }, { type: ActivatedRoute }, { type: IonRouterOutlet, decorators: [{
    type: SkipSelf
  }, {
    type: Optional
  }] }], { name: [{
    type: Input
  }], stackWillChange: [{
    type: Output
  }], stackDidChange: [{
    type: Output
  }], activateEvents: [{
    type: Output,
    args: ["activate"]
  }], deactivateEvents: [{
    type: Output,
    args: ["deactivate"]
  }] });
})();
var bindProxySnapshot = (proxy, activatedRoute) => {
  Object.defineProperty(proxy, "snapshot", {
    get: () => activatedRoute.snapshot,
    configurable: true
  });
};
var OutletInjector = class {
  route;
  childContexts;
  parent;
  constructor(route, childContexts, parent) {
    this.route = route;
    this.childContexts = childContexts;
    this.parent = parent;
  }
  get(token, notFoundValue) {
    if (token === ActivatedRoute) {
      return this.route;
    }
    if (token === ChildrenOutletContexts) {
      return this.childContexts;
    }
    return this.parent.get(token, notFoundValue);
  }
};
var INPUT_BINDER = new InjectionToken("");
var RoutedComponentInputBinder = class _RoutedComponentInputBinder {
  outletDataSubscriptions = /* @__PURE__ */ new Map();
  bindActivatedRouteToOutletComponent(outlet) {
    this.unsubscribeFromRouteData(outlet);
    this.subscribeToRouteData(outlet);
  }
  unsubscribeFromRouteData(outlet) {
    this.outletDataSubscriptions.get(outlet)?.unsubscribe();
    this.outletDataSubscriptions.delete(outlet);
  }
  subscribeToRouteData(outlet) {
    const { activatedRoute } = outlet;
    const dataSubscription = combineLatest([activatedRoute.queryParams, activatedRoute.params, activatedRoute.data]).pipe(switchMap(([queryParams, params, data], index) => {
      data = __spreadValues(__spreadValues(__spreadValues({}, queryParams), params), data);
      if (index === 0) {
        return of(data);
      }
      return Promise.resolve(data);
    })).subscribe((data) => {
      if (!outlet.isActivated || !outlet.activatedComponentRef || outlet.activatedRoute !== activatedRoute || activatedRoute.component === null) {
        this.unsubscribeFromRouteData(outlet);
        return;
      }
      const mirror = reflectComponentType(activatedRoute.component);
      if (!mirror) {
        this.unsubscribeFromRouteData(outlet);
        return;
      }
      for (const { templateName } of mirror.inputs) {
        outlet.activatedComponentRef.setInput(templateName, data[templateName]);
      }
    });
    this.outletDataSubscriptions.set(outlet, dataSubscription);
  }
  /** @nocollapse */
  static \u0275fac = function RoutedComponentInputBinder_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoutedComponentInputBinder)();
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _RoutedComponentInputBinder,
    factory: _RoutedComponentInputBinder.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RoutedComponentInputBinder, [{
    type: Injectable
  }], null, null);
})();
var provideComponentInputBinding = () => {
  return {
    provide: INPUT_BINDER,
    useFactory: componentInputBindingFactory,
    deps: [Router]
  };
};
function componentInputBindingFactory(router) {
  if (router?.componentInputBindingEnabled) {
    return new RoutedComponentInputBinder();
  }
  return null;
}

// node_modules/@angular/forms/fesm2022/forms.mjs
/**
 * @license Angular v22.3.0
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var BaseControlValueAccessor = class _BaseControlValueAccessor {
  _renderer;
  _elementRef;
  onChange = (_3) => {
  };
  onTouched = () => {
  };
  constructor(_renderer, _elementRef) {
    this._renderer = _renderer;
    this._elementRef = _elementRef;
  }
  setProperty(key, value) {
    this._renderer.setProperty(this._elementRef.nativeElement, key, value);
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  setDisabledState(isDisabled) {
    this.setProperty("disabled", isDisabled);
  }
  static \u0275fac = function BaseControlValueAccessor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BaseControlValueAccessor)(\u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(ElementRef));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _BaseControlValueAccessor
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BaseControlValueAccessor, [{
    type: Directive
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }], null);
})();
var BuiltInControlValueAccessor = class _BuiltInControlValueAccessor extends BaseControlValueAccessor {
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275BuiltInControlValueAccessor_BaseFactory = void 0;
    return function BuiltInControlValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275BuiltInControlValueAccessor_BaseFactory || (\u0275BuiltInControlValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_BuiltInControlValueAccessor)))(__ngFactoryType__ || _BuiltInControlValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _BuiltInControlValueAccessor,
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BuiltInControlValueAccessor, [{
    type: Directive
  }], null, null);
})();
var NG_VALUE_ACCESSOR = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgValueAccessor" : "");
var CHECKBOX_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => CheckboxControlValueAccessor),
  multi: true
};
var CheckboxControlValueAccessor = class _CheckboxControlValueAccessor extends BuiltInControlValueAccessor {
  writeValue(value) {
    this.setProperty("checked", value);
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275CheckboxControlValueAccessor_BaseFactory = void 0;
    return function CheckboxControlValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275CheckboxControlValueAccessor_BaseFactory || (\u0275CheckboxControlValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_CheckboxControlValueAccessor)))(__ngFactoryType__ || _CheckboxControlValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CheckboxControlValueAccessor,
    selectors: [["input", "type", "checkbox", "formControlName", "", 3, "ngNoCva", ""], ["input", "type", "checkbox", "formControl", "", 3, "ngNoCva", ""], ["input", "type", "checkbox", "ngModel", "", 3, "ngNoCva", ""]],
    hostBindings: function CheckboxControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("change", function CheckboxControlValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target.checked);
        })("blur", function CheckboxControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([CHECKBOX_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckboxControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=checkbox]:not([ngNoCva])[formControlName],input[type=checkbox]:not([ngNoCva])[formControl],input[type=checkbox]:not([ngNoCva])[ngModel]",
      host: {
        "(change)": "onChange($any($event.target).checked)",
        "(blur)": "onTouched()"
      },
      providers: [CHECKBOX_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, null);
})();
var DEFAULT_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DefaultValueAccessor),
  multi: true
};
function _isAndroid() {
  const userAgent = getDOM() ? getDOM().getUserAgent() : "";
  return /android (\d+)/.test(userAgent.toLowerCase());
}
var COMPOSITION_BUFFER_MODE = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "CompositionEventMode" : "");
var DefaultValueAccessor = class _DefaultValueAccessor extends BaseControlValueAccessor {
  _compositionMode;
  _composing = false;
  constructor(renderer, elementRef, _compositionMode) {
    super(renderer, elementRef);
    this._compositionMode = _compositionMode;
    if (this._compositionMode == null) {
      this._compositionMode = !_isAndroid();
    }
  }
  writeValue(value) {
    const normalizedValue = value == null ? "" : value;
    this.setProperty("value", normalizedValue);
  }
  _handleInput(value) {
    if (!this._compositionMode || this._compositionMode && !this._composing) {
      this.onChange(value);
    }
  }
  _compositionStart() {
    this._composing = true;
  }
  _compositionEnd(value) {
    this._composing = false;
    this._compositionMode && this.onChange(value);
  }
  static \u0275fac = function DefaultValueAccessor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DefaultValueAccessor)(\u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(COMPOSITION_BUFFER_MODE, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _DefaultValueAccessor,
    selectors: [["input", "formControlName", "", 3, "type", "checkbox", 3, "ngNoCva", ""], ["textarea", "formControlName", "", 3, "ngNoCva", ""], ["input", "formControl", "", 3, "type", "checkbox", 3, "ngNoCva", ""], ["textarea", "formControl", "", 3, "ngNoCva", ""], ["input", "ngModel", "", 3, "type", "checkbox", 3, "ngNoCva", ""], ["textarea", "ngModel", "", 3, "ngNoCva", ""], ["", "ngDefaultControl", ""]],
    hostBindings: function DefaultValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("input", function DefaultValueAccessor_input_HostBindingHandler($event) {
          return ctx._handleInput($event.target.value);
        })("blur", function DefaultValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        })("compositionstart", function DefaultValueAccessor_compositionstart_HostBindingHandler() {
          return ctx._compositionStart();
        })("compositionend", function DefaultValueAccessor_compositionend_HostBindingHandler($event) {
          return ctx._compositionEnd($event.target.value);
        });
      }
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([DEFAULT_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DefaultValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]",
      host: {
        "(input)": "_handleInput($any($event.target).value)",
        "(blur)": "onTouched()",
        "(compositionstart)": "_compositionStart()",
        "(compositionend)": "_compositionEnd($any($event.target).value)"
      },
      providers: [DEFAULT_VALUE_ACCESSOR],
      standalone: false
    }]
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [COMPOSITION_BUFFER_MODE]
    }]
  }], null);
})();
function isEmptyInputValue(value) {
  return value == null || lengthOrSize(value) === 0;
}
function lengthOrSize(value) {
  if (value == null) {
    return null;
  } else if (Array.isArray(value) || typeof value === "string") {
    return value.length;
  } else if (value instanceof Set) {
    return value.size;
  }
  return null;
}
var NG_VALIDATORS = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgValidators" : "");
var NG_ASYNC_VALIDATORS = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgAsyncValidators" : "");
var EMAIL_REGEXP = /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var Validators = class {
  static min(min) {
    return minValidator(min);
  }
  static max(max) {
    return maxValidator(max);
  }
  static required(control) {
    return requiredValidator(control);
  }
  static requiredTrue(control) {
    return requiredTrueValidator(control);
  }
  static email(control) {
    return emailValidator(control);
  }
  static minLength(minLength) {
    return minLengthValidator(minLength);
  }
  static maxLength(maxLength) {
    return maxLengthValidator(maxLength);
  }
  static pattern(pattern) {
    return patternValidator(pattern);
  }
  static nullValidator(control) {
    return nullValidator();
  }
  static compose(validators) {
    return compose(validators);
  }
  static composeAsync(validators) {
    return composeAsync(validators);
  }
};
function minValidator(min) {
  return (control) => {
    if (control.value == null || min == null) {
      return null;
    }
    const value = parseFloat(control.value);
    return !isNaN(value) && value < min ? {
      "min": {
        "min": min,
        "actual": control.value
      }
    } : null;
  };
}
function maxValidator(max) {
  return (control) => {
    if (control.value == null || max == null) {
      return null;
    }
    const value = parseFloat(control.value);
    return !isNaN(value) && value > max ? {
      "max": {
        "max": max,
        "actual": control.value
      }
    } : null;
  };
}
function requiredValidator(control) {
  return isEmptyInputValue(control.value) ? {
    "required": true
  } : null;
}
function requiredTrueValidator(control) {
  return control.value === true ? null : {
    "required": true
  };
}
function emailValidator(control) {
  if (isEmptyInputValue(control.value)) {
    return null;
  }
  return EMAIL_REGEXP.test(control.value) ? null : {
    "email": true
  };
}
function minLengthValidator(minLength) {
  return (control) => {
    const length = control.value?.length ?? lengthOrSize(control.value);
    if (length === null || length === 0) {
      return null;
    }
    return length < minLength ? {
      "minlength": {
        "requiredLength": minLength,
        "actualLength": length
      }
    } : null;
  };
}
function maxLengthValidator(maxLength) {
  return (control) => {
    const length = control.value?.length ?? lengthOrSize(control.value);
    if (length !== null && length > maxLength) {
      return {
        "maxlength": {
          "requiredLength": maxLength,
          "actualLength": length
        }
      };
    }
    return null;
  };
}
function patternValidator(pattern) {
  if (!pattern) return nullValidator;
  let regex;
  let regexStr;
  if (typeof pattern === "string") {
    regexStr = "";
    if (pattern.charAt(0) !== "^") regexStr += "^";
    regexStr += pattern;
    if (pattern.charAt(pattern.length - 1) !== "$") regexStr += "$";
    regex = new RegExp(regexStr);
  } else {
    regexStr = pattern.toString();
    regex = pattern;
  }
  return (control) => {
    if (isEmptyInputValue(control.value)) {
      return null;
    }
    const value = control.value;
    return regex.test(value) ? null : {
      "pattern": {
        "requiredPattern": regexStr,
        "actualValue": value
      }
    };
  };
}
function nullValidator(control) {
  return null;
}
function isPresent(o8) {
  return o8 != null;
}
function toObservable(value) {
  const obs = isPromise(value) ? from(value) : value;
  if ((typeof ngDevMode === "undefined" || ngDevMode) && !isSubscribable(obs)) {
    let errorMessage = `Expected async validator to return Promise or Observable.`;
    if (typeof value === "object") {
      errorMessage += " Are you using a synchronous validator where an async validator is expected?";
    }
    throw new RuntimeError(-1101, errorMessage);
  }
  return obs;
}
function mergeErrors(arrayOfErrors) {
  let res = {};
  arrayOfErrors.forEach((errors) => {
    res = errors != null ? __spreadValues(__spreadValues({}, res), errors) : res;
  });
  return Object.keys(res).length === 0 ? null : res;
}
function executeValidators(control, validators) {
  return validators.map((validator) => validator(control));
}
function isValidatorFn(validator) {
  return !validator.validate;
}
function normalizeValidators(validators) {
  return validators.map((validator) => {
    return isValidatorFn(validator) ? validator : (c11) => validator.validate(c11);
  });
}
function compose(validators) {
  if (!validators) return null;
  const presentValidators = validators.filter(isPresent);
  if (presentValidators.length == 0) return null;
  return function(control) {
    return mergeErrors(executeValidators(control, presentValidators));
  };
}
function composeValidators(validators) {
  return validators != null ? compose(normalizeValidators(validators)) : null;
}
function composeAsync(validators) {
  if (!validators) return null;
  const presentValidators = validators.filter(isPresent);
  if (presentValidators.length == 0) return null;
  return function(control) {
    const observables = executeValidators(control, presentValidators).map(toObservable);
    return forkJoin(observables).pipe(map(mergeErrors));
  };
}
function composeAsyncValidators(validators) {
  return validators != null ? composeAsync(normalizeValidators(validators)) : null;
}
function mergeValidators(controlValidators, dirValidator) {
  if (controlValidators === null) return [dirValidator];
  return Array.isArray(controlValidators) ? [...controlValidators, dirValidator] : [controlValidators, dirValidator];
}
function getControlValidators(control) {
  return control._rawValidators;
}
function getControlAsyncValidators(control) {
  return control._rawAsyncValidators;
}
function makeValidatorsArray(validators) {
  if (!validators) return [];
  return Array.isArray(validators) ? validators : [validators];
}
function hasValidator(validators, validator) {
  return Array.isArray(validators) ? validators.includes(validator) : validators === validator;
}
function addValidators(validators, currentValidators) {
  const current = makeValidatorsArray(currentValidators);
  const validatorsToAdd = makeValidatorsArray(validators);
  validatorsToAdd.forEach((v9) => {
    if (!hasValidator(current, v9)) {
      current.push(v9);
    }
  });
  return current;
}
function removeValidators(validators, currentValidators) {
  return makeValidatorsArray(currentValidators).filter((v9) => !hasValidator(validators, v9));
}
var AbstractControlDirective = class {
  get value() {
    return this.control ? this.control.value : null;
  }
  get valid() {
    return this.control ? this.control.valid : null;
  }
  get invalid() {
    return this.control ? this.control.invalid : null;
  }
  get pending() {
    return this.control ? this.control.pending : null;
  }
  get disabled() {
    return this.control ? this.control.disabled : null;
  }
  get enabled() {
    return this.control ? this.control.enabled : null;
  }
  get errors() {
    return this.control ? this.control.errors : null;
  }
  get pristine() {
    return this.control ? this.control.pristine : null;
  }
  get dirty() {
    return this.control ? this.control.dirty : null;
  }
  get touched() {
    return this.control ? this.control.touched : null;
  }
  get status() {
    return this.control ? this.control.status : null;
  }
  get untouched() {
    return this.control ? this.control.untouched : null;
  }
  get statusChanges() {
    return this.control ? this.control.statusChanges : null;
  }
  get valueChanges() {
    return this.control ? this.control.valueChanges : null;
  }
  get path() {
    return null;
  }
  _composedValidatorFn;
  _composedAsyncValidatorFn;
  _rawValidators = [];
  _rawAsyncValidators = [];
  _setValidators(validators) {
    this._rawValidators = validators || [];
    this._composedValidatorFn = composeValidators(this._rawValidators);
  }
  _setAsyncValidators(validators) {
    this._rawAsyncValidators = validators || [];
    this._composedAsyncValidatorFn = composeAsyncValidators(this._rawAsyncValidators);
  }
  get validator() {
    return this._composedValidatorFn || null;
  }
  get asyncValidator() {
    return this._composedAsyncValidatorFn || null;
  }
  _onDestroyCallbacks = [];
  _registerOnDestroy(fn) {
    this._onDestroyCallbacks.push(fn);
  }
  _invokeOnDestroyCallbacks() {
    this._onDestroyCallbacks.forEach((fn) => fn());
    this._onDestroyCallbacks = [];
  }
  reset(value = void 0) {
    this.control?.reset(value);
  }
  hasError(errorCode, path) {
    return this.control ? this.control.hasError(errorCode, path) : false;
  }
  getError(errorCode, path) {
    return this.control ? this.control.getError(errorCode, path) : null;
  }
};
var ControlContainer = class extends AbstractControlDirective {
  name;
  get formDirective() {
    return null;
  }
  get path() {
    return null;
  }
};
var formControlNameExample = `
  <div [formGroup]="myGroup">
    <input formControlName="firstName">
  </div>

  In your class:

  this.myGroup = new FormGroup({
      firstName: new FormControl()
  });`;
var formGroupNameExample = `
  <div [formGroup]="myGroup">
      <div formGroupName="person">
        <input formControlName="firstName">
      </div>
  </div>

  In your class:

  this.myGroup = new FormGroup({
      person: new FormGroup({ firstName: new FormControl() })
  });`;
var formArrayNameExample = `
  <div [formGroup]="myGroup">
    <div formArrayName="cities">
      <div *ngFor="let city of cityArray.controls; index as i">
        <input [formControlName]="i">
      </div>
    </div>
  </div>

  In your class:

  this.cityArray = new FormArray([new FormControl('SF')]);
  this.myGroup = new FormGroup({
    cities: this.cityArray
  });`;
var ngModelGroupExample = `
  <form>
      <div ngModelGroup="person">
        <input [(ngModel)]="person.name" name="firstName">
      </div>
  </form>`;
var ngModelWithFormGroupExample = `
  <div [formGroup]="myGroup">
      <input formControlName="firstName">
      <input [(ngModel)]="showMoreControls" [ngModelOptions]="{standalone: true}">
  </div>
`;
var VERSION = /* @__PURE__ */ new Version("22.3.0");
function controlParentException(nameOrIndex) {
  return new RuntimeError(1050, `formControlName must be used with a parent formGroup or formArray directive. You'll want to add a formGroup/formArray
      directive and pass it an existing FormGroup/FormArray instance (you can create one in your class).

      ${describeFormControl(nameOrIndex)}

    Example:

    ${formControlNameExample}`);
}
function describeFormControl(nameOrIndex) {
  if (nameOrIndex == null || nameOrIndex === "") {
    return "";
  }
  const valueType = typeof nameOrIndex === "string" ? "name" : "index";
  return `Affected Form Control ${valueType}: "${nameOrIndex}"`;
}
function ngModelGroupException() {
  return new RuntimeError(1051, `formControlName cannot be used with an ngModelGroup parent. It is only compatible with parents
      that also have a "form" prefix: formGroupName, formArrayName, or formGroup.

      Option 1:  Update the parent to be formGroupName (reactive form strategy)

      ${formGroupNameExample}

      Option 2: Use ngModel instead of formControlName (template-driven strategy)

      ${ngModelGroupExample}`);
}
function groupParentException() {
  return new RuntimeError(1053, `formGroupName must be used with a parent formGroup directive.  You'll want to add a formGroup
    directive and pass it an existing FormGroup instance (you can create one in your class).

    Example:

    ${formGroupNameExample}`);
}
function arrayParentException() {
  return new RuntimeError(1054, `formArrayName must be used with a parent formGroup directive.  You'll want to add a formGroup
      directive and pass it an existing FormGroup instance (you can create one in your class).

      Example:

      ${formArrayNameExample}`);
}
var disabledAttrWarning = `
  It looks like you're using the disabled attribute with a reactive form directive. If you set disabled to true
  when you set up this control in your component class, the disabled attribute will actually be set in the DOM for
  you. We recommend using this approach to avoid 'changed after checked' errors.

  Example:
  // Specify the \`disabled\` property at control creation time:
  form = new FormGroup({
    first: new FormControl({value: 'Nancy', disabled: true}, Validators.required),
    last: new FormControl('Drew', Validators.required)
  });

  // Controls can also be enabled/disabled after creation:
  form.get('first')?.enable();
  form.get('last')?.disable();
`;
var asyncValidatorsDroppedWithOptsWarning = `
  It looks like you're constructing using a FormControl with both an options argument and an
  async validators argument. Mixing these arguments will cause your async validators to be dropped.
  You should either put all your validators in the options object, or in separate validators
  arguments. For example:

  // Using validators arguments
  fc = new FormControl(42, Validators.required, myAsyncValidator);

  // Using AbstractControlOptions
  fc = new FormControl(42, {validators: Validators.required, asyncValidators: myAV});

  // Do NOT mix them: async validators will be dropped!
  fc = new FormControl(42, {validators: Validators.required}, /* Oops! */ myAsyncValidator);
`;
function ngModelWarning(directiveName) {
  const versionSubDomain = VERSION.major !== "0" ? `v${VERSION.major}.` : "";
  return `
  It looks like you're using ngModel on the same form field as ${directiveName}.
  Support for using the ngModel input property and ngModelChange event with
  reactive form directives has been deprecated in Angular v6 and will be removed
  in a future version of Angular.

  For more information on this, see our API docs here:
  https://${versionSubDomain}angular.dev/api/forms/${directiveName === "formControl" ? "FormControlDirective" : "FormControlName"}
  `;
}
function describeKey(isFormGroup, key) {
  return isFormGroup ? `with name: '${key}'` : `at index: ${key}`;
}
function noControlsError(isFormGroup) {
  return `
    There are no form controls registered with this ${isFormGroup ? "group" : "array"} yet. If you're using ngModel,
    you may want to check next tick (e.g. use setTimeout).
  `;
}
function missingControlError(isFormGroup, key) {
  return `Cannot find form control ${describeKey(isFormGroup, key)}`;
}
function missingControlValueError(isFormGroup, key) {
  return `Must supply a value for form control ${describeKey(isFormGroup, key)}`;
}
function missingControlForPathError(form, path) {
  const parent = path.length > 1 ? form.get(path.slice(0, -1)) : form;
  const controls = parent && parent.controls;
  const siblingKeys = controls ? Object.keys(controls) : [];
  const siblings = siblingKeys.length ? `Controls that do exist at this level: ${siblingKeys.join(", ")}.` : `No controls are registered at this level.`;
  return `Cannot find control with path: '${path.join(" -> ")}'. ${siblings}`;
}
var VALID = "VALID";
var INVALID = "INVALID";
var PENDING = "PENDING";
var DISABLED = "DISABLED";
var ControlEvent = class {
};
var ValueChangeEvent = class extends ControlEvent {
  value;
  source;
  constructor(value, source) {
    super();
    this.value = value;
    this.source = source;
  }
};
var PristineChangeEvent = class extends ControlEvent {
  pristine;
  source;
  constructor(pristine, source) {
    super();
    this.pristine = pristine;
    this.source = source;
  }
};
var TouchedChangeEvent = class extends ControlEvent {
  touched;
  source;
  constructor(touched, source) {
    super();
    this.touched = touched;
    this.source = source;
  }
};
var StatusChangeEvent = class extends ControlEvent {
  status;
  source;
  constructor(status, source) {
    super();
    this.status = status;
    this.source = source;
  }
};
var FormSubmittedEvent = class extends ControlEvent {
  source;
  constructor(source) {
    super();
    this.source = source;
  }
};
var FormResetEvent = class extends ControlEvent {
  source;
  constructor(source) {
    super();
    this.source = source;
  }
};
function pickValidators(validatorOrOpts) {
  return (isOptionsObj(validatorOrOpts) ? validatorOrOpts.validators : validatorOrOpts) || null;
}
function coerceToValidator(validator) {
  return Array.isArray(validator) ? composeValidators(validator) : validator || null;
}
function pickAsyncValidators(asyncValidator, validatorOrOpts) {
  if (typeof ngDevMode === "undefined" || ngDevMode) {
    if (isOptionsObj(validatorOrOpts) && asyncValidator) {
      console.warn(asyncValidatorsDroppedWithOptsWarning);
    }
  }
  return (isOptionsObj(validatorOrOpts) ? validatorOrOpts.asyncValidators : asyncValidator) || null;
}
function coerceToAsyncValidator(asyncValidator) {
  return Array.isArray(asyncValidator) ? composeAsyncValidators(asyncValidator) : asyncValidator || null;
}
function isOptionsObj(validatorOrOpts) {
  return validatorOrOpts != null && !Array.isArray(validatorOrOpts) && typeof validatorOrOpts === "object";
}
function assertControlPresent(parent, isGroup, key) {
  const controls = parent.controls;
  const collection = isGroup ? Object.keys(controls) : controls;
  if (!collection.length) {
    throw new RuntimeError(1e3, typeof ngDevMode === "undefined" || ngDevMode ? noControlsError(isGroup) : "");
  }
  if (!hasOwnControl(controls, key)) {
    throw new RuntimeError(1001, typeof ngDevMode === "undefined" || ngDevMode ? missingControlError(isGroup, key) : "");
  }
}
function assertAllValuesPresent(control, isGroup, value) {
  control._forEachChild((_3, key) => {
    if (value[key] === void 0) {
      throw new RuntimeError(-1002, typeof ngDevMode === "undefined" || ngDevMode ? missingControlValueError(isGroup, key) : "");
    }
  });
}
var ABSTRACT_CONTROL = /* @__PURE__ */ Symbol();
var AbstractControl = class {
  _pendingDirty = false;
  _hasOwnPendingAsyncValidator = null;
  _pendingTouched = false;
  _onCollectionChange = () => {
  };
  _updateOn;
  _hasRequired = signal(false, ...ngDevMode ? [{
    debugName: "_hasRequired"
  }] : []);
  _parent = null;
  _asyncValidationSubscription;
  _composedValidatorFn;
  _composedAsyncValidatorFn;
  _rawValidators;
  _rawAsyncValidators;
  value;
  constructor(validators, asyncValidators) {
    this[ABSTRACT_CONTROL] = true;
    this._assignValidators(validators);
    this._assignAsyncValidators(asyncValidators);
  }
  get validator() {
    return this._composedValidatorFn;
  }
  set validator(validatorFn) {
    this._rawValidators = this._composedValidatorFn = validatorFn;
    this._updateHasRequiredValidator();
  }
  get asyncValidator() {
    return this._composedAsyncValidatorFn;
  }
  set asyncValidator(asyncValidatorFn) {
    this._rawAsyncValidators = this._composedAsyncValidatorFn = asyncValidatorFn;
  }
  get parent() {
    return this._parent;
  }
  get status() {
    return untracked(this.statusReactive);
  }
  set status(v9) {
    untracked(() => this.statusReactive.set(v9));
  }
  _status = computed(() => this.statusReactive(), ...ngDevMode ? [{
    debugName: "_status"
  }] : []);
  statusReactive = signal(void 0, ...ngDevMode ? [{
    debugName: "statusReactive"
  }] : []);
  get valid() {
    return this.status === VALID;
  }
  get invalid() {
    return this.status === INVALID;
  }
  get pending() {
    return this.status === PENDING;
  }
  get disabled() {
    return this.status === DISABLED;
  }
  get enabled() {
    return this.status !== DISABLED;
  }
  get errors() {
    return untracked(this.errorsReactive);
  }
  set errors(v9) {
    untracked(() => this.errorsReactive.set(v9));
  }
  _errors = computed(() => this.errorsReactive(), ...ngDevMode ? [{
    debugName: "_errors"
  }] : []);
  errorsReactive = signal(null, ...ngDevMode ? [{
    debugName: "errorsReactive"
  }] : []);
  get pristine() {
    return untracked(this.pristineReactive);
  }
  set pristine(v9) {
    untracked(() => this.pristineReactive.set(v9));
  }
  _pristine = computed(() => this.pristineReactive(), ...ngDevMode ? [{
    debugName: "_pristine"
  }] : []);
  pristineReactive = signal(true, ...ngDevMode ? [{
    debugName: "pristineReactive"
  }] : []);
  get dirty() {
    return !this.pristine;
  }
  get touched() {
    return untracked(this.touchedReactive);
  }
  set touched(v9) {
    untracked(() => this.touchedReactive.set(v9));
  }
  _touched = computed(() => this.touchedReactive(), ...ngDevMode ? [{
    debugName: "_touched"
  }] : []);
  touchedReactive = signal(false, ...ngDevMode ? [{
    debugName: "touchedReactive"
  }] : []);
  get untouched() {
    return !this.touched;
  }
  _events = new Subject();
  events = this._events.asObservable();
  valueChanges;
  statusChanges;
  get updateOn() {
    return this._updateOn ? this._updateOn : this.parent ? this.parent.updateOn : "change";
  }
  setValidators(validators) {
    this._assignValidators(validators);
  }
  setAsyncValidators(validators) {
    this._assignAsyncValidators(validators);
  }
  addValidators(validators) {
    this.setValidators(addValidators(validators, this._rawValidators));
  }
  addAsyncValidators(validators) {
    this.setAsyncValidators(addValidators(validators, this._rawAsyncValidators));
  }
  removeValidators(validators) {
    this.setValidators(removeValidators(validators, this._rawValidators));
  }
  removeAsyncValidators(validators) {
    this.setAsyncValidators(removeValidators(validators, this._rawAsyncValidators));
  }
  hasValidator(validator) {
    return hasValidator(this._rawValidators, validator);
  }
  hasAsyncValidator(validator) {
    return hasValidator(this._rawAsyncValidators, validator);
  }
  clearValidators() {
    this.validator = null;
  }
  clearAsyncValidators() {
    this.asyncValidator = null;
  }
  markAsTouched(opts = {}) {
    const changed = this.touched === false;
    this.touched = true;
    const sourceControl = opts.sourceControl ?? this;
    if (!opts.onlySelf) {
      this._parent?.markAsTouched(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new TouchedChangeEvent(true, sourceControl));
    }
  }
  markAllAsDirty(opts = {}) {
    this.markAsDirty({
      onlySelf: true,
      emitEvent: opts.emitEvent,
      sourceControl: this
    });
    this._forEachChild((control) => control.markAllAsDirty(opts));
  }
  markAllAsTouched(opts = {}) {
    this.markAsTouched({
      onlySelf: true,
      emitEvent: opts.emitEvent,
      sourceControl: this
    });
    this._forEachChild((control) => control.markAllAsTouched(opts));
  }
  markAsUntouched(opts = {}) {
    const changed = this.touched === true;
    this.touched = false;
    this._pendingTouched = false;
    const sourceControl = opts.sourceControl ?? this;
    this._forEachChild((control) => {
      control.markAsUntouched({
        onlySelf: true,
        emitEvent: opts.emitEvent,
        sourceControl
      });
    });
    if (!opts.onlySelf) {
      this._parent?._updateTouched(opts, sourceControl);
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new TouchedChangeEvent(false, sourceControl));
    }
  }
  markAsDirty(opts = {}) {
    const changed = this.pristine === true;
    this.pristine = false;
    const sourceControl = opts.sourceControl ?? this;
    if (!opts.onlySelf) {
      this._parent?.markAsDirty(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new PristineChangeEvent(false, sourceControl));
    }
  }
  markAsPristine(opts = {}) {
    const changed = this.pristine === false;
    this.pristine = true;
    this._pendingDirty = false;
    const sourceControl = opts.sourceControl ?? this;
    this._forEachChild((control) => {
      control.markAsPristine({
        onlySelf: true,
        emitEvent: opts.emitEvent
      });
    });
    if (!opts.onlySelf) {
      this._parent?._updatePristine(opts, sourceControl);
    }
    if (changed && opts.emitEvent !== false) {
      this._events.next(new PristineChangeEvent(true, sourceControl));
    }
  }
  markAsPending(opts = {}) {
    this.status = PENDING;
    const sourceControl = opts.sourceControl ?? this;
    if (opts.emitEvent !== false) {
      this._events.next(new StatusChangeEvent(this.status, sourceControl));
      this.statusChanges.emit(this.status);
    }
    if (!opts.onlySelf) {
      this._parent?.markAsPending(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
  }
  disable(opts = {}) {
    const skipPristineCheck = this._parentMarkedDirty(opts.onlySelf);
    this.status = DISABLED;
    this.errors = null;
    this._forEachChild((control) => {
      control.disable(__spreadProps(__spreadValues({}, opts), {
        onlySelf: true
      }));
    });
    this._updateValue();
    const sourceControl = opts.sourceControl ?? this;
    if (opts.emitEvent !== false) {
      this._events.next(new ValueChangeEvent(this.value, sourceControl));
      this._events.next(new StatusChangeEvent(this.status, sourceControl));
      this.valueChanges.emit(this.value);
      this.statusChanges.emit(this.status);
    }
    this._updateAncestors(__spreadProps(__spreadValues({}, opts), {
      skipPristineCheck
    }), this);
    this._onDisabledChange.forEach((changeFn) => changeFn(true));
  }
  enable(opts = {}) {
    const skipPristineCheck = this._parentMarkedDirty(opts.onlySelf);
    this.status = VALID;
    this._forEachChild((control) => {
      control.enable(__spreadProps(__spreadValues({}, opts), {
        onlySelf: true
      }));
    });
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: opts.emitEvent
    });
    this._updateAncestors(__spreadProps(__spreadValues({}, opts), {
      skipPristineCheck
    }), this);
    this._onDisabledChange.forEach((changeFn) => changeFn(false));
  }
  _updateAncestors(opts, sourceControl) {
    if (!opts.onlySelf) {
      this._parent?.updateValueAndValidity(opts);
      if (!opts.skipPristineCheck) {
        this._parent?._updatePristine({}, sourceControl);
      }
      this._parent?._updateTouched({}, sourceControl);
    }
  }
  setParent(parent) {
    this._parent = parent;
  }
  getRawValue() {
    return this.value;
  }
  updateValueAndValidity(opts = {}) {
    this._setInitialStatus();
    this._updateValue();
    if (this.enabled) {
      const shouldHaveEmitted = this._cancelExistingSubscription();
      this.errors = this._runValidator();
      this.status = this._calculateStatus();
      if (this.status === VALID || this.status === PENDING) {
        this._runAsyncValidator(shouldHaveEmitted, opts.emitEvent);
      }
    }
    const sourceControl = opts.sourceControl ?? this;
    if (opts.emitEvent !== false) {
      this._events.next(new ValueChangeEvent(this.value, sourceControl));
      this._events.next(new StatusChangeEvent(this.status, sourceControl));
      this.valueChanges.emit(this.value);
      this.statusChanges.emit(this.status);
    }
    if (!opts.onlySelf) {
      this._parent?.updateValueAndValidity(__spreadProps(__spreadValues({}, opts), {
        sourceControl
      }));
    }
  }
  _updateTreeValidity(opts = {
    emitEvent: true
  }) {
    this._forEachChild((ctrl) => ctrl._updateTreeValidity(opts));
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: opts.emitEvent
    });
  }
  _setInitialStatus() {
    this.status = this._allControlsDisabled() ? DISABLED : VALID;
  }
  _runValidator() {
    return this.validator ? this.validator(this) : null;
  }
  _runAsyncValidator(shouldHaveEmitted, emitEvent) {
    if (this.asyncValidator) {
      this.status = PENDING;
      this._hasOwnPendingAsyncValidator = {
        emitEvent: emitEvent !== false,
        shouldHaveEmitted: shouldHaveEmitted !== false
      };
      const obs = toObservable(this.asyncValidator(this));
      this._asyncValidationSubscription = obs.subscribe((errors) => {
        this._hasOwnPendingAsyncValidator = null;
        this.setErrors(errors, {
          emitEvent,
          shouldHaveEmitted
        });
      });
    }
  }
  _cancelExistingSubscription() {
    if (this._asyncValidationSubscription) {
      this._asyncValidationSubscription.unsubscribe();
      const shouldHaveEmitted = (this._hasOwnPendingAsyncValidator?.emitEvent || this._hasOwnPendingAsyncValidator?.shouldHaveEmitted) ?? false;
      this._hasOwnPendingAsyncValidator = null;
      return shouldHaveEmitted;
    }
    return false;
  }
  setErrors(errors, opts = {}) {
    this.errors = errors;
    this._updateControlsErrors(opts.emitEvent !== false, this, opts.shouldHaveEmitted);
  }
  get(path) {
    let currPath = path;
    if (currPath == null) return null;
    if (!Array.isArray(currPath)) currPath = currPath.split(".");
    if (currPath.length === 0) return null;
    return currPath.reduce((control, name) => control && control._find(name), this);
  }
  getError(errorCode, path) {
    const control = path ? this.get(path) : this;
    return control?.errors ? control.errors[errorCode] : null;
  }
  hasError(errorCode, path) {
    return !!this.getError(errorCode, path);
  }
  get root() {
    let x6 = this;
    while (x6._parent) {
      x6 = x6._parent;
    }
    return x6;
  }
  _updateControlsErrors(emitEvent, changedControl, shouldHaveEmitted) {
    this.status = this._calculateStatus();
    if (emitEvent) {
      this.statusChanges.emit(this.status);
    }
    if (emitEvent || shouldHaveEmitted) {
      this._events.next(new StatusChangeEvent(this.status, changedControl));
    }
    if (this._parent) {
      this._parent._updateControlsErrors(emitEvent, changedControl, shouldHaveEmitted);
    }
  }
  _initObservables() {
    this.valueChanges = new EventEmitter();
    this.statusChanges = new EventEmitter();
  }
  _calculateStatus() {
    if (this._allControlsDisabled()) return DISABLED;
    if (this.errors) return INVALID;
    if (this._hasOwnPendingAsyncValidator || this._anyControlsHaveStatus(PENDING)) return PENDING;
    if (this._anyControlsHaveStatus(INVALID)) return INVALID;
    return VALID;
  }
  _anyControlsHaveStatus(status) {
    return this._anyControls((control) => control.status === status);
  }
  _anyControlsDirty() {
    return this._anyControls((control) => control.dirty);
  }
  _anyControlsTouched() {
    return this._anyControls((control) => control.touched);
  }
  _updatePristine(opts, changedControl) {
    const newPristine = !this._anyControlsDirty();
    const changed = this.pristine !== newPristine;
    this.pristine = newPristine;
    if (!opts.onlySelf) {
      this._parent?._updatePristine(opts, changedControl);
    }
    if (changed) {
      this._events.next(new PristineChangeEvent(this.pristine, changedControl));
    }
  }
  _updateTouched(opts = {}, changedControl) {
    this.touched = this._anyControlsTouched();
    this._events.next(new TouchedChangeEvent(this.touched, changedControl));
    if (!opts.onlySelf) {
      this._parent?._updateTouched(opts, changedControl);
    }
  }
  _onDisabledChange = [];
  _registerOnCollectionChange(fn) {
    this._onCollectionChange = fn;
  }
  _setUpdateStrategy(opts) {
    if (isOptionsObj(opts) && opts.updateOn != null) {
      this._updateOn = opts.updateOn;
    }
  }
  _parentMarkedDirty(onlySelf) {
    return !onlySelf && !!this._parent?.dirty && !this._parent._anyControlsDirty();
  }
  _find(name) {
    return null;
  }
  _assignValidators(validators) {
    this._rawValidators = Array.isArray(validators) ? validators.slice() : validators;
    this._composedValidatorFn = coerceToValidator(this._rawValidators);
    this._updateHasRequiredValidator();
  }
  _assignAsyncValidators(validators) {
    this._rawAsyncValidators = Array.isArray(validators) ? validators.slice() : validators;
    this._composedAsyncValidatorFn = coerceToAsyncValidator(this._rawAsyncValidators);
  }
  _updateHasRequiredValidator() {
    untracked(() => this._hasRequired.set(this.hasValidator(Validators.required)));
  }
};
function hasOwnControl(controls, name) {
  return Object.hasOwn(controls, name);
}
function isNativeFormElement(element) {
  return element.tagName === "INPUT" || element.tagName === "SELECT" || element.tagName === "TEXTAREA";
}
function setNativeDomProperty(renderer, element, name, value) {
  switch (name) {
    case "name":
      renderer.setAttribute(element, name, value);
      break;
    case "disabled":
    case "readonly":
    case "required":
      if (value) {
        renderer.setAttribute(element, name, "");
      } else {
        renderer.removeAttribute(element, name);
      }
      break;
    case "max":
    case "min":
    case "minLength":
    case "maxLength":
      if (value !== void 0) {
        renderer.setAttribute(element, name, value.toString());
      } else {
        renderer.removeAttribute(element, name);
      }
      break;
  }
}
var ReactiveValidationError = class {
  kind;
  context;
  control;
  message;
  constructor({
    kind,
    context,
    control
  }) {
    this.kind = kind;
    this.context = context;
    this.control = control;
  }
};
var \u0275FORM_CONTROL_INTEGRATION = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "FORM_CONTROL_INTEGRATION" : "");
var CALL_SET_DISABLED_STATE = new InjectionToken(typeof ngDevMode === "undefined" || ngDevMode ? "CallSetDisabledState" : "", {
  factory: () => setDisabledStateDefault
});
var setDisabledStateDefault = "always";
function controlPath(name, parent) {
  return [...parent.path, name];
}
function setUpControlValueAccessor(control, dir, callSetDisabledState = setDisabledStateDefault) {
  if (typeof ngDevMode === "undefined" || ngDevMode) {
    if (!control) _throwError(dir, "Cannot find control with");
    if (!dir.valueAccessor) _throwMissingValueAccessorError(dir);
  }
  setUpValidators(control, dir);
  dir.valueAccessor.writeValue(control.value);
  if (control.disabled || callSetDisabledState === "always") {
    dir.valueAccessor.setDisabledState?.(control.disabled);
  }
  setUpViewChangePipeline(control, dir);
  setUpModelChangePipeline(control, dir);
  setUpBlurPipeline(control, dir);
  setUpDisabledChangeHandler(control, dir);
}
function cleanUpControl(control, dir, validateControlPresenceOnChange = true) {
  const noop = () => {
    if (validateControlPresenceOnChange && (typeof ngDevMode === "undefined" || ngDevMode)) {
      _noControlError(dir);
    }
  };
  dir?.valueAccessor?.registerOnChange(noop);
  dir?.valueAccessor?.registerOnTouched(noop);
  cleanUpValidators(control, dir);
  if (control) {
    dir._invokeOnDestroyCallbacks();
    control._registerOnCollectionChange(() => {
    });
  }
}
function registerOnValidatorChange(validators, onChange) {
  validators.forEach((validator) => {
    if (validator.registerOnValidatorChange) validator.registerOnValidatorChange(onChange);
  });
}
function setUpDisabledChangeHandler(control, dir) {
  if (dir.valueAccessor.setDisabledState) {
    const onDisabledChange = (isDisabled) => {
      dir.valueAccessor.setDisabledState(isDisabled);
    };
    control.registerOnDisabledChange(onDisabledChange);
    dir._registerOnDestroy(() => {
      control._unregisterOnDisabledChange(onDisabledChange);
    });
  }
}
function setUpValidators(control, dir) {
  const validators = getControlValidators(control);
  if (dir.validator !== null) {
    control.setValidators(mergeValidators(validators, dir.validator));
  } else if (typeof validators === "function") {
    control.setValidators([validators]);
  }
  const asyncValidators = getControlAsyncValidators(control);
  if (dir.asyncValidator !== null) {
    control.setAsyncValidators(mergeValidators(asyncValidators, dir.asyncValidator));
  } else if (typeof asyncValidators === "function") {
    control.setAsyncValidators([asyncValidators]);
  }
  const onValidatorChange = () => control.updateValueAndValidity();
  registerOnValidatorChange(dir._rawValidators, onValidatorChange);
  registerOnValidatorChange(dir._rawAsyncValidators, onValidatorChange);
}
function cleanUpValidators(control, dir) {
  let isControlUpdated = false;
  if (control !== null) {
    if (dir.validator !== null) {
      const validators = getControlValidators(control);
      if (Array.isArray(validators) && validators.length > 0) {
        const updatedValidators = validators.filter((validator) => validator !== dir.validator);
        if (updatedValidators.length !== validators.length) {
          isControlUpdated = true;
          control.setValidators(updatedValidators);
        }
      }
    }
    if (dir.asyncValidator !== null) {
      const asyncValidators = getControlAsyncValidators(control);
      if (Array.isArray(asyncValidators) && asyncValidators.length > 0) {
        const updatedAsyncValidators = asyncValidators.filter((asyncValidator) => asyncValidator !== dir.asyncValidator);
        if (updatedAsyncValidators.length !== asyncValidators.length) {
          isControlUpdated = true;
          control.setAsyncValidators(updatedAsyncValidators);
        }
      }
    }
  }
  const noop = () => {
  };
  registerOnValidatorChange(dir._rawValidators, noop);
  registerOnValidatorChange(dir._rawAsyncValidators, noop);
  return isControlUpdated;
}
function setUpViewChangePipeline(control, dir) {
  dir.valueAccessor.registerOnChange((newValue) => {
    control._pendingValue = newValue;
    control._pendingChange = true;
    control._pendingDirty = true;
    if (control.updateOn === "change") updateControl(control, dir);
  });
}
function setUpBlurPipeline(control, dir) {
  dir.valueAccessor.registerOnTouched(() => {
    control._pendingTouched = true;
    if (control.updateOn === "blur" && control._pendingChange) updateControl(control, dir);
    if (control.updateOn !== "submit") control.markAsTouched();
  });
}
function updateControl(control, dir) {
  if (control._pendingDirty) control.markAsDirty();
  control.setValue(control._pendingValue, {
    emitModelToViewChange: false
  });
  dir.viewToModelUpdate(control._pendingValue);
  control._pendingChange = false;
}
function setUpModelChangePipeline(control, dir) {
  const onChange = (newValue, emitModelEvent) => {
    dir.valueAccessor.writeValue(newValue);
    if (emitModelEvent) dir.viewToModelUpdate(newValue);
  };
  control.registerOnChange(onChange);
  dir._registerOnDestroy(() => {
    control._unregisterOnChange(onChange);
  });
}
function setUpFormContainer(control, dir) {
  if (control == null && (typeof ngDevMode === "undefined" || ngDevMode)) _throwError(dir, "Cannot find control with");
  setUpValidators(control, dir);
}
function cleanUpFormContainer(control, dir) {
  return cleanUpValidators(control, dir);
}
function _noControlError(dir) {
  return _throwError(dir, "There is no FormControl instance attached to form control element with");
}
function _throwError(dir, message) {
  const messageEnd = _describeControlLocation(dir);
  throw new Error(`${message} ${messageEnd}`);
}
function _describeControlLocation(dir) {
  const path = dir.path;
  if (path && path.length > 1) return `path: '${path.join(" -> ")}'`;
  if (path?.[0]) return `name: '${path}'`;
  return "unspecified name attribute";
}
function _throwMissingValueAccessorError(dir) {
  const loc = _describeControlLocation(dir);
  throw new RuntimeError(-1203, `No value accessor for form control ${loc}.`);
}
function _throwInvalidValueAccessorError(dir) {
  const loc = _describeControlLocation(dir);
  throw new RuntimeError(1200, `Value accessor was not provided as an array for form control with ${loc}. Check that the \`NG_VALUE_ACCESSOR\` token is configured as a \`multi: true\` provider.`);
}
function isPropertyUpdated(changes, viewModel) {
  if (!Object.hasOwn(changes, "model")) return false;
  const change = changes["model"];
  if (change.isFirstChange()) return true;
  return !Object.is(viewModel, change.currentValue);
}
function isBuiltInAccessor(valueAccessor) {
  return Object.getPrototypeOf(valueAccessor.constructor) === BuiltInControlValueAccessor;
}
function syncPendingControls(form, directives) {
  form._syncPendingControls();
  directives.forEach((dir) => {
    const control = dir.control;
    if (control.updateOn === "submit" && control._pendingChange) {
      dir.viewToModelUpdate(control._pendingValue);
      control._pendingChange = false;
    }
  });
}
function selectValueAccessor(dir, valueAccessors) {
  if (!valueAccessors) return null;
  if (!Array.isArray(valueAccessors) && (typeof ngDevMode === "undefined" || ngDevMode)) _throwInvalidValueAccessorError(dir);
  let defaultAccessor = void 0;
  let builtinAccessor = void 0;
  let customAccessor = void 0;
  valueAccessors.forEach((v9) => {
    if (v9.constructor === DefaultValueAccessor) {
      defaultAccessor = v9;
    } else if (isBuiltInAccessor(v9)) {
      if (builtinAccessor && (typeof ngDevMode === "undefined" || ngDevMode)) _throwError(dir, "More than one built-in value accessor matches form control with");
      builtinAccessor = v9;
    } else {
      if (customAccessor && (typeof ngDevMode === "undefined" || ngDevMode)) _throwError(dir, "More than one custom value accessor matches form control with");
      customAccessor = v9;
    }
  });
  if (customAccessor) return customAccessor;
  if (builtinAccessor) return builtinAccessor;
  if (defaultAccessor) return defaultAccessor;
  if (typeof ngDevMode === "undefined" || ngDevMode) {
    _throwError(dir, "No valid value accessor for form control with");
  }
  return null;
}
function removeListItem$1(list, el) {
  const index = list.indexOf(el);
  if (index > -1) list.splice(index, 1);
}
function _ngModelWarning(name, type, instance, warningConfig) {
  if (warningConfig === "never") return;
  if ((warningConfig === null || warningConfig === "once") && !type._ngModelWarningSentOnce || warningConfig === "always" && !instance._ngModelWarningSent) {
    console.warn(ngModelWarning(name));
    type._ngModelWarningSentOnce = true;
    instance._ngModelWarningSent = true;
  }
}
function toInteger(value) {
  return typeof value === "number" ? value : parseInt(value, 10);
}
function toFloat(value) {
  return typeof value === "number" ? value : parseFloat(value);
}
var AbstractValidatorDirective = class _AbstractValidatorDirective {
  _validator = nullValidator;
  _onChange;
  get _enabled() {
    return this.enabledReactive();
  }
  enabledReactive = signal(void 0, ...ngDevMode ? [{
    debugName: "enabledReactive"
  }] : []);
  ngOnChanges(changes) {
    if (this.inputName in changes) {
      const input = this.normalizeInput(changes[this.inputName].currentValue);
      const enabled = this.enabled(input);
      this.enabledReactive.set(enabled);
      this._validator = enabled ? this.createValidator(input) : nullValidator;
      this._onChange?.();
    }
  }
  validate(control) {
    return this._validator(control);
  }
  registerOnValidatorChange(fn) {
    this._onChange = fn;
  }
  enabled(input) {
    return input != null;
  }
  static \u0275fac = function AbstractValidatorDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AbstractValidatorDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AbstractValidatorDirective,
    features: [\u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AbstractValidatorDirective, [{
    type: Directive
  }], null, null);
})();
var MAX_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MaxValidator),
  multi: true
};
var MaxValidator = class _MaxValidator extends AbstractValidatorDirective {
  max;
  inputName = "max";
  normalizeInput = (input) => toFloat(input);
  createValidator = (max) => maxValidator(max);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MaxValidator_BaseFactory = void 0;
    return function MaxValidator_Factory(__ngFactoryType__) {
      return (\u0275MaxValidator_BaseFactory || (\u0275MaxValidator_BaseFactory = \u0275\u0275getInheritedFactory(_MaxValidator)))(__ngFactoryType__ || _MaxValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MaxValidator,
    selectors: [["input", "type", "number", "max", "", "formControlName", ""], ["input", "type", "number", "max", "", "formControl", ""], ["input", "type", "number", "max", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MaxValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("max", ctx._enabled ? ctx.max : null);
      }
    },
    inputs: {
      max: "max"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([MAX_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MaxValidator, [{
    type: Directive,
    args: [{
      selector: "input[type=number][max][formControlName],input[type=number][max][formControl],input[type=number][max][ngModel]",
      providers: [MAX_VALIDATOR],
      host: {
        "[attr.max]": "_enabled ? max : null"
      },
      standalone: false
    }]
  }], null, {
    max: [{
      type: Input
    }]
  });
})();
var MIN_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MinValidator),
  multi: true
};
var MinValidator = class _MinValidator extends AbstractValidatorDirective {
  min;
  inputName = "min";
  normalizeInput = (input) => toFloat(input);
  createValidator = (min) => minValidator(min);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MinValidator_BaseFactory = void 0;
    return function MinValidator_Factory(__ngFactoryType__) {
      return (\u0275MinValidator_BaseFactory || (\u0275MinValidator_BaseFactory = \u0275\u0275getInheritedFactory(_MinValidator)))(__ngFactoryType__ || _MinValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MinValidator,
    selectors: [["input", "type", "number", "min", "", "formControlName", ""], ["input", "type", "number", "min", "", "formControl", ""], ["input", "type", "number", "min", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MinValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("min", ctx._enabled ? ctx.min : null);
      }
    },
    inputs: {
      min: "min"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([MIN_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MinValidator, [{
    type: Directive,
    args: [{
      selector: "input[type=number][min][formControlName],input[type=number][min][formControl],input[type=number][min][ngModel]",
      providers: [MIN_VALIDATOR],
      host: {
        "[attr.min]": "_enabled ? min : null"
      },
      standalone: false
    }]
  }], null, {
    min: [{
      type: Input
    }]
  });
})();
var REQUIRED_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => RequiredValidator),
  multi: true
};
var CHECKBOX_REQUIRED_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => CheckboxRequiredValidator),
  multi: true
};
var RequiredValidator = class _RequiredValidator extends AbstractValidatorDirective {
  required;
  inputName = "required";
  normalizeInput = booleanAttribute;
  createValidator = (input) => requiredValidator;
  enabled(input) {
    return input;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275RequiredValidator_BaseFactory = void 0;
    return function RequiredValidator_Factory(__ngFactoryType__) {
      return (\u0275RequiredValidator_BaseFactory || (\u0275RequiredValidator_BaseFactory = \u0275\u0275getInheritedFactory(_RequiredValidator)))(__ngFactoryType__ || _RequiredValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _RequiredValidator,
    selectors: [["", "required", "", "formControlName", "", 3, "type", "checkbox"], ["", "required", "", "formControl", "", 3, "type", "checkbox"], ["", "required", "", "ngModel", "", 3, "type", "checkbox"]],
    hostVars: 1,
    hostBindings: function RequiredValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("required", ctx._enabled ? "" : null);
      }
    },
    inputs: {
      required: "required"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([REQUIRED_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RequiredValidator, [{
    type: Directive,
    args: [{
      selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]",
      providers: [REQUIRED_VALIDATOR],
      host: {
        "[attr.required]": '_enabled ? "" : null'
      },
      standalone: false
    }]
  }], null, {
    required: [{
      type: Input
    }]
  });
})();
var CheckboxRequiredValidator = class _CheckboxRequiredValidator extends RequiredValidator {
  createValidator = (input) => requiredTrueValidator;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275CheckboxRequiredValidator_BaseFactory = void 0;
    return function CheckboxRequiredValidator_Factory(__ngFactoryType__) {
      return (\u0275CheckboxRequiredValidator_BaseFactory || (\u0275CheckboxRequiredValidator_BaseFactory = \u0275\u0275getInheritedFactory(_CheckboxRequiredValidator)))(__ngFactoryType__ || _CheckboxRequiredValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CheckboxRequiredValidator,
    selectors: [["input", "type", "checkbox", "required", "", "formControlName", ""], ["input", "type", "checkbox", "required", "", "formControl", ""], ["input", "type", "checkbox", "required", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function CheckboxRequiredValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("required", ctx._enabled ? "" : null);
      }
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([CHECKBOX_REQUIRED_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckboxRequiredValidator, [{
    type: Directive,
    args: [{
      selector: "input[type=checkbox][required][formControlName],input[type=checkbox][required][formControl],input[type=checkbox][required][ngModel]",
      providers: [CHECKBOX_REQUIRED_VALIDATOR],
      host: {
        "[attr.required]": '_enabled ? "" : null'
      },
      standalone: false
    }]
  }], null, null);
})();
var EMAIL_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => EmailValidator),
  multi: true
};
var EmailValidator = class _EmailValidator extends AbstractValidatorDirective {
  email;
  inputName = "email";
  normalizeInput = booleanAttribute;
  createValidator = (input) => emailValidator;
  enabled(input) {
    return input;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275EmailValidator_BaseFactory = void 0;
    return function EmailValidator_Factory(__ngFactoryType__) {
      return (\u0275EmailValidator_BaseFactory || (\u0275EmailValidator_BaseFactory = \u0275\u0275getInheritedFactory(_EmailValidator)))(__ngFactoryType__ || _EmailValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _EmailValidator,
    selectors: [["", "email", "", "formControlName", ""], ["", "email", "", "formControl", ""], ["", "email", "", "ngModel", ""]],
    inputs: {
      email: "email"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([EMAIL_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmailValidator, [{
    type: Directive,
    args: [{
      selector: "[email][formControlName],[email][formControl],[email][ngModel]",
      providers: [EMAIL_VALIDATOR],
      standalone: false
    }]
  }], null, {
    email: [{
      type: Input
    }]
  });
})();
var MIN_LENGTH_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MinLengthValidator),
  multi: true
};
var MinLengthValidator = class _MinLengthValidator extends AbstractValidatorDirective {
  minlength;
  inputName = "minlength";
  normalizeInput = (input) => toInteger(input);
  createValidator = (minlength) => minLengthValidator(minlength);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MinLengthValidator_BaseFactory = void 0;
    return function MinLengthValidator_Factory(__ngFactoryType__) {
      return (\u0275MinLengthValidator_BaseFactory || (\u0275MinLengthValidator_BaseFactory = \u0275\u0275getInheritedFactory(_MinLengthValidator)))(__ngFactoryType__ || _MinLengthValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MinLengthValidator,
    selectors: [["", "minlength", "", "formControlName", ""], ["", "minlength", "", "formControl", ""], ["", "minlength", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MinLengthValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("minlength", ctx._enabled ? ctx.minlength : null);
      }
    },
    inputs: {
      minlength: "minlength"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([MIN_LENGTH_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MinLengthValidator, [{
    type: Directive,
    args: [{
      selector: "[minlength][formControlName],[minlength][formControl],[minlength][ngModel]",
      providers: [MIN_LENGTH_VALIDATOR],
      host: {
        "[attr.minlength]": "_enabled ? minlength : null"
      },
      standalone: false
    }]
  }], null, {
    minlength: [{
      type: Input
    }]
  });
})();
var MAX_LENGTH_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => MaxLengthValidator),
  multi: true
};
var MaxLengthValidator = class _MaxLengthValidator extends AbstractValidatorDirective {
  maxlength;
  inputName = "maxlength";
  normalizeInput = (input) => toInteger(input);
  createValidator = (maxlength) => maxLengthValidator(maxlength);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MaxLengthValidator_BaseFactory = void 0;
    return function MaxLengthValidator_Factory(__ngFactoryType__) {
      return (\u0275MaxLengthValidator_BaseFactory || (\u0275MaxLengthValidator_BaseFactory = \u0275\u0275getInheritedFactory(_MaxLengthValidator)))(__ngFactoryType__ || _MaxLengthValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MaxLengthValidator,
    selectors: [["", "maxlength", "", "formControlName", ""], ["", "maxlength", "", "formControl", ""], ["", "maxlength", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function MaxLengthValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("maxlength", ctx._enabled ? ctx.maxlength : null);
      }
    },
    inputs: {
      maxlength: "maxlength"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([MAX_LENGTH_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MaxLengthValidator, [{
    type: Directive,
    args: [{
      selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]",
      providers: [MAX_LENGTH_VALIDATOR],
      host: {
        "[attr.maxlength]": "_enabled ? maxlength : null"
      },
      standalone: false
    }]
  }], null, {
    maxlength: [{
      type: Input
    }]
  });
})();
var PATTERN_VALIDATOR = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => PatternValidator),
  multi: true
};
var PatternValidator = class _PatternValidator extends AbstractValidatorDirective {
  pattern;
  inputName = "pattern";
  normalizeInput = (input) => input;
  createValidator = (input) => patternValidator(input);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275PatternValidator_BaseFactory = void 0;
    return function PatternValidator_Factory(__ngFactoryType__) {
      return (\u0275PatternValidator_BaseFactory || (\u0275PatternValidator_BaseFactory = \u0275\u0275getInheritedFactory(_PatternValidator)))(__ngFactoryType__ || _PatternValidator);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _PatternValidator,
    selectors: [["", "pattern", "", "formControlName", ""], ["", "pattern", "", "formControl", ""], ["", "pattern", "", "ngModel", ""]],
    hostVars: 1,
    hostBindings: function PatternValidator_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("pattern", ctx._enabled ? ctx.pattern : null);
      }
    },
    inputs: {
      pattern: "pattern"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([PATTERN_VALIDATOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PatternValidator, [{
    type: Directive,
    args: [{
      selector: "[pattern][formControlName],[pattern][formControl],[pattern][ngModel]",
      providers: [PATTERN_VALIDATOR],
      host: {
        "[attr.pattern]": "_enabled ? pattern : null"
      },
      standalone: false
    }]
  }], null, {
    pattern: [{
      type: Input
    }]
  });
})();
var NG_CONTROL_INTEGRATION_PROVIDER = {
  provide: \u0275FORM_CONTROL_INTEGRATION,
  useFactory: () => {
    const control = inject(NgControl, {
      self: true
    });
    return {
      setParseErrors: (source) => {
        control.setParseErrorSource(source);
      },
      set onReset(callback) {
        control.onReset = callback;
      }
    };
  }
};
var NgControl = class extends AbstractControlDirective {
  _parent = null;
  name = null;
  valueAccessor = null;
  isCustomControlBased = false;
  userOnReset;
  resetSubscription;
  set onReset(callback) {
    this.userOnReset = callback;
    this.resetSubscription?.unsubscribe();
    this.resetSubscription = void 0;
    if (this.control) {
      this.resetSubscription = this.control.events.subscribe((event) => {
        if (event instanceof FormResetEvent && this.control) {
          this.userOnReset?.(this.control.value);
        }
      });
      this.subscription?.add(this.resetSubscription);
    }
  }
  isNativeFormElement = false;
  rawValueAccessors;
  _selectedValueAccessor = null;
  get selectedValueAccessor() {
    return this._selectedValueAccessor ??= selectValueAccessor(this, this.rawValueAccessors);
  }
  parseErrorsValidator = null;
  renderer;
  injector;
  requiredValidatorViaDi;
  subscription;
  customControlBindings = null;
  pendingCustomValue = void 0;
  hasPendingCustomValue = false;
  constructor(injector, renderer, rawValueAccessors) {
    super();
    this.injector = injector;
    this.renderer = renderer;
    this.rawValueAccessors = rawValueAccessors;
    this.injector?.get(DestroyRef)?.onDestroy(() => {
      this.removeParseErrorsValidator(this.control);
      this.subscription?.unsubscribe();
    });
  }
  setupCustomControl() {
    this.subscription?.unsubscribe();
    const control = this.control;
    const cdr = this.injector?.get(ChangeDetectorRef);
    if (!control || !cdr) {
      return;
    }
    setUpValidators(control, this);
    const markForCheck = cdr.markForCheck.bind(cdr);
    this.subscription = new Subscription();
    this.subscription.add(() => this.discardPendingCustomValue(control));
    if (typeof control.registerOnChange === "function") {
      const onControlChange = (newValue, emitModelEvent) => {
        this.discardPendingCustomValue(control);
        if (emitModelEvent) {
          this.viewToModelUpdate(newValue);
        }
        markForCheck();
      };
      control.registerOnChange(onControlChange);
      this.subscription.add(() => control._unregisterOnChange(onControlChange));
    }
    this.subscription.add(control.valueChanges.subscribe(markForCheck));
    this.subscription.add(control.statusChanges.subscribe(markForCheck));
    this.resetSubscription?.unsubscribe();
    this.resetSubscription = void 0;
    if (this.userOnReset) {
      this.resetSubscription = control.events.subscribe((event) => {
        if (event instanceof FormResetEvent && this.control) {
          this.userOnReset?.(this.control.value);
        }
      });
      this.subscription.add(this.resetSubscription);
    }
    if (this.parseErrorsValidator) {
      control.addValidators(this.parseErrorsValidator);
    }
  }
  ngControlCreate(host) {
    const hasNgNoCva = host.nativeElement.hasAttribute?.("ngNoCva");
    const hasCva = !hasNgNoCva && (this.rawValueAccessors && this.rawValueAccessors.length > 0 || this.valueAccessor !== null);
    if (hasCva || !host.customControl) {
      return;
    }
    this.isCustomControlBased = true;
    host.listenToCustomControlModel((value) => {
      const control = this.control;
      if (!control) {
        return;
      }
      control._pendingValue = value;
      control._pendingChange = true;
      control._pendingDirty = true;
      this.pendingCustomValue = value;
      this.hasPendingCustomValue = true;
      if (control.updateOn === "change") {
        this.updateControlFromCustom(control);
      }
    });
    host.listenToCustomControlOutput("touch", () => {
      const control = this.control;
      if (!control) {
        return;
      }
      control._pendingTouched = true;
      if (control.updateOn === "blur" && control._pendingChange) {
        this.updateControlFromCustom(control);
      }
      if (control.updateOn !== "submit") {
        control.markAsTouched();
      }
    });
    this.customControlBindings = {};
    this.isNativeFormElement = isNativeFormElement(host.nativeElement);
    this.requiredValidatorViaDi = this._rawValidators.find((v9) => v9 instanceof RequiredValidator);
  }
  updateControlFromCustom(control) {
    const value = control._pendingValue;
    control._pendingChange = false;
    this.clearPendingCustomValue();
    if (this.customControlBindings) {
      this.customControlBindings.value = value;
    }
    if (control._pendingDirty) {
      control.markAsDirty();
    }
    control.setValue(value, {
      emitModelToViewChange: false
    });
    this.viewToModelUpdate(control.value);
  }
  discardPendingCustomValue(control) {
    if (!this.hasPendingCustomValue) {
      return;
    }
    if (this.customControlBindings) {
      this.customControlBindings.value = this.pendingCustomValue;
    }
    this.clearPendingCustomValue();
    control._pendingValue = control.value;
    control._pendingChange = false;
    control._pendingDirty = false;
  }
  clearPendingCustomValue() {
    this.pendingCustomValue = void 0;
    this.hasPendingCustomValue = false;
  }
  ngControlUpdate(host) {
    if (!this.isCustomControlBased) {
      return;
    }
    const control = this.control;
    const bindings = this.customControlBindings;
    if (!control || !bindings) {
      return;
    }
    if (this.hasPendingCustomValue && !control._pendingChange) {
      bindings.value = this.pendingCustomValue;
      this.clearPendingCustomValue();
    }
    control._status();
    control._errors();
    if (!Object.is(bindings.value, control.value)) {
      this.discardPendingCustomValue(control);
      bindings.value = control.value;
      host.setCustomControlModelInput(control.value);
    }
    this.bindControlProperty(host, bindings, "touched", control.touched);
    this.bindControlProperty(host, bindings, "dirty", control.dirty);
    this.bindControlProperty(host, bindings, "valid", control.valid);
    this.bindControlProperty(host, bindings, "invalid", control.invalid);
    this.bindControlProperty(host, bindings, "pending", control.pending);
    this.bindControlProperty(host, bindings, "disabled", control.disabled);
    const requiredValidator2 = this.requiredValidatorViaDi;
    if (requiredValidator2) {
      const required = this.isRequired;
      host.setInputOnDirectives("required", required, (current, directive) => directive !== requiredValidator2 && current !== required);
    } else {
      this.bindControlProperty(host, bindings, "required", this.isRequired);
    }
    const errorObject = control.errors;
    if (bindings.errors !== errorObject) {
      bindings.errors = errorObject;
      const errorArray = this._convertErrors(errorObject);
      host.setInputOnDirectives("errors", errorArray);
    }
  }
  get isRequired() {
    return (this.requiredValidatorViaDi?._enabled || this.control?._hasRequired()) ?? false;
  }
  bindControlProperty(host, bindings, name, value) {
    if (bindings[name] === value) {
      return;
    }
    bindings[name] = value;
    const wasSet = host.setInputOnDirectives(name, value);
    if (this.isNativeFormElement && !wasSet && (name === "disabled" || name === "required") && this.renderer) {
      setNativeDomProperty(this.renderer, host.nativeElement, name, value);
    }
  }
  _convertErrors(errors) {
    if (errors === null) {
      return [];
    }
    const control = this.control;
    return Object.entries(errors).map(([kind, context]) => {
      return new ReactiveValidationError({
        context,
        kind,
        control
      });
    });
  }
  setParseErrorSource(parseErrors) {
    if (parseErrors === void 0) {
      return;
    }
    let lastSeenErrors = null;
    const convertedParseErrors = computed(() => {
      const rawErrors = parseErrors();
      if (rawErrors.length === 0) {
        return null;
      }
      return rawErrors.reduce((acc, err) => {
        acc[err.kind] = err;
        return acc;
      }, {});
    }, ...ngDevMode ? [{
      debugName: "convertedParseErrors"
    }] : []);
    this.parseErrorsValidator = () => {
      lastSeenErrors = untracked(convertedParseErrors);
      return lastSeenErrors;
    };
    effect(() => {
      const currentErrors = convertedParseErrors();
      if (currentErrors !== lastSeenErrors) {
        lastSeenErrors = currentErrors;
        this.control?.updateValueAndValidity({
          emitEvent: false
        });
        this.injector?.get(ChangeDetectorRef)?.markForCheck();
      }
    }, {
      injector: this.injector
    });
  }
  removeParseErrorsValidator(control) {
    if (this.parseErrorsValidator) {
      control?.removeValidators(this.parseErrorsValidator);
      control?.updateValueAndValidity({
        emitEvent: false
      });
    }
  }
};
var AbstractControlStatus = class {
  _cd;
  constructor(cd) {
    this._cd = cd;
  }
  get isTouched() {
    this._cd?.control?._touched?.();
    return !!this._cd?.control?.touched;
  }
  get isUntouched() {
    return !!this._cd?.control?.untouched;
  }
  get isPristine() {
    this._cd?.control?._pristine?.();
    return !!this._cd?.control?.pristine;
  }
  get isDirty() {
    return !!this._cd?.control?.dirty;
  }
  get isValid() {
    this._cd?.control?._status?.();
    return !!this._cd?.control?.valid;
  }
  get isInvalid() {
    return !!this._cd?.control?.invalid;
  }
  get isPending() {
    return !!this._cd?.control?.pending;
  }
  get isSubmitted() {
    this._cd?._submitted?.();
    return !!this._cd?.submitted;
  }
};
var ngControlStatusHost = {
  "[class.ng-untouched]": "isUntouched",
  "[class.ng-touched]": "isTouched",
  "[class.ng-pristine]": "isPristine",
  "[class.ng-dirty]": "isDirty",
  "[class.ng-valid]": "isValid",
  "[class.ng-invalid]": "isInvalid",
  "[class.ng-pending]": "isPending"
};
var NgControlStatus = class _NgControlStatus extends AbstractControlStatus {
  constructor(cd) {
    super(cd);
  }
  static \u0275fac = function NgControlStatus_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgControlStatus)(\u0275\u0275directiveInject(NgControl, 2));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgControlStatus,
    selectors: [["", "formControlName", ""], ["", "ngModel", ""], ["", "formControl", ""]],
    hostVars: 14,
    hostBindings: function NgControlStatus_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("ng-untouched", ctx.isUntouched)("ng-touched", ctx.isTouched)("ng-pristine", ctx.isPristine)("ng-dirty", ctx.isDirty)("ng-valid", ctx.isValid)("ng-invalid", ctx.isInvalid)("ng-pending", ctx.isPending);
      }
    },
    standalone: false,
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgControlStatus, [{
    type: Directive,
    args: [{
      selector: "[formControlName],[ngModel],[formControl]",
      host: ngControlStatusHost,
      standalone: false
    }]
  }], () => [{
    type: NgControl,
    decorators: [{
      type: Self
    }]
  }], null);
})();
var NgControlStatusGroup = class _NgControlStatusGroup extends AbstractControlStatus {
  constructor(cd) {
    super(cd);
  }
  static \u0275fac = function NgControlStatusGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgControlStatusGroup)(\u0275\u0275directiveInject(ControlContainer, 10));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgControlStatusGroup,
    selectors: [["", "formGroupName", ""], ["", "formArrayName", ""], ["", "ngModelGroup", ""], ["", "formGroup", ""], ["", "formArray", ""], ["form", 3, "ngNoForm", ""], ["", "ngForm", ""]],
    hostVars: 16,
    hostBindings: function NgControlStatusGroup_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("ng-untouched", ctx.isUntouched)("ng-touched", ctx.isTouched)("ng-pristine", ctx.isPristine)("ng-dirty", ctx.isDirty)("ng-valid", ctx.isValid)("ng-invalid", ctx.isInvalid)("ng-pending", ctx.isPending)("ng-submitted", ctx.isSubmitted);
      }
    },
    standalone: false,
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgControlStatusGroup, [{
    type: Directive,
    args: [{
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]",
      host: __spreadProps(__spreadValues({}, ngControlStatusHost), {
        "[class.ng-submitted]": "isSubmitted"
      }),
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }]
  }], null);
})();
var FormGroup = class extends AbstractControl {
  constructor(controls, validatorOrOpts, asyncValidator) {
    super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
    (typeof ngDevMode === "undefined" || ngDevMode) && validateFormGroupControls(controls);
    this.controls = controls;
    this._initObservables();
    this._setUpdateStrategy(validatorOrOpts);
    this._setUpControls();
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: !!this.asyncValidator
    });
  }
  controls;
  registerControl(name, control) {
    const existingControl = this._find(name);
    if (existingControl) return existingControl;
    this.controls[name] = control;
    control.setParent(this);
    control._registerOnCollectionChange(this._onCollectionChange);
    return control;
  }
  addControl(name, control, options = {}) {
    this.registerControl(name, control);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  removeControl(name, options = {}) {
    const existingControl = this._find(name);
    if (existingControl) existingControl._registerOnCollectionChange(() => {
    });
    delete this.controls[name];
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  setControl(name, control, options = {}) {
    const existingControl = this._find(name);
    if (existingControl) existingControl._registerOnCollectionChange(() => {
    });
    delete this.controls[name];
    if (control) this.registerControl(name, control);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  contains(controlName) {
    return this._find(controlName)?.enabled === true;
  }
  setValue(value, options = {}) {
    untracked(() => {
      assertAllValuesPresent(this, true, value);
      Object.keys(value).forEach((name) => {
        assertControlPresent(this, true, name);
        this.controls[name].setValue(value[name], {
          onlySelf: true,
          emitEvent: options.emitEvent
        });
      });
      this.updateValueAndValidity(options);
    });
  }
  patchValue(value, options = {}) {
    if (value == null) return;
    Object.keys(value).forEach((name) => {
      const existingControl = this._find(name);
      if (existingControl) {
        existingControl.patchValue(value[name], {
          onlySelf: true,
          emitEvent: options.emitEvent
        });
      }
    });
    this.updateValueAndValidity(options);
  }
  reset(value = {}, options = {}) {
    this._forEachChild((control, name) => {
      control.reset(value ? value[name] : null, __spreadProps(__spreadValues({}, options), {
        onlySelf: true
      }));
    });
    this._updatePristine(options, this);
    this._updateTouched(options, this);
    this.updateValueAndValidity(options);
    if (options?.emitEvent !== false) {
      this._events.next(new FormResetEvent(this));
    }
  }
  getRawValue() {
    return this._reduceChildren({}, (acc, control, name) => {
      acc[name] = control.getRawValue();
      return acc;
    });
  }
  _syncPendingControls() {
    let subtreeUpdated = this._reduceChildren(false, (updated, child) => {
      return child._syncPendingControls() ? true : updated;
    });
    if (subtreeUpdated) this.updateValueAndValidity({
      onlySelf: true
    });
    return subtreeUpdated;
  }
  _forEachChild(cb) {
    Object.keys(this.controls).forEach((key) => {
      const control = this.controls[key];
      control && cb(control, key);
    });
  }
  _setUpControls() {
    this._forEachChild((control) => {
      control.setParent(this);
      control._registerOnCollectionChange(this._onCollectionChange);
    });
  }
  _updateValue() {
    this.value = this._reduceValue();
  }
  _anyControls(condition) {
    for (const [controlName, control] of Object.entries(this.controls)) {
      if (this.contains(controlName) && condition(control)) {
        return true;
      }
    }
    return false;
  }
  _reduceValue() {
    let acc = {};
    return this._reduceChildren(acc, (acc2, control, name) => {
      if (control.enabled || this.disabled) {
        acc2[name] = control.value;
      }
      return acc2;
    });
  }
  _reduceChildren(initValue, fn) {
    let res = initValue;
    this._forEachChild((control, name) => {
      res = fn(res, control, name);
    });
    return res;
  }
  _allControlsDisabled() {
    for (const controlName of Object.keys(this.controls)) {
      if (this.controls[controlName].enabled) {
        return false;
      }
    }
    return Object.keys(this.controls).length > 0 || this.disabled;
  }
  _find(name) {
    return hasOwnControl(this.controls, name) ? this.controls[name] : null;
  }
};
function validateFormGroupControls(controls) {
  const invalidKeys = Object.keys(controls).filter((key) => key.includes("."));
  if (invalidKeys.length > 0) {
    console.warn(`FormGroup keys cannot include \`.\`, please replace the keys for: ${invalidKeys.join(",")}.`);
  }
}
var FormRecord = class extends FormGroup {
};
var formDirectiveProvider$2 = {
  provide: ControlContainer,
  useExisting: forwardRef(() => NgForm)
};
var resolvedPromise$1 = /* @__PURE__ */ (() => Promise.resolve())();
var NgForm = class _NgForm extends ControlContainer {
  callSetDisabledState;
  get submitted() {
    return untracked(this.submittedReactive);
  }
  _submitted = computed(() => this.submittedReactive(), ...ngDevMode ? [{
    debugName: "_submitted"
  }] : []);
  submittedReactive = signal(false, ...ngDevMode ? [{
    debugName: "submittedReactive"
  }] : []);
  _directives = /* @__PURE__ */ new Set();
  form;
  ngSubmit = new EventEmitter();
  options;
  constructor(validators, asyncValidators, callSetDisabledState) {
    super();
    this.callSetDisabledState = callSetDisabledState;
    this.form = new FormGroup({}, composeValidators(validators), composeAsyncValidators(asyncValidators));
  }
  ngAfterViewInit() {
    this._setUpdateStrategy();
  }
  get formDirective() {
    return this;
  }
  get control() {
    return this.form;
  }
  get path() {
    return [];
  }
  get controls() {
    return this.form.controls;
  }
  addControl(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      dir.control = container.registerControl(dir.name, dir.control);
      dir._setupWithForm(this.callSetDisabledState);
      dir.control.updateValueAndValidity({
        emitEvent: false
      });
      this._directives.add(dir);
    });
  }
  getControl(dir) {
    return this.form.get(dir.path);
  }
  removeControl(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      container?.removeControl(dir.name);
      this._directives.delete(dir);
    });
  }
  addFormGroup(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      const group = new FormGroup({});
      setUpFormContainer(group, dir);
      container.registerControl(dir.name, group);
      group.updateValueAndValidity({
        emitEvent: false
      });
    });
  }
  removeFormGroup(dir) {
    resolvedPromise$1.then(() => {
      const container = this._findContainer(dir.path);
      container?.removeControl?.(dir.name);
    });
  }
  getFormGroup(dir) {
    return this.form.get(dir.path);
  }
  updateModel(dir, value) {
    resolvedPromise$1.then(() => {
      const ctrl = this.form.get(dir.path);
      ctrl.setValue(value);
    });
  }
  setValue(value) {
    this.control.setValue(value);
  }
  onSubmit($event) {
    this.submittedReactive.set(true);
    syncPendingControls(this.form, this._directives);
    this.ngSubmit.emit($event);
    this.form._events.next(new FormSubmittedEvent(this.control));
    return $event?.target?.method === "dialog";
  }
  onReset() {
    this.resetForm();
  }
  resetForm(value = void 0) {
    this.form.reset(value);
    this.submittedReactive.set(false);
  }
  _setUpdateStrategy() {
    if (this.options && this.options.updateOn != null) {
      this.form._updateOn = this.options.updateOn;
    }
  }
  _findContainer(path) {
    path.pop();
    return path.length ? this.form.get(path) : this.form;
  }
  static \u0275fac = function NgForm_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgForm)(\u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10), \u0275\u0275directiveInject(CALL_SET_DISABLED_STATE, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgForm,
    selectors: [["form", 3, "ngNoForm", "", 3, "formGroup", "", 3, "formArray", ""], ["ng-form"], ["", "ngForm", ""]],
    hostBindings: function NgForm_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("submit", function NgForm_submit_HostBindingHandler($event) {
          return ctx.onSubmit($event);
        })("reset", function NgForm_reset_HostBindingHandler() {
          return ctx.onReset();
        });
      }
    },
    inputs: {
      options: [0, "ngFormOptions", "options"]
    },
    outputs: {
      ngSubmit: "ngSubmit"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formDirectiveProvider$2]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgForm, [{
    type: Directive,
    args: [{
      selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
      providers: [formDirectiveProvider$2],
      host: {
        "(submit)": "onSubmit($event)",
        "(reset)": "onReset()"
      },
      outputs: ["ngSubmit"],
      exportAs: "ngForm",
      standalone: false
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }], {
    options: [{
      type: Input,
      args: ["ngFormOptions"]
    }]
  });
})();
function removeListItem(list, el) {
  const index = list.indexOf(el);
  if (index > -1) list.splice(index, 1);
}
function isFormControlState(formState) {
  return typeof formState === "object" && formState !== null && Object.keys(formState).length === 2 && "value" in formState && "disabled" in formState;
}
var FormControl = class FormControl2 extends AbstractControl {
  defaultValue = null;
  _onChange = [];
  _pendingValue;
  _pendingChange = false;
  constructor(formState = null, validatorOrOpts, asyncValidator) {
    super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
    this._applyFormState(formState);
    this._setUpdateStrategy(validatorOrOpts);
    this._initObservables();
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: !!this.asyncValidator
    });
    if (isOptionsObj(validatorOrOpts) && (validatorOrOpts.nonNullable || validatorOrOpts.initialValueIsDefault)) {
      if (isFormControlState(formState)) {
        this.defaultValue = formState.value;
      } else {
        this.defaultValue = formState;
      }
    }
  }
  setValue(value, options = {}) {
    untracked(() => {
      this.value = this._pendingValue = value;
      if (this._onChange.length && options.emitModelToViewChange !== false) {
        this._onChange.forEach((changeFn) => changeFn(this.value, options.emitViewToModelChange !== false));
      }
      this.updateValueAndValidity(options);
    });
  }
  patchValue(value, options = {}) {
    this.setValue(value, options);
  }
  reset(formState = this.defaultValue, options = {}) {
    this._applyFormState(formState);
    this.markAsPristine(options);
    this.markAsUntouched(options);
    this.setValue(this.value, options);
    if (options.overwriteDefaultValue) {
      this.defaultValue = this.value;
    }
    this._pendingChange = false;
    if (options?.emitEvent !== false) {
      this._events.next(new FormResetEvent(this));
    }
  }
  _updateValue() {
  }
  _anyControls(condition) {
    return false;
  }
  _allControlsDisabled() {
    return this.disabled;
  }
  registerOnChange(fn) {
    this._onChange.push(fn);
  }
  _unregisterOnChange(fn) {
    removeListItem(this._onChange, fn);
  }
  registerOnDisabledChange(fn) {
    this._onDisabledChange.push(fn);
  }
  _unregisterOnDisabledChange(fn) {
    removeListItem(this._onDisabledChange, fn);
  }
  _forEachChild(cb) {
  }
  _syncPendingControls() {
    if (this.updateOn === "submit") {
      if (this._pendingDirty) this.markAsDirty();
      if (this._pendingTouched) this.markAsTouched();
      if (this._pendingChange) {
        this.setValue(this._pendingValue, {
          onlySelf: true,
          emitModelToViewChange: false
        });
        return true;
      }
    }
    return false;
  }
  _applyFormState(formState) {
    if (isFormControlState(formState)) {
      this.value = this._pendingValue = formState.value;
      formState.disabled ? this.disable({
        onlySelf: true,
        emitEvent: false
      }) : this.enable({
        onlySelf: true,
        emitEvent: false
      });
    } else {
      this.value = this._pendingValue = formState;
    }
  }
};
var isFormControl = (control) => control instanceof FormControl;
var AbstractFormGroupDirective = class _AbstractFormGroupDirective extends ControlContainer {
  _parent;
  ngOnInit() {
    this._checkParentType();
    this.formDirective.addFormGroup(this);
  }
  ngOnDestroy() {
    this.formDirective?.removeFormGroup(this);
  }
  get control() {
    return this.formDirective.getFormGroup(this);
  }
  get path() {
    return controlPath(this.name == null ? this.name : this.name.toString(), this._parent);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  _checkParentType() {
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275AbstractFormGroupDirective_BaseFactory = void 0;
    return function AbstractFormGroupDirective_Factory(__ngFactoryType__) {
      return (\u0275AbstractFormGroupDirective_BaseFactory || (\u0275AbstractFormGroupDirective_BaseFactory = \u0275\u0275getInheritedFactory(_AbstractFormGroupDirective)))(__ngFactoryType__ || _AbstractFormGroupDirective);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AbstractFormGroupDirective,
    standalone: false,
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AbstractFormGroupDirective, [{
    type: Directive,
    args: [{
      standalone: false
    }]
  }], null, null);
})();
function modelParentException() {
  return new RuntimeError(1350, `
    ngModel cannot be used to register form controls with a parent formGroup directive.  Try using
    formGroup's partner directive "formControlName" instead.  Example:

    ${formControlNameExample}

    Or, if you'd like to avoid registering this form control, indicate that it's standalone in ngModelOptions:

    Example:

    ${ngModelWithFormGroupExample}`);
}
function formGroupNameException() {
  return new RuntimeError(1351, `
    ngModel cannot be used to register form controls with a parent formGroupName or formArrayName directive.

    Option 1: Use formControlName instead of ngModel (reactive strategy):

    ${formGroupNameExample}

    Option 2:  Update ngModel's parent be ngModelGroup (template-driven strategy):

    ${ngModelGroupExample}`);
}
function ngModelInChildComponentWarning(containerTypeName) {
  return formatRuntimeError(-1354, `ngModel on a form control inside a child component cannot register with the ${containerTypeName} in the parent component because @Host() stops injection at the component boundary. To register this control with the parent form, add viewProviders to the child component: @Component({ ..., viewProviders: [{ provide: ControlContainer, useExisting: ${containerTypeName} }] }). Or, to opt out of form registration, use [ngModelOptions]="{standalone: true}".`);
}
function missingNameException() {
  return new RuntimeError(1352, `If ngModel is used within a form tag, either the name attribute must be set or the form
    control must be defined as 'standalone' in ngModelOptions.

    Example 1: <input [(ngModel)]="person.firstName" name="first">
    Example 2: <input [(ngModel)]="person.firstName" [ngModelOptions]="{standalone: true}">`);
}
function modelGroupParentException() {
  return new RuntimeError(1353, `
    ngModelGroup cannot be used with a parent formGroup directive.

    Option 1: Use formGroupName instead of ngModelGroup (reactive strategy):

    ${formGroupNameExample}

    Option 2:  Use a regular form tag instead of the formGroup directive (template-driven strategy):

    ${ngModelGroupExample}`);
}
var modelGroupProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => NgModelGroup)
};
var NgModelGroup = class _NgModelGroup extends AbstractFormGroupDirective {
  name = "";
  constructor(parent, validators, asyncValidators) {
    super();
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  _checkParentType() {
    if (!(this._parent instanceof _NgModelGroup) && !(this._parent instanceof NgForm) && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw modelGroupParentException();
    }
  }
  static \u0275fac = function NgModelGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgModelGroup)(\u0275\u0275directiveInject(ControlContainer, 5), \u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgModelGroup,
    selectors: [["", "ngModelGroup", ""]],
    inputs: {
      name: [0, "ngModelGroup", "name"]
    },
    exportAs: ["ngModelGroup"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([modelGroupProvider]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgModelGroup, [{
    type: Directive,
    args: [{
      selector: "[ngModelGroup]",
      providers: [modelGroupProvider],
      exportAs: "ngModelGroup",
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }], {
    name: [{
      type: Input,
      args: ["ngModelGroup"]
    }]
  });
})();
var AbstractFormDirective = class _AbstractFormDirective extends ControlContainer {
  callSetDisabledState;
  get submitted() {
    return untracked(this._submittedReactive);
  }
  set submitted(value) {
    this._submittedReactive.set(value);
  }
  _submitted = computed(() => this._submittedReactive(), ...ngDevMode ? [{
    debugName: "_submitted"
  }] : []);
  _submittedReactive = signal(false, ...ngDevMode ? [{
    debugName: "_submittedReactive"
  }] : []);
  _oldForm;
  _onCollectionChange = () => this._updateDomValue();
  directives = [];
  constructor(validators, asyncValidators, callSetDisabledState) {
    super();
    this.callSetDisabledState = callSetDisabledState;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  ngOnChanges(changes) {
    this.onChanges(changes);
  }
  ngOnDestroy() {
    this.onDestroy();
  }
  onChanges(changes) {
    if (!this.form) {
      throw new RuntimeError(1052, ngDevMode && `formGroup expects a FormGroup instance. Please pass one in.

      Example:

      ${formControlNameExample}`);
    }
    if (Object.hasOwn(changes, "form")) {
      this._updateValidators();
      this._updateDomValue();
      this._updateRegistrations();
      this._oldForm = this.form;
    }
  }
  onDestroy() {
    if (this.form) {
      cleanUpValidators(this.form, this);
      if (this.form._onCollectionChange === this._onCollectionChange) {
        this.form._registerOnCollectionChange(() => {
        });
      }
    }
  }
  get formDirective() {
    return this;
  }
  get path() {
    return [];
  }
  addControl(dir) {
    const ctrl = this.form.get(dir.path);
    if (!ctrl) {
      throw new RuntimeError(-1055, ngDevMode && missingControlForPathError(this.form, dir.path));
    }
    dir._setupWithForm(ctrl, this.callSetDisabledState);
    ctrl.updateValueAndValidity({
      emitEvent: false
    });
    this.directives.push(dir);
    return ctrl;
  }
  getControl(dir) {
    return this.form.get(dir.path);
  }
  removeControl(dir) {
    cleanUpControl(dir.control || null, dir, false);
    removeListItem$1(this.directives, dir);
  }
  addFormGroup(dir) {
    this._setUpFormContainer(dir);
  }
  removeFormGroup(dir) {
    this._cleanUpFormContainer(dir);
  }
  getFormGroup(dir) {
    return this.form.get(dir.path);
  }
  getFormArray(dir) {
    return this.form.get(dir.path);
  }
  addFormArray(dir) {
    this._setUpFormContainer(dir);
  }
  removeFormArray(dir) {
    this._cleanUpFormContainer(dir);
  }
  updateModel(dir, value) {
    const ctrl = this.form.get(dir.path);
    ctrl.setValue(value);
  }
  onReset() {
    this.resetForm();
  }
  resetForm(value = void 0, options = {}) {
    this.form.reset(value, options);
    this._submittedReactive.set(false);
  }
  onSubmit($event) {
    this.submitted = true;
    syncPendingControls(this.form, this.directives);
    this.ngSubmit.emit($event);
    this.form._events.next(new FormSubmittedEvent(this.control));
    return $event?.target?.method === "dialog";
  }
  _updateDomValue() {
    this.directives.forEach((dir) => {
      const oldCtrl = dir.control;
      const newCtrl = this.form.get(dir.path);
      if (oldCtrl !== newCtrl) {
        cleanUpControl(oldCtrl || null, dir);
        if (isFormControl(newCtrl)) {
          dir._setupWithForm(newCtrl, this.callSetDisabledState);
        }
      }
    });
    this.form._updateTreeValidity({
      emitEvent: false
    });
  }
  _setUpFormContainer(dir) {
    const ctrl = this.form.get(dir.path);
    setUpFormContainer(ctrl, dir);
    ctrl.updateValueAndValidity({
      emitEvent: false
    });
  }
  _cleanUpFormContainer(dir) {
    const ctrl = this.form?.get(dir.path);
    if (ctrl) {
      const isControlUpdated = cleanUpFormContainer(ctrl, dir);
      if (isControlUpdated) {
        ctrl.updateValueAndValidity({
          emitEvent: false
        });
      }
    }
  }
  _updateRegistrations() {
    this.form._registerOnCollectionChange(this._onCollectionChange);
    this._oldForm?._registerOnCollectionChange(() => {
    });
  }
  _updateValidators() {
    setUpValidators(this.form, this);
    if (this._oldForm) {
      cleanUpValidators(this._oldForm, this);
    }
  }
  static \u0275fac = function AbstractFormDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AbstractFormDirective)(\u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10), \u0275\u0275directiveInject(CALL_SET_DISABLED_STATE, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AbstractFormDirective,
    features: [\u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AbstractFormDirective, [{
    type: Directive
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }], null);
})();
var formDirectiveProvider$1 = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormGroupDirective)
};
var FormGroupDirective = class _FormGroupDirective extends AbstractFormDirective {
  form = null;
  ngSubmit = new EventEmitter();
  get control() {
    return this.form;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275FormGroupDirective_BaseFactory = void 0;
    return function FormGroupDirective_Factory(__ngFactoryType__) {
      return (\u0275FormGroupDirective_BaseFactory || (\u0275FormGroupDirective_BaseFactory = \u0275\u0275getInheritedFactory(_FormGroupDirective)))(__ngFactoryType__ || _FormGroupDirective);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormGroupDirective,
    selectors: [["", "formGroup", ""]],
    hostBindings: function FormGroupDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("submit", function FormGroupDirective_submit_HostBindingHandler($event) {
          return ctx.onSubmit($event);
        })("reset", function FormGroupDirective_reset_HostBindingHandler() {
          return ctx.onReset();
        });
      }
    },
    inputs: {
      form: [0, "formGroup", "form"]
    },
    outputs: {
      ngSubmit: "ngSubmit"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formDirectiveProvider$1]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormGroupDirective, [{
    type: Directive,
    args: [{
      selector: "[formGroup]",
      providers: [formDirectiveProvider$1],
      host: {
        "(submit)": "onSubmit($event)",
        "(reset)": "onReset()"
      },
      exportAs: "ngForm",
      standalone: false
    }]
  }], null, {
    form: [{
      type: Input,
      args: ["formGroup"]
    }],
    ngSubmit: [{
      type: Output
    }]
  });
})();
var formControlBinding$1 = {
  provide: NgControl,
  useExisting: forwardRef(() => NgModel)
};
var resolvedPromise = /* @__PURE__ */ (() => Promise.resolve())();
var NgModel = class _NgModel extends NgControl {
  _changeDetectorRef;
  callSetDisabledState;
  control = new FormControl();
  static ngAcceptInputType_isDisabled;
  _registered = false;
  _ngModelInjector;
  viewModel;
  name = "";
  isDisabled;
  model;
  options;
  update = new EventEmitter();
  constructor(parent, validators, asyncValidators, valueAccessors, _changeDetectorRef, callSetDisabledState, injector, renderer) {
    super(injector, renderer, valueAccessors);
    this._changeDetectorRef = _changeDetectorRef;
    this.callSetDisabledState = callSetDisabledState;
    this._parent = parent;
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      this._ngModelInjector = injector;
    }
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  ngOnChanges(changes) {
    if (!this._registered && (typeof ngDevMode === "undefined" || ngDevMode) && this._parent === null && !this.options?.standalone) {
      const parentContainer = this._ngModelInjector?.get(ControlContainer, null);
      if (parentContainer != null) {
        const typeName = parentContainer instanceof NgForm ? "NgForm" : parentContainer instanceof FormGroupDirective ? "FormGroupDirective" : parentContainer instanceof NgModelGroup ? "NgModelGroup" : parentContainer.constructor.name || "ControlContainer";
        console.warn(ngModelInChildComponentWarning(typeName));
      }
    }
    this._checkForErrors();
    if (!this._registered || "name" in changes) {
      if (this._registered) {
        this._checkName();
        if (this.formDirective) {
          const oldName = changes["name"].previousValue;
          this.formDirective.removeControl({
            name: oldName,
            path: this._getPath(oldName)
          });
        }
      }
      this._setUpControl();
    }
    if ("isDisabled" in changes) {
      this._updateDisabled(changes);
    }
    if (isPropertyUpdated(changes, this.viewModel)) {
      this._updateValue(this.model);
      this.viewModel = this.model;
    }
  }
  ngOnDestroy() {
    this.formDirective?.removeControl(this);
  }
  \u0275ngControlCreate(host) {
    super.ngControlCreate(host);
  }
  \u0275ngControlUpdate(host) {
    super.ngControlUpdate(host);
  }
  get path() {
    return this._getPath(this.name);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  viewToModelUpdate(newValue) {
    this.viewModel = newValue;
    this.update.emit(newValue);
  }
  _setUpControl() {
    this._setUpdateStrategy();
    this._isStandalone() ? this._setUpStandalone() : this.formDirective.addControl(this);
    this._registered = true;
  }
  _setUpdateStrategy() {
    if (this.options && this.options.updateOn != null) {
      this.control._updateOn = this.options.updateOn;
    }
  }
  _isStandalone() {
    return !this._parent || !!(this.options && this.options.standalone);
  }
  _setUpStandalone() {
    if (!this.isCustomControlBased) {
      this.valueAccessor ??= this.selectedValueAccessor;
      setUpControlValueAccessor(this.control, this, this.callSetDisabledState);
    } else {
      this.setupCustomControl();
    }
    this.control.updateValueAndValidity({
      emitEvent: false
    });
  }
  _setupWithForm(callSetDisabledState) {
    if (!this.isCustomControlBased) {
      this.valueAccessor ??= this.selectedValueAccessor;
      setUpControlValueAccessor(this.control, this, callSetDisabledState);
    } else {
      this.setupCustomControl();
    }
  }
  _checkForErrors() {
    if ((typeof ngDevMode === "undefined" || ngDevMode) && !this._isStandalone()) {
      checkParentType$1(this._parent);
    }
    this._checkName();
  }
  _checkName() {
    if (this.options && this.options.name) this.name = this.options.name;
    if (!this._isStandalone() && !this.name && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw missingNameException();
    }
  }
  _updateValue(value) {
    resolvedPromise.then(() => {
      this.control.setValue(value, {
        emitViewToModelChange: false
      });
      this._changeDetectorRef?.markForCheck();
    });
  }
  _updateDisabled(changes) {
    const disabledValue = changes["isDisabled"].currentValue;
    const isDisabled = disabledValue !== 0 && booleanAttribute(disabledValue);
    resolvedPromise.then(() => {
      if (isDisabled && !this.control.disabled) {
        this.control.disable();
      } else if (!isDisabled && this.control.disabled) {
        this.control.enable();
      }
      this._changeDetectorRef?.markForCheck();
    });
  }
  _getPath(controlName) {
    return this._parent ? controlPath(controlName, this._parent) : [controlName];
  }
  static \u0275fac = function NgModel_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgModel)(\u0275\u0275directiveInject(ControlContainer, 9), \u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10), \u0275\u0275directiveInject(NG_VALUE_ACCESSOR, 10), \u0275\u0275directiveInject(ChangeDetectorRef, 8), \u0275\u0275directiveInject(CALL_SET_DISABLED_STATE, 8), \u0275\u0275directiveInject(Injector, 8), \u0275\u0275directiveInject(Renderer2, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgModel,
    selectors: [["", "ngModel", "", 3, "formControlName", "", 3, "formControl", ""]],
    inputs: {
      name: "name",
      isDisabled: [0, "disabled", "isDisabled"],
      model: [0, "ngModel", "model"],
      options: [0, "ngModelOptions", "options"]
    },
    outputs: {
      update: "ngModelChange"
    },
    exportAs: ["ngModel"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formControlBinding$1, NG_CONTROL_INTEGRATION_PROVIDER]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature, \u0275\u0275ControlFeature(null)]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgModel, [{
    type: Directive,
    args: [{
      selector: "[ngModel]:not([formControlName]):not([formControl])",
      providers: [formControlBinding$1, NG_CONTROL_INTEGRATION_PROVIDER],
      exportAs: "ngModel",
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALUE_ACCESSOR]
    }]
  }, {
    type: ChangeDetectorRef,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [ChangeDetectorRef]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }, {
    type: Injector,
    decorators: [{
      type: Optional
    }]
  }, {
    type: Renderer2,
    decorators: [{
      type: Optional
    }]
  }], {
    name: [{
      type: Input
    }],
    isDisabled: [{
      type: Input,
      args: ["disabled"]
    }],
    model: [{
      type: Input,
      args: ["ngModel"]
    }],
    options: [{
      type: Input,
      args: ["ngModelOptions"]
    }],
    update: [{
      type: Output,
      args: ["ngModelChange"]
    }]
  });
})();
function checkParentType$1(parent) {
  if (!(parent instanceof NgModelGroup) && parent instanceof AbstractFormGroupDirective) {
    throw formGroupNameException();
  } else if (!(parent instanceof NgModelGroup) && !(parent instanceof NgForm)) {
    throw modelParentException();
  }
}
var \u0275NgNoValidate = class _\u0275NgNoValidate {
  static \u0275fac = function \u0275NgNoValidate_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _\u0275NgNoValidate)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _\u0275NgNoValidate,
    selectors: [["form", 3, "ngNoForm", "", 3, "ngNativeValidate", ""]],
    hostAttrs: ["novalidate", ""],
    standalone: false
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(\u0275NgNoValidate, [{
    type: Directive,
    args: [{
      selector: "form:not([ngNoForm]):not([ngNativeValidate])",
      host: {
        "novalidate": ""
      },
      standalone: false
    }]
  }], null, null);
})();
var NUMBER_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => NumberValueAccessor),
  multi: true
};
var NumberValueAccessor = class _NumberValueAccessor extends BuiltInControlValueAccessor {
  writeValue(value) {
    const normalizedValue = value == null ? "" : value;
    this.setProperty("value", normalizedValue);
  }
  registerOnChange(fn) {
    this.onChange = (value) => {
      fn(value == "" ? null : parseFloat(value));
    };
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275NumberValueAccessor_BaseFactory = void 0;
    return function NumberValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275NumberValueAccessor_BaseFactory || (\u0275NumberValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_NumberValueAccessor)))(__ngFactoryType__ || _NumberValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NumberValueAccessor,
    selectors: [["input", "type", "number", "formControlName", "", 3, "ngNoCva", ""], ["input", "type", "number", "formControl", "", 3, "ngNoCva", ""], ["input", "type", "number", "ngModel", "", 3, "ngNoCva", ""]],
    hostBindings: function NumberValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("input", function NumberValueAccessor_input_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("blur", function NumberValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([NUMBER_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NumberValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=number]:not([ngNoCva])[formControlName],input[type=number]:not([ngNoCva])[formControl],input[type=number]:not([ngNoCva])[ngModel]",
      host: {
        "(input)": "onChange($any($event.target).value)",
        "(blur)": "onTouched()"
      },
      providers: [NUMBER_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, null);
})();
var RADIO_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => RadioControlValueAccessor),
  multi: true
};
function throwNameError() {
  throw new RuntimeError(1202, `
      If you define both a name and a formControlName attribute on your radio button, their values
      must match. Ex: <input type="radio" formControlName="food" name="food">
    `);
}
var RadioControlRegistry = class _RadioControlRegistry {
  _accessors = [];
  add(control, accessor) {
    this._accessors.push([control, accessor]);
  }
  remove(accessor) {
    for (let i6 = this._accessors.length - 1; i6 >= 0; --i6) {
      if (this._accessors[i6][1] === accessor) {
        this._accessors.splice(i6, 1);
        return;
      }
    }
  }
  select(accessor) {
    this._accessors.forEach((c11) => {
      if (this._isSameGroup(c11, accessor) && c11[1] !== accessor) {
        c11[1].fireUncheck(accessor.value);
      }
    });
  }
  _isSameGroup(controlPair, accessor) {
    if (!controlPair[0].control) return false;
    return controlPair[0]._parent === accessor._control._parent && controlPair[1].name === accessor.name;
  }
  static \u0275fac = function RadioControlRegistry_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RadioControlRegistry)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _RadioControlRegistry,
    factory: _RadioControlRegistry.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RadioControlRegistry, [{
    type: Service
  }], null, null);
})();
var RadioControlValueAccessor = class _RadioControlValueAccessor extends BuiltInControlValueAccessor {
  _registry;
  _injector;
  _state;
  _control;
  _fn;
  setDisabledStateFired = false;
  onChange = () => {
  };
  name;
  formControlName;
  value;
  callSetDisabledState = inject(CALL_SET_DISABLED_STATE, {
    optional: true
  }) ?? setDisabledStateDefault;
  constructor(renderer, elementRef, _registry, _injector) {
    super(renderer, elementRef);
    this._registry = _registry;
    this._injector = _injector;
  }
  ngOnChanges(changes) {
    const control = this._control?.control;
    if (changes["value"] && control) {
      this.writeValue(control.value);
    }
  }
  ngOnInit() {
    this._control = this._injector.get(NgControl);
    this._checkName();
    this._registry.add(this._control, this);
  }
  ngOnDestroy() {
    this._registry.remove(this);
  }
  writeValue(value) {
    this._state = value === this.value;
    this.setProperty("checked", this._state);
  }
  registerOnChange(fn) {
    this._fn = fn;
    this.onChange = () => {
      fn(this.value);
      this._registry.select(this);
    };
  }
  setDisabledState(isDisabled) {
    if (this.setDisabledStateFired || isDisabled || this.callSetDisabledState === "whenDisabledForLegacyCode") {
      this.setProperty("disabled", isDisabled);
    }
    this.setDisabledStateFired = true;
  }
  fireUncheck(value) {
    this.writeValue(value);
  }
  _checkName() {
    if (this.name && this.formControlName && this.name !== this.formControlName && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throwNameError();
    }
    if (!this.name && this.formControlName) this.name = this.formControlName;
  }
  static \u0275fac = function RadioControlValueAccessor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RadioControlValueAccessor)(\u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(RadioControlRegistry), \u0275\u0275directiveInject(Injector));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _RadioControlValueAccessor,
    selectors: [["input", "type", "radio", "formControlName", "", 3, "ngNoCva", ""], ["input", "type", "radio", "formControl", "", 3, "ngNoCva", ""], ["input", "type", "radio", "ngModel", "", 3, "ngNoCva", ""]],
    hostBindings: function RadioControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("change", function RadioControlValueAccessor_change_HostBindingHandler() {
          return ctx.onChange();
        })("blur", function RadioControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    inputs: {
      name: "name",
      formControlName: "formControlName",
      value: "value"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([RADIO_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RadioControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=radio]:not([ngNoCva])[formControlName],input[type=radio]:not([ngNoCva])[formControl],input[type=radio]:not([ngNoCva])[ngModel]",
      host: {
        "(change)": "onChange()",
        "(blur)": "onTouched()"
      },
      providers: [RADIO_VALUE_ACCESSOR],
      standalone: false
    }]
  }], () => [{
    type: Renderer2
  }, {
    type: ElementRef
  }, {
    type: RadioControlRegistry
  }, {
    type: Injector
  }], {
    name: [{
      type: Input
    }],
    formControlName: [{
      type: Input
    }],
    value: [{
      type: Input
    }]
  });
})();
var RANGE_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => RangeValueAccessor),
  multi: true
};
var RangeValueAccessor = class _RangeValueAccessor extends BuiltInControlValueAccessor {
  writeValue(value) {
    this.setProperty("value", parseFloat(value));
  }
  registerOnChange(fn) {
    this.onChange = (value) => {
      fn(value == "" ? null : parseFloat(value));
    };
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275RangeValueAccessor_BaseFactory = void 0;
    return function RangeValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275RangeValueAccessor_BaseFactory || (\u0275RangeValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_RangeValueAccessor)))(__ngFactoryType__ || _RangeValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _RangeValueAccessor,
    selectors: [["input", "type", "range", "formControlName", "", 3, "ngNoCva", ""], ["input", "type", "range", "formControl", "", 3, "ngNoCva", ""], ["input", "type", "range", "ngModel", "", 3, "ngNoCva", ""]],
    hostBindings: function RangeValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("change", function RangeValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("input", function RangeValueAccessor_input_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("blur", function RangeValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([RANGE_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RangeValueAccessor, [{
    type: Directive,
    args: [{
      selector: "input[type=range]:not([ngNoCva])[formControlName],input[type=range]:not([ngNoCva])[formControl],input[type=range]:not([ngNoCva])[ngModel]",
      host: {
        "(change)": "onChange($any($event.target).value)",
        "(input)": "onChange($any($event.target).value)",
        "(blur)": "onTouched()"
      },
      providers: [RANGE_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, null);
})();
var FormArray = class extends AbstractControl {
  constructor(controls, validatorOrOpts, asyncValidator) {
    super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
    this.controls = controls;
    this._initObservables();
    this._setUpdateStrategy(validatorOrOpts);
    this._setUpControls();
    this.updateValueAndValidity({
      onlySelf: true,
      emitEvent: !!this.asyncValidator
    });
  }
  controls;
  at(index) {
    return this.controls[this._adjustIndex(index)];
  }
  push(control, options = {}) {
    if (Array.isArray(control)) {
      control.forEach((ctrl) => {
        this.controls.push(ctrl);
        this._registerControl(ctrl);
      });
    } else {
      this.controls.push(control);
      this._registerControl(control);
    }
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  insert(index, control, options = {}) {
    this.controls.splice(index, 0, control);
    this._registerControl(control);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
  }
  removeAt(index, options = {}) {
    let adjustedIndex = this._adjustIndex(index);
    if (adjustedIndex < 0) adjustedIndex = 0;
    if (this.controls[adjustedIndex]) this.controls[adjustedIndex]._registerOnCollectionChange(() => {
    });
    this.controls.splice(adjustedIndex, 1);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
  }
  setControl(index, control, options = {}) {
    let adjustedIndex = this._adjustIndex(index);
    if (adjustedIndex < 0) adjustedIndex = 0;
    if (this.controls[adjustedIndex]) this.controls[adjustedIndex]._registerOnCollectionChange(() => {
    });
    this.controls.splice(adjustedIndex, 1);
    if (control) {
      this.controls.splice(adjustedIndex, 0, control);
      this._registerControl(control);
    }
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
    this._onCollectionChange();
  }
  get length() {
    return this.controls.length;
  }
  setValue(value, options = {}) {
    untracked(() => {
      assertAllValuesPresent(this, false, value);
      value.forEach((newValue, index) => {
        assertControlPresent(this, false, index);
        this.at(index).setValue(newValue, {
          onlySelf: true,
          emitEvent: options.emitEvent
        });
      });
      this.updateValueAndValidity(options);
    });
  }
  patchValue(value, options = {}) {
    if (value == null) return;
    value.forEach((newValue, index) => {
      if (this.at(index)) {
        this.at(index).patchValue(newValue, {
          onlySelf: true,
          emitEvent: options.emitEvent
        });
      }
    });
    this.updateValueAndValidity(options);
  }
  reset(value = [], options = {}) {
    this._forEachChild((control, index) => {
      control.reset(value[index], __spreadProps(__spreadValues({}, options), {
        onlySelf: true
      }));
    });
    this._updatePristine(options, this);
    this._updateTouched(options, this);
    this.updateValueAndValidity(options);
    if (options?.emitEvent !== false) {
      this._events.next(new FormResetEvent(this));
    }
  }
  getRawValue() {
    return this.controls.map((control) => control.getRawValue());
  }
  clear(options = {}) {
    if (this.controls.length < 1) return;
    this._forEachChild((control) => control._registerOnCollectionChange(() => {
    }));
    this.controls.splice(0);
    this.updateValueAndValidity({
      emitEvent: options.emitEvent
    });
  }
  _adjustIndex(index) {
    return index < 0 ? index + this.length : index;
  }
  _syncPendingControls() {
    let subtreeUpdated = this.controls.reduce((updated, child) => {
      return child._syncPendingControls() ? true : updated;
    }, false);
    if (subtreeUpdated) this.updateValueAndValidity({
      onlySelf: true
    });
    return subtreeUpdated;
  }
  _forEachChild(cb) {
    this.controls.forEach((control, index) => {
      cb(control, index);
    });
  }
  _updateValue() {
    this.value = this.controls.filter((control) => control.enabled || this.disabled).map((control) => control.value);
  }
  _anyControls(condition) {
    return this.controls.some((control) => control.enabled && condition(control));
  }
  _setUpControls() {
    this._forEachChild((control) => this._registerControl(control));
  }
  _allControlsDisabled() {
    for (const control of this.controls) {
      if (control.enabled) return false;
    }
    return this.controls.length > 0 || this.disabled;
  }
  _registerControl(control) {
    control.setParent(this);
    control._registerOnCollectionChange(this._onCollectionChange);
  }
  _find(name) {
    return this.at(name) ?? null;
  }
};
var formDirectiveProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormArrayDirective)
};
var FormArrayDirective = class _FormArrayDirective extends AbstractFormDirective {
  form = null;
  ngSubmit = new EventEmitter();
  get control() {
    return this.form;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275FormArrayDirective_BaseFactory = void 0;
    return function FormArrayDirective_Factory(__ngFactoryType__) {
      return (\u0275FormArrayDirective_BaseFactory || (\u0275FormArrayDirective_BaseFactory = \u0275\u0275getInheritedFactory(_FormArrayDirective)))(__ngFactoryType__ || _FormArrayDirective);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormArrayDirective,
    selectors: [["", "formArray", ""]],
    hostBindings: function FormArrayDirective_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("submit", function FormArrayDirective_submit_HostBindingHandler($event) {
          return ctx.onSubmit($event);
        })("reset", function FormArrayDirective_reset_HostBindingHandler() {
          return ctx.onReset();
        });
      }
    },
    inputs: {
      form: [0, "formArray", "form"]
    },
    outputs: {
      ngSubmit: "ngSubmit"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formDirectiveProvider]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormArrayDirective, [{
    type: Directive,
    args: [{
      selector: "[formArray]",
      providers: [formDirectiveProvider],
      host: {
        "(submit)": "onSubmit($event)",
        "(reset)": "onReset()"
      },
      exportAs: "ngForm",
      standalone: false
    }]
  }], null, {
    form: [{
      type: Input,
      args: ["formArray"]
    }],
    ngSubmit: [{
      type: Output
    }]
  });
})();
var NG_MODEL_WITH_FORM_CONTROL_WARNING = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NgModelWithFormControlWarning" : "");
var formControlBinding = {
  provide: NgControl,
  useExisting: forwardRef(() => FormControlDirective)
};
var FormControlDirective = class _FormControlDirective extends NgControl {
  _ngModelWarningConfig;
  callSetDisabledState;
  viewModel;
  form;
  set isDisabled(isDisabled) {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      console.warn(disabledAttrWarning);
    }
  }
  model;
  update = new EventEmitter();
  static _ngModelWarningSentOnce = false;
  _ngModelWarningSent = false;
  constructor(validators, asyncValidators, valueAccessors, _ngModelWarningConfig, callSetDisabledState, renderer, injector) {
    super(injector, renderer, valueAccessors);
    this._ngModelWarningConfig = _ngModelWarningConfig;
    this.callSetDisabledState = callSetDisabledState;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  ngOnChanges(changes) {
    if (this._isControlChanged(changes)) {
      const previousForm = changes["form"].previousValue;
      if (previousForm) {
        cleanUpControl(previousForm, this, false);
        this.removeParseErrorsValidator(previousForm);
      }
      if (!this.isCustomControlBased) {
        this.valueAccessor ??= this.selectedValueAccessor;
        setUpControlValueAccessor(this.form, this, this.callSetDisabledState);
      } else {
        this.setupCustomControl();
      }
      this.form.updateValueAndValidity({
        emitEvent: false
      });
    }
    if (isPropertyUpdated(changes, this.viewModel)) {
      if (typeof ngDevMode === "undefined" || ngDevMode) {
        _ngModelWarning("formControl", _FormControlDirective, this, this._ngModelWarningConfig);
      }
      this.form.setValue(this.model);
      this.viewModel = this.model;
    }
  }
  ngOnDestroy() {
    if (this.form) {
      cleanUpControl(this.form, this, false);
    }
  }
  get path() {
    return [];
  }
  get control() {
    return this.form;
  }
  viewToModelUpdate(newValue) {
    this.viewModel = newValue;
    this.update.emit(newValue);
  }
  _isControlChanged(changes) {
    return Object.hasOwn(changes, "form");
  }
  \u0275ngControlCreate(host) {
    super.ngControlCreate(host);
  }
  \u0275ngControlUpdate(host) {
    super.ngControlUpdate(host);
  }
  static \u0275fac = function FormControlDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormControlDirective)(\u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10), \u0275\u0275directiveInject(NG_VALUE_ACCESSOR, 10), \u0275\u0275directiveInject(NG_MODEL_WITH_FORM_CONTROL_WARNING, 8), \u0275\u0275directiveInject(CALL_SET_DISABLED_STATE, 8), \u0275\u0275directiveInject(Renderer2, 8), \u0275\u0275directiveInject(Injector, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormControlDirective,
    selectors: [["", "formControl", ""]],
    inputs: {
      form: [0, "formControl", "form"],
      isDisabled: [0, "disabled", "isDisabled"],
      model: [0, "ngModel", "model"]
    },
    outputs: {
      update: "ngModelChange"
    },
    exportAs: ["ngForm"],
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formControlBinding, NG_CONTROL_INTEGRATION_PROVIDER]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature, \u0275\u0275ControlFeature(null)]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormControlDirective, [{
    type: Directive,
    args: [{
      selector: "[formControl]",
      providers: [formControlBinding, NG_CONTROL_INTEGRATION_PROVIDER],
      exportAs: "ngForm",
      standalone: false
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALUE_ACCESSOR]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [NG_MODEL_WITH_FORM_CONTROL_WARNING]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CALL_SET_DISABLED_STATE]
    }]
  }, {
    type: Renderer2,
    decorators: [{
      type: Optional
    }]
  }, {
    type: Injector,
    decorators: [{
      type: Optional
    }]
  }], {
    form: [{
      type: Input,
      args: ["formControl"]
    }],
    isDisabled: [{
      type: Input,
      args: ["disabled"]
    }],
    model: [{
      type: Input,
      args: ["ngModel"]
    }],
    update: [{
      type: Output,
      args: ["ngModelChange"]
    }]
  });
})();
var formGroupNameProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormGroupName)
};
var FormGroupName = class _FormGroupName extends AbstractFormGroupDirective {
  name = null;
  constructor(parent, validators, asyncValidators) {
    super();
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  _checkParentType() {
    if (hasInvalidParent(this._parent) && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw groupParentException();
    }
  }
  static \u0275fac = function FormGroupName_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormGroupName)(\u0275\u0275directiveInject(ControlContainer, 13), \u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormGroupName,
    selectors: [["", "formGroupName", ""]],
    inputs: {
      name: [0, "formGroupName", "name"]
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formGroupNameProvider]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormGroupName, [{
    type: Directive,
    args: [{
      selector: "[formGroupName]",
      providers: [formGroupNameProvider],
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }], {
    name: [{
      type: Input,
      args: ["formGroupName"]
    }]
  });
})();
var formArrayNameProvider = {
  provide: ControlContainer,
  useExisting: forwardRef(() => FormArrayName)
};
var FormArrayName = class _FormArrayName extends ControlContainer {
  _parent;
  name = null;
  constructor(parent, validators, asyncValidators) {
    super();
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  ngOnInit() {
    if (hasInvalidParent(this._parent) && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw arrayParentException();
    }
    this.formDirective.addFormArray(this);
  }
  ngOnDestroy() {
    this.formDirective?.removeFormArray(this);
  }
  get control() {
    return this.formDirective.getFormArray(this);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  get path() {
    return controlPath(this.name == null ? this.name : this.name.toString(), this._parent);
  }
  static \u0275fac = function FormArrayName_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormArrayName)(\u0275\u0275directiveInject(ControlContainer, 13), \u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormArrayName,
    selectors: [["", "formArrayName", ""]],
    inputs: {
      name: [0, "formArrayName", "name"]
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([formArrayNameProvider]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormArrayName, [{
    type: Directive,
    args: [{
      selector: "[formArrayName]",
      providers: [formArrayNameProvider],
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }], {
    name: [{
      type: Input,
      args: ["formArrayName"]
    }]
  });
})();
function hasInvalidParent(parent) {
  return !(parent instanceof FormGroupName) && !(parent instanceof AbstractFormDirective) && !(parent instanceof FormArrayName);
}
var controlNameBinding = {
  provide: NgControl,
  useExisting: forwardRef(() => FormControlName)
};
var FormControlName = class _FormControlName extends NgControl {
  _ngModelWarningConfig;
  _added = false;
  viewModel;
  control;
  name = null;
  set isDisabled(isDisabled) {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      console.warn(disabledAttrWarning);
    }
  }
  model;
  update = new EventEmitter();
  static _ngModelWarningSentOnce = false;
  _ngModelWarningSent = false;
  constructor(parent, validators, asyncValidators, valueAccessors, _ngModelWarningConfig, renderer, injector) {
    super(injector, renderer, valueAccessors);
    this._ngModelWarningConfig = _ngModelWarningConfig;
    this._parent = parent;
    this._setValidators(validators);
    this._setAsyncValidators(asyncValidators);
  }
  _setupWithForm(control, callSetDisabledState) {
    this.control = control;
    if (!this.isCustomControlBased) {
      this.valueAccessor ??= this.selectedValueAccessor;
      setUpControlValueAccessor(control, this, callSetDisabledState);
    } else {
      this.setupCustomControl();
    }
  }
  ngOnChanges(changes) {
    if (!this._added) this._setUpControl();
    if (isPropertyUpdated(changes, this.viewModel)) {
      if (typeof ngDevMode === "undefined" || ngDevMode) {
        _ngModelWarning("formControlName", _FormControlName, this, this._ngModelWarningConfig);
      }
      this.viewModel = this.model;
      this.formDirective.updateModel(this, this.model);
    }
  }
  ngOnDestroy() {
    this.formDirective?.removeControl(this);
  }
  viewToModelUpdate(newValue) {
    this.viewModel = newValue;
    this.update.emit(newValue);
  }
  get path() {
    return controlPath(this.name == null ? this.name : this.name.toString(), this._parent);
  }
  get formDirective() {
    return this._parent ? this._parent.formDirective : null;
  }
  _setUpControl() {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      checkParentType(this._parent, this.name);
    }
    this.control = this.formDirective.addControl(this);
    this._added = true;
  }
  \u0275ngControlCreate(host) {
    super.ngControlCreate(host);
  }
  \u0275ngControlUpdate(host) {
    if (!this.isCustomControlBased) {
      return;
    }
    if (!this.control) {
      const control = this.formDirective?.getControl(this);
      if (!control) return;
      this.control = control;
    }
    super.ngControlUpdate(host);
  }
  static \u0275fac = function FormControlName_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormControlName)(\u0275\u0275directiveInject(ControlContainer, 13), \u0275\u0275directiveInject(NG_VALIDATORS, 10), \u0275\u0275directiveInject(NG_ASYNC_VALIDATORS, 10), \u0275\u0275directiveInject(NG_VALUE_ACCESSOR, 10), \u0275\u0275directiveInject(NG_MODEL_WITH_FORM_CONTROL_WARNING, 8), \u0275\u0275directiveInject(Renderer2, 8), \u0275\u0275directiveInject(Injector, 8));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _FormControlName,
    selectors: [["", "formControlName", ""]],
    inputs: {
      name: [0, "formControlName", "name"],
      isDisabled: [0, "disabled", "isDisabled"],
      model: [0, "ngModel", "model"]
    },
    outputs: {
      update: "ngModelChange"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([controlNameBinding, NG_CONTROL_INTEGRATION_PROVIDER]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature, \u0275\u0275ControlFeature(null)]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormControlName, [{
    type: Directive,
    args: [{
      selector: "[formControlName]",
      providers: [controlNameBinding, NG_CONTROL_INTEGRATION_PROVIDER],
      standalone: false
    }]
  }], () => [{
    type: ControlContainer,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_ASYNC_VALIDATORS]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [NG_VALUE_ACCESSOR]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [NG_MODEL_WITH_FORM_CONTROL_WARNING]
    }]
  }, {
    type: Renderer2,
    decorators: [{
      type: Optional
    }]
  }, {
    type: Injector,
    decorators: [{
      type: Optional
    }]
  }], {
    name: [{
      type: Input,
      args: ["formControlName"]
    }],
    isDisabled: [{
      type: Input,
      args: ["disabled"]
    }],
    model: [{
      type: Input,
      args: ["ngModel"]
    }],
    update: [{
      type: Output,
      args: ["ngModelChange"]
    }]
  });
})();
function checkParentType(parent, name) {
  if (!(parent instanceof FormGroupName) && parent instanceof AbstractFormGroupDirective) {
    throw ngModelGroupException();
  } else if (!(parent instanceof FormGroupName) && !(parent instanceof AbstractFormDirective) && !(parent instanceof FormArrayName)) {
    throw controlParentException(name);
  }
}
var SELECT_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => SelectControlValueAccessor),
  multi: true
};
function _buildValueString$1(id, value) {
  if (id == null) return `${value}`;
  if (value && typeof value === "object") value = "Object";
  return `${id}: ${value}`.slice(0, 50);
}
function _extractId$1(valueString) {
  return valueString.split(":")[0];
}
var SelectControlValueAccessor = class _SelectControlValueAccessor extends BuiltInControlValueAccessor {
  value;
  _optionMap = /* @__PURE__ */ new Map();
  _idCounter = 0;
  set compareWith(fn) {
    if (typeof fn !== "function" && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw new RuntimeError(1201, `compareWith must be a function, but received ${JSON.stringify(fn)}`);
    }
    this._compareWith = fn;
  }
  _compareWith = Object.is;
  appRefInjector = inject(ApplicationRef).injector;
  destroyRef = inject(DestroyRef);
  cdr = inject(ChangeDetectorRef);
  _queuedWrite = false;
  _writeValueAfterRender() {
    if (this._queuedWrite || this.appRefInjector.destroyed) {
      return;
    }
    this._queuedWrite = true;
    afterNextRender({
      write: () => {
        if (this.destroyRef.destroyed) {
          return;
        }
        this._queuedWrite = false;
        this.writeValue(this.value);
      }
    }, {
      injector: this.appRefInjector
    });
  }
  writeValue(value) {
    this.cdr.markForCheck();
    this.value = value;
    const id = this._getOptionId(value);
    const valueString = _buildValueString$1(id, value);
    this.setProperty("value", valueString);
  }
  registerOnChange(fn) {
    this.onChange = (valueString) => {
      this.value = this._getOptionValue(valueString);
      fn(this.value);
    };
  }
  _registerOption() {
    return (this._idCounter++).toString();
  }
  _getOptionId(value) {
    for (const id of this._optionMap.keys()) {
      if (this._compareWith(this._optionMap.get(id), value)) return id;
    }
    return null;
  }
  _getOptionValue(valueString) {
    const id = _extractId$1(valueString);
    return this._optionMap.has(id) ? this._optionMap.get(id) : valueString;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275SelectControlValueAccessor_BaseFactory = void 0;
    return function SelectControlValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275SelectControlValueAccessor_BaseFactory || (\u0275SelectControlValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_SelectControlValueAccessor)))(__ngFactoryType__ || _SelectControlValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _SelectControlValueAccessor,
    selectors: [["select", "formControlName", "", 3, "multiple", "", 3, "ngNoCva", ""], ["select", "formControl", "", 3, "multiple", "", 3, "ngNoCva", ""], ["select", "ngModel", "", 3, "multiple", "", 3, "ngNoCva", ""]],
    hostBindings: function SelectControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("change", function SelectControlValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target.value);
        })("blur", function SelectControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    inputs: {
      compareWith: "compareWith"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([SELECT_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "select:not([multiple]):not([ngNoCva])[formControlName],select:not([multiple]):not([ngNoCva])[formControl],select:not([multiple]):not([ngNoCva])[ngModel]",
      host: {
        "(change)": "onChange($any($event.target).value)",
        "(blur)": "onTouched()"
      },
      providers: [SELECT_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, {
    compareWith: [{
      type: Input
    }]
  });
})();
var NgSelectOption = class _NgSelectOption {
  _element;
  _renderer;
  _select;
  id;
  constructor(_element, _renderer, _select) {
    this._element = _element;
    this._renderer = _renderer;
    this._select = _select;
    if (this._select) this.id = this._select._registerOption();
  }
  set ngValue(value) {
    if (this._select == null) return;
    this._select._optionMap.set(this.id, value);
    this._setElementValue(_buildValueString$1(this.id, value));
    this._select._writeValueAfterRender();
  }
  set value(value) {
    this._setElementValue(value);
    this._select?._writeValueAfterRender();
  }
  _setElementValue(value) {
    this._renderer.setProperty(this._element.nativeElement, "value", value);
  }
  ngOnDestroy() {
    this._select?._optionMap.delete(this.id);
    this._select?._writeValueAfterRender();
  }
  static \u0275fac = function NgSelectOption_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NgSelectOption)(\u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(SelectControlValueAccessor, 9));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _NgSelectOption,
    selectors: [["option"]],
    inputs: {
      ngValue: "ngValue",
      value: "value"
    },
    standalone: false
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgSelectOption, [{
    type: Directive,
    args: [{
      selector: "option",
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: SelectControlValueAccessor,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }]
  }], {
    ngValue: [{
      type: Input,
      args: ["ngValue"]
    }],
    value: [{
      type: Input,
      args: ["value"]
    }]
  });
})();
var NEGATIVE_ZERO = /* @__PURE__ */ Symbol("negativeZero");
var SELECT_MULTIPLE_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => SelectMultipleControlValueAccessor),
  multi: true
};
function _buildValueString(id, value) {
  if (id == null) return `${value}`;
  if (typeof value === "string") value = `'${value}'`;
  if (value && typeof value === "object") value = "Object";
  return `${id}: ${value}`.slice(0, 50);
}
function _extractId(valueString) {
  return valueString.split(":")[0];
}
var SelectMultipleControlValueAccessor = class _SelectMultipleControlValueAccessor extends BuiltInControlValueAccessor {
  value;
  _optionMap = /* @__PURE__ */ new Map();
  _idCounter = 0;
  set compareWith(fn) {
    if (typeof fn !== "function" && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw new RuntimeError(1201, `compareWith must be a function, but received ${JSON.stringify(fn)}`);
    }
    this._compareWith = fn;
  }
  _compareWith = Object.is;
  writeValue(value) {
    this.value = value;
    let optionSelectedStateSetter;
    if (Array.isArray(value)) {
      const ids = this._getOptionIds(value);
      optionSelectedStateSetter = (opt, id) => {
        opt._setSelected(ids.has(id));
      };
    } else {
      optionSelectedStateSetter = (opt) => {
        opt._setSelected(false);
      };
    }
    this._optionMap.forEach(optionSelectedStateSetter);
  }
  registerOnChange(fn) {
    this.onChange = (element) => {
      const selected = [];
      const selectedOptions = element.selectedOptions;
      if (selectedOptions !== void 0) {
        const options = selectedOptions;
        for (let i6 = 0; i6 < options.length; i6++) {
          const opt = options[i6];
          const val = this._getOptionValue(opt.value);
          selected.push(val);
        }
      } else {
        const options = element.options;
        for (let i6 = 0; i6 < options.length; i6++) {
          const opt = options[i6];
          if (opt.selected) {
            const val = this._getOptionValue(opt.value);
            selected.push(val);
          }
        }
      }
      this.value = selected;
      fn(selected);
    };
  }
  _registerOption(value) {
    const id = (this._idCounter++).toString();
    this._optionMap.set(id, value);
    return id;
  }
  _getOptionIds(values) {
    if (this._compareWith !== Object.is || values.length < 2) {
      return new Set(values.map((value) => this._getOptionId(value)).filter((id) => id !== null));
    }
    const remainingValues = /* @__PURE__ */ new Set();
    values.forEach((value) => remainingValues.add(value === 0 && Object.is(value, -0) ? NEGATIVE_ZERO : value));
    const ids = /* @__PURE__ */ new Set();
    for (const [id, option] of this._optionMap) {
      if (remainingValues.size === 0) break;
      const optionValue = option._value;
      const value = optionValue === 0 && Object.is(optionValue, -0) ? NEGATIVE_ZERO : optionValue;
      if (remainingValues.delete(value)) ids.add(id);
    }
    return ids;
  }
  _getOptionId(value) {
    for (const id of this._optionMap.keys()) {
      if (this._compareWith(this._optionMap.get(id)._value, value)) return id;
    }
    return null;
  }
  _getOptionValue(valueString) {
    const id = _extractId(valueString);
    return this._optionMap.has(id) ? this._optionMap.get(id)._value : valueString;
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275SelectMultipleControlValueAccessor_BaseFactory = void 0;
    return function SelectMultipleControlValueAccessor_Factory(__ngFactoryType__) {
      return (\u0275SelectMultipleControlValueAccessor_BaseFactory || (\u0275SelectMultipleControlValueAccessor_BaseFactory = \u0275\u0275getInheritedFactory(_SelectMultipleControlValueAccessor)))(__ngFactoryType__ || _SelectMultipleControlValueAccessor);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _SelectMultipleControlValueAccessor,
    selectors: [["select", "multiple", "", "formControlName", "", 3, "ngNoCva", ""], ["select", "multiple", "", "formControl", "", 3, "ngNoCva", ""], ["select", "multiple", "", "ngModel", "", 3, "ngNoCva", ""]],
    hostBindings: function SelectMultipleControlValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("change", function SelectMultipleControlValueAccessor_change_HostBindingHandler($event) {
          return ctx.onChange($event.target);
        })("blur", function SelectMultipleControlValueAccessor_blur_HostBindingHandler() {
          return ctx.onTouched();
        });
      }
    },
    inputs: {
      compareWith: "compareWith"
    },
    standalone: false,
    features: [\u0275\u0275ProvidersFeature([SELECT_MULTIPLE_VALUE_ACCESSOR]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectMultipleControlValueAccessor, [{
    type: Directive,
    args: [{
      selector: "select[multiple]:not([ngNoCva])[formControlName],select[multiple]:not([ngNoCva])[formControl],select[multiple]:not([ngNoCva])[ngModel]",
      host: {
        "(change)": "onChange($event.target)",
        "(blur)": "onTouched()"
      },
      providers: [SELECT_MULTIPLE_VALUE_ACCESSOR],
      standalone: false
    }]
  }], null, {
    compareWith: [{
      type: Input
    }]
  });
})();
var \u0275NgSelectMultipleOption = class _\u0275NgSelectMultipleOption {
  _element;
  _renderer;
  _select;
  id;
  _value;
  constructor(_element, _renderer, _select) {
    this._element = _element;
    this._renderer = _renderer;
    this._select = _select;
    if (this._select) {
      this.id = this._select._registerOption(this);
    }
  }
  set ngValue(value) {
    if (this._select == null) return;
    this._value = value;
    this._setElementValue(_buildValueString(this.id, value));
    this._select.writeValue(this._select.value);
  }
  set value(value) {
    if (this._select) {
      this._value = value;
      this._setElementValue(_buildValueString(this.id, value));
      this._select.writeValue(this._select.value);
    } else {
      this._setElementValue(value);
    }
  }
  _setElementValue(value) {
    this._renderer.setProperty(this._element.nativeElement, "value", value);
  }
  _setSelected(selected) {
    this._renderer.setProperty(this._element.nativeElement, "selected", selected);
  }
  ngOnDestroy() {
    if (this._select) {
      this._select._optionMap.delete(this.id);
      this._select.writeValue(this._select.value);
    }
  }
  static \u0275fac = function \u0275NgSelectMultipleOption_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _\u0275NgSelectMultipleOption)(\u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(Renderer2), \u0275\u0275directiveInject(SelectMultipleControlValueAccessor, 9));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _\u0275NgSelectMultipleOption,
    selectors: [["option"]],
    inputs: {
      ngValue: "ngValue",
      value: "value"
    },
    standalone: false
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(\u0275NgSelectMultipleOption, [{
    type: Directive,
    args: [{
      selector: "option",
      standalone: false
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: Renderer2
  }, {
    type: SelectMultipleControlValueAccessor,
    decorators: [{
      type: Optional
    }, {
      type: Host
    }]
  }], {
    ngValue: [{
      type: Input,
      args: ["ngValue"]
    }],
    value: [{
      type: Input,
      args: ["value"]
    }]
  });
})();
var SHARED_FORM_DIRECTIVES = [\u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, RangeValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, SelectMultipleControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, PatternValidator, CheckboxRequiredValidator, EmailValidator, MinValidator, MaxValidator];
var TEMPLATE_DRIVEN_DIRECTIVES = [NgModel, NgModelGroup, NgForm];
var REACTIVE_DRIVEN_DIRECTIVES = [FormControlDirective, FormGroupDirective, FormArrayDirective, FormControlName, FormGroupName, FormArrayName];
var \u0275InternalFormsSharedModule = class _\u0275InternalFormsSharedModule {
  static \u0275fac = function \u0275InternalFormsSharedModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _\u0275InternalFormsSharedModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _\u0275InternalFormsSharedModule,
    declarations: [\u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, RangeValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, SelectMultipleControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, PatternValidator, CheckboxRequiredValidator, EmailValidator, MinValidator, MaxValidator],
    exports: [\u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, RangeValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, SelectMultipleControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, PatternValidator, CheckboxRequiredValidator, EmailValidator, MinValidator, MaxValidator]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(\u0275InternalFormsSharedModule, [{
    type: NgModule,
    args: [{
      declarations: SHARED_FORM_DIRECTIVES,
      exports: SHARED_FORM_DIRECTIVES
    }]
  }], null, null);
})();
function isAbstractControlOptions(options) {
  return !!options && (options.asyncValidators !== void 0 || options.validators !== void 0 || options.updateOn !== void 0);
}
var FormBuilder = class _FormBuilder {
  useNonNullable = false;
  get nonNullable() {
    const nnfb = new _FormBuilder();
    nnfb.useNonNullable = true;
    return nnfb;
  }
  group(controls, options = null) {
    const reducedControls = this._reduceControls(controls);
    let newOptions = {};
    if (isAbstractControlOptions(options)) {
      newOptions = options;
    } else if (options !== null) {
      newOptions.validators = options.validator;
      newOptions.asyncValidators = options.asyncValidator;
    }
    return new FormGroup(reducedControls, newOptions);
  }
  record(controls, options = null) {
    const reducedControls = this._reduceControls(controls);
    return new FormRecord(reducedControls, options);
  }
  control(formState, validatorOrOpts, asyncValidator) {
    let newOptions = {};
    if (!this.useNonNullable) {
      return new FormControl(formState, validatorOrOpts, asyncValidator);
    }
    if (isAbstractControlOptions(validatorOrOpts)) {
      newOptions = validatorOrOpts;
    } else {
      newOptions.validators = validatorOrOpts;
      newOptions.asyncValidators = asyncValidator;
    }
    return new FormControl(formState, __spreadProps(__spreadValues({}, newOptions), {
      nonNullable: true
    }));
  }
  array(controls, validatorOrOpts, asyncValidator) {
    const createdControls = controls.map((c11) => this._createControl(c11));
    return new FormArray(createdControls, validatorOrOpts, asyncValidator);
  }
  _reduceControls(controls) {
    const createdControls = {};
    Object.keys(controls).forEach((controlName) => {
      createdControls[controlName] = this._createControl(controls[controlName]);
    });
    return createdControls;
  }
  _createControl(controls) {
    if (controls instanceof FormControl) {
      return controls;
    } else if (controls instanceof AbstractControl) {
      return controls;
    } else if (Array.isArray(controls)) {
      const value = controls[0];
      const validator = controls.length > 1 ? controls[1] : null;
      const asyncValidator = controls.length > 2 ? controls[2] : null;
      return this.control(value, validator, asyncValidator);
    } else {
      return this.control(controls);
    }
  }
  static \u0275fac = function FormBuilder_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormBuilder)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _FormBuilder,
    factory: _FormBuilder.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormBuilder, [{
    type: Service
  }], null, null);
})();
var NonNullableFormBuilder = class _NonNullableFormBuilder {
  static \u0275fac = function NonNullableFormBuilder_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NonNullableFormBuilder)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _NonNullableFormBuilder,
    factory: () => (() => inject(FormBuilder).nonNullable)()
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NonNullableFormBuilder, [{
    type: Service,
    args: [{
      factory: () => inject(FormBuilder).nonNullable
    }]
  }], null, null);
})();
var UntypedFormBuilder = class _UntypedFormBuilder extends FormBuilder {
  group(controlsConfig, options = null) {
    return super.group(controlsConfig, options);
  }
  control(formState, validatorOrOpts, asyncValidator) {
    return super.control(formState, validatorOrOpts, asyncValidator);
  }
  array(controlsConfig, validatorOrOpts, asyncValidator) {
    return super.array(controlsConfig, validatorOrOpts, asyncValidator);
  }
  static \u0275fac = function UntypedFormBuilder_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UntypedFormBuilder)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _UntypedFormBuilder,
    factory: _UntypedFormBuilder.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UntypedFormBuilder, [{
    type: Service
  }], null, null);
})();
var FormsModule = class _FormsModule {
  static withConfig(opts) {
    return {
      ngModule: _FormsModule,
      providers: [{
        provide: CALL_SET_DISABLED_STATE,
        useValue: opts.callSetDisabledState ?? setDisabledStateDefault
      }]
    };
  }
  static \u0275fac = function FormsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FormsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _FormsModule,
    declarations: [NgModel, NgModelGroup, NgForm],
    exports: [\u0275InternalFormsSharedModule, NgModel, NgModelGroup, NgForm]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [\u0275InternalFormsSharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormsModule, [{
    type: NgModule,
    args: [{
      declarations: TEMPLATE_DRIVEN_DIRECTIVES,
      exports: [\u0275InternalFormsSharedModule, TEMPLATE_DRIVEN_DIRECTIVES]
    }]
  }], null, null);
})();
var ReactiveFormsModule = class _ReactiveFormsModule {
  static withConfig(opts) {
    return {
      ngModule: _ReactiveFormsModule,
      providers: [{
        provide: NG_MODEL_WITH_FORM_CONTROL_WARNING,
        useValue: opts.warnOnNgModelWithFormControl ?? "always"
      }, {
        provide: CALL_SET_DISABLED_STATE,
        useValue: opts.callSetDisabledState ?? setDisabledStateDefault
      }]
    };
  }
  static \u0275fac = function ReactiveFormsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReactiveFormsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _ReactiveFormsModule,
    declarations: [FormControlDirective, FormGroupDirective, FormArrayDirective, FormControlName, FormGroupName, FormArrayName],
    exports: [\u0275InternalFormsSharedModule, FormControlDirective, FormGroupDirective, FormArrayDirective, FormControlName, FormGroupName, FormArrayName]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [\u0275InternalFormsSharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReactiveFormsModule, [{
    type: NgModule,
    args: [{
      declarations: [REACTIVE_DRIVEN_DIRECTIVES],
      exports: [\u0275InternalFormsSharedModule, REACTIVE_DRIVEN_DIRECTIVES]
    }]
  }], null, null);
})();

// node_modules/@ionic/angular/dist/common/utils/util.js
var raf = (h7) => {
  if (typeof __zone_symbol__requestAnimationFrame === "function") {
    return __zone_symbol__requestAnimationFrame(h7);
  }
  if (typeof requestAnimationFrame === "function") {
    return requestAnimationFrame(h7);
  }
  return setTimeout(h7);
};

// node_modules/@ionic/angular/dist/common/directives/control-value-accessors/value-accessor.js
var ValueAccessor = class _ValueAccessor {
  injector;
  elementRef;
  onChange = () => {
  };
  onTouched = () => {
  };
  lastValue;
  statusChanges;
  constructor(injector, elementRef) {
    this.injector = injector;
    this.elementRef = elementRef;
  }
  writeValue(value) {
    this.elementRef.nativeElement.value = this.lastValue = value;
    setIonicClasses(this.elementRef);
  }
  /**
   * Notifies the ControlValueAccessor of a change in the value of the control.
   *
   * This is called by each of the ValueAccessor directives when we want to update
   * the status and validity of the form control. For example with text components this
   * is called when the ionInput event is fired. For select components this is called
   * when the ionChange event is fired.
   *
   * This also updates the Ionic form status classes on the element.
   *
   * @param el The component element.
   * @param value The new value of the control.
   */
  handleValueChange(el, value) {
    if (el === this.elementRef.nativeElement) {
      if (value !== this.lastValue) {
        this.lastValue = value;
        this.onChange(value);
      }
      setIonicClasses(this.elementRef);
    }
  }
  _handleBlurEvent(el) {
    if (el === this.elementRef.nativeElement) {
      this.onTouched();
      setIonicClasses(this.elementRef);
    } else if (el.closest("ion-radio-group") === this.elementRef.nativeElement) {
      this.onTouched();
    }
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled) {
    this.elementRef.nativeElement.disabled = isDisabled;
  }
  ngOnDestroy() {
    if (this.statusChanges) {
      this.statusChanges.unsubscribe();
    }
  }
  ngAfterViewInit() {
    let ngControl;
    try {
      ngControl = this.injector.get(NgControl);
    } catch {
    }
    if (!ngControl) {
      return;
    }
    if (ngControl.statusChanges) {
      this.statusChanges = ngControl.statusChanges.subscribe(() => setIonicClasses(this.elementRef));
    }
    const formControl = ngControl.control;
    if (formControl) {
      const methodsToPatch = ["markAsTouched", "markAllAsTouched", "markAsUntouched", "markAsDirty", "markAsPristine"];
      methodsToPatch.forEach((method) => {
        if (typeof formControl[method] !== "undefined") {
          const oldFn = formControl[method].bind(formControl);
          formControl[method] = (...params) => {
            oldFn(...params);
            setIonicClasses(this.elementRef);
          };
        }
      });
    }
  }
  /** @nocollapse */
  static \u0275fac = function ValueAccessor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ValueAccessor)(\u0275\u0275directiveInject(Injector), \u0275\u0275directiveInject(ElementRef));
  };
  /** @nocollapse */
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _ValueAccessor,
    hostBindings: function ValueAccessor_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("ionBlur", function ValueAccessor_ionBlur_HostBindingHandler($event) {
          return ctx._handleBlurEvent($event.target);
        });
      }
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ValueAccessor, [{
    type: Directive
  }], () => [{ type: Injector }, { type: ElementRef }], { _handleBlurEvent: [{
    type: HostListener,
    args: ["ionBlur", ["$event.target"]]
  }] });
})();
var setIonicClasses = (element) => {
  raf(() => {
    const input = element.nativeElement;
    const hasValue = input.value != null && input.value.toString().length > 0;
    const classes = getClasses(input);
    setClasses(input, classes);
    const item = input.closest("ion-item");
    if (item) {
      if (hasValue) {
        setClasses(item, [...classes, "item-has-value"]);
      } else {
        setClasses(item, classes);
      }
    }
  });
};
var getClasses = (element) => {
  const classList = element.classList;
  const classes = [];
  for (let i6 = 0; i6 < classList.length; i6++) {
    const item = classList.item(i6);
    if (item !== null && startsWith(item, "ng-")) {
      classes.push(`ion-${item.substring(3)}`);
    }
  }
  return classes;
};
var setClasses = (element, classes) => {
  const classList = element.classList;
  classList.remove("ion-valid", "ion-invalid", "ion-touched", "ion-untouched", "ion-dirty", "ion-pristine");
  classList.add(...classes);
};
var startsWith = (input, search) => {
  return input.substring(0, search.length) === search;
};

// node_modules/@ionic/angular/dist/common/utils/overlay.js
var OverlayBaseController = class {
  ctrl;
  constructor(ctrl) {
    this.ctrl = ctrl;
  }
  /**
   * Creates a new overlay
   */
  create(opts) {
    return this.ctrl.create(opts || {});
  }
  /**
   * When `id` is not provided, it dismisses the top overlay.
   */
  dismiss(data, role, id) {
    return this.ctrl.dismiss(data, role, id);
  }
  /**
   * Returns the top overlay.
   */
  getTop() {
    return this.ctrl.getTop();
  }
};

// node_modules/@ionic/core/components/p-B-hirT0v.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var t5 = () => {
  let t9;
  return { lock: async () => {
    const e5 = t9;
    let n8;
    return t9 = new Promise(((t10) => n8 = t10)), void 0 !== e5 && await e5, n8;
  } };
};

// node_modules/@ionic/core/components/p-CB9IiUSo.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var s7 = ({ overlay: s11, edge: n8 }) => Rt("div", { class: "ion-overlay-focus-boundary", tabIndex: 0, "aria-hidden": "true", onFocus: (o8) => ((o9, s12, n9) => {
  const e5 = o9.shadowRoot ? o9 : o9.querySelector(".ion-overlay-wrapper");
  if (!e5) return;
  const t9 = s12.relatedTarget, i6 = null !== t9 && t9 !== o9 && (o9.contains(t9) || true === o9.shadowRoot?.contains(t9));
  ("start" === n9 ? !i6 : i6) ? b3(e5, o9) : w2(e5, o9);
})(s11, o8, n8) });

// node_modules/@ionic/core/components/p-B2mPmeop.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var c6 = Kn(class extends A {
  constructor(o8) {
    super(), false !== o8 && this.__registerHost(), this.__attachShadow(), this.ionBackdropTap = nn(this, "ionBackdropTap", 7), this.visible = true, this.tappable = true, this.stopPropagation = true;
  }
  onMouseDown(o8) {
    this.emitTap(o8);
  }
  emitTap(o8) {
    this.stopPropagation && (o8.preventDefault(), o8.stopPropagation()), this.tappable && this.ionBackdropTap.emit();
  }
  render() {
    const o8 = P(this);
    return Rt(_t, { key: "14141148f4a22371b8ad7cb9dcdc32398ec109aa", "aria-hidden": "true", class: { [o8]: true, "backdrop-hide": !this.visible, "backdrop-no-tappable": !this.tappable } });
  }
  static get style() {
    return { ios: ":host{left:0;right:0;top:0;bottom:0;display:block;position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0);contain:strict;cursor:pointer;opacity:0.01;-ms-touch-action:none;touch-action:none;z-index:2}:host(.backdrop-hide){background:transparent}:host(.backdrop-no-tappable){cursor:auto}:host{background-color:var(--ion-backdrop-color, #000)}", md: ":host{left:0;right:0;top:0;bottom:0;display:block;position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0);contain:strict;cursor:pointer;opacity:0.01;-ms-touch-action:none;touch-action:none;z-index:2}:host(.backdrop-hide){background:transparent}:host(.backdrop-no-tappable){cursor:auto}:host{background-color:var(--ion-backdrop-color, #000)}" };
  }
}, [33, "ion-backdrop", { visible: [4], tappable: [4], stopPropagation: [4, "stop-propagation"] }, [[2, "click", "onMouseDown"]]]);
function e2() {
  "undefined" != typeof customElements && ["ion-backdrop"].forEach(((o8) => {
    "ion-backdrop" === o8 && (customElements.get(re(o8)) || customElements.define(re(o8), c6));
  }));
}

// node_modules/@ionic/core/components/p-C-egLJs7.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var X2;
!(function(t9) {
  t9.Dark = "DARK", t9.Light = "LIGHT", t9.Default = "DEFAULT";
})(X2 || (X2 = {}));
var Q2 = { getEngine() {
  const t9 = r4();
  if (t9?.isPluginAvailable("StatusBar")) return t9.Plugins.StatusBar;
}, setStyle(t9) {
  const i6 = this.getEngine();
  i6 && i6.setStyle(t9);
}, getStyle: async function() {
  const t9 = this.getEngine();
  if (!t9) return X2.Default;
  const { style: i6 } = await t9.getInfo();
  return i6;
} };
var J3 = (t9, i6) => {
  if (1 === i6) return 0;
  const o8 = 1 / (1 - i6);
  return t9 * o8 + -i6 * o8;
};
var tt = () => {
  !d2 || d2.innerWidth >= 768 || Q2.setStyle({ style: X2.Dark });
};
var it = (t9 = X2.Default) => {
  !d2 || d2.innerWidth >= 768 || Q2.setStyle({ style: t9 });
};
var ot = (t9) => {
  const i6 = n4(t9) ? m(t9).querySelector(".inner-scroll") : t9;
  return !u2(t9) && 0 === i6.scrollTop;
};
var et = async (t9, i6) => {
  "function" == typeof t9.canDismiss && await t9.canDismiss(void 0, sn) && (i6.isRunning() ? i6.onFinish((() => {
    t9.dismiss(void 0, "handler");
  }), { oneTimeCallback: true }) : t9.dismiss(void 0, "handler"));
};
var at = (t9) => 255275e-8 * 2.71828 ** (-14.9619 * t9) - 1.00255 * 2.71828 ** (-0.0380968 * t9) + 1;
var st = 0.915;
var rt = (t9, i6) => h2(400, t9 / Math.abs(1.1 * i6), 500);
var nt = (t9, i6) => {
  const o8 = window.innerHeight, e5 = t9.getBoundingClientRect().top, a7 = Math.round(1e3 * (1 - i6 / (o8 - e5))) / 1e3;
  return Math.max(0, Math.min(1, a7));
};
var dt = (t9) => {
  const { currentBreakpoint: i6, backdropBreakpoint: o8, expandToScroll: e5 } = t9, a7 = void 0 === o8 || o8 < i6, s11 = a7 ? `calc(var(--backdrop-opacity) * ${i6})` : "0", r17 = r("backdropAnimation").fromTo("opacity", 0, s11);
  return a7 && r17.beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), { wrapperAnimation: r("wrapperAnimation").keyframes([{ offset: 0, opacity: 1, transform: "translateY(100%)" }, { offset: 1, opacity: 1, transform: `translateY(${100 - 100 * i6}%)` }]), backdropAnimation: r17, contentAnimation: e5 ? void 0 : r("contentAnimation").keyframes([{ offset: 0, opacity: 1, maxHeight: 100 * (1 - i6) + "%" }, { offset: 1, opacity: 1, maxHeight: 100 * i6 + "%" }]) };
};
var ht = (t9) => {
  const { currentBreakpoint: i6, backdropBreakpoint: o8 } = t9, e5 = `calc(var(--backdrop-opacity) * ${J3(i6, o8)})`, a7 = [{ offset: 0, opacity: e5 }, { offset: 1, opacity: 0 }], s11 = [{ offset: 0, opacity: e5 }, { offset: o8, opacity: 0 }, { offset: 1, opacity: 0 }], r17 = r("backdropAnimation").keyframes(0 !== o8 ? s11 : a7);
  return { wrapperAnimation: r("wrapperAnimation").keyframes([{ offset: 0, opacity: 1, transform: `translateY(${100 - 100 * i6}%)` }, { offset: 1, opacity: 1, transform: "translateY(100%)" }]), backdropAnimation: r17 };
};
var pt = (t9, i6) => {
  const { presentingEl: o8, currentBreakpoint: e5, expandToScroll: a7 } = i6, s11 = m(t9), { wrapperAnimation: r17, backdropAnimation: n8, contentAnimation: d10 } = void 0 !== e5 ? dt(i6) : { backdropAnimation: r().fromTo("opacity", 0.01, "var(--backdrop-opacity)").beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), wrapperAnimation: r().fromTo("transform", "translateY(100vh)", "translateY(0vh)"), contentAnimation: void 0 };
  n8.addElement(s11.querySelector("ion-backdrop")), r17.addElement(s11.querySelectorAll(".modal-wrapper, .modal-shadow")).beforeStyles({ opacity: 1 }), !a7 && d10?.addElement(t9.querySelector(".ion-page"));
  const h7 = r("entering-base").addElement(t9).easing("cubic-bezier(0.32,0.72,0,1)").duration(500).addAnimation([r17]);
  if (d10 && h7.addAnimation(d10), o8) {
    const t10 = window.innerWidth < 768, i7 = "ION-MODAL" === o8.tagName && void 0 !== o8.presentingElement, e6 = m(o8), a8 = r().beforeStyles({ transform: "translateY(0)", "transform-origin": "top center", overflow: "hidden" }), s12 = document.body;
    if (t10) {
      const t11 = CSS.supports("width", "max(0px, 1px)") ? "max(30px, var(--ion-safe-area-top))" : "30px", e7 = `translateY(${i7 ? "-10px" : t11}) scale(0.915)`;
      a8.afterStyles({ transform: e7 }).beforeAddWrite((() => s12.style.setProperty("background-color", "black"))).addElement(o8).keyframes([{ offset: 0, filter: "contrast(1)", transform: "translateY(0px) scale(1)", borderRadius: "0px" }, { offset: 1, filter: "contrast(0.85)", transform: e7, borderRadius: "10px 10px 0 0" }]), h7.addAnimation(a8);
    } else if (h7.addAnimation(n8), i7) {
      const t11 = `translateY(-10px) scale(${i7 ? st : 1})`;
      a8.afterStyles({ transform: t11 }).addElement(e6.querySelector(".modal-wrapper")).keyframes([{ offset: 0, filter: "contrast(1)", transform: "translateY(0) scale(1)" }, { offset: 1, filter: "contrast(0.85)", transform: t11 }]);
      const o9 = r().afterStyles({ transform: t11 }).addElement(e6.querySelector(".modal-shadow")).keyframes([{ offset: 0, opacity: "1", transform: "translateY(0) scale(1)" }, { offset: 1, opacity: "0", transform: t11 }]);
      h7.addAnimation([a8, o9]);
    } else r17.fromTo("opacity", "0", "1");
  } else h7.addAnimation(n8);
  return h7;
};
var lt = (t9, i6, o8 = 500) => {
  const { presentingEl: e5, currentBreakpoint: a7 } = i6, s11 = m(t9), { wrapperAnimation: r17, backdropAnimation: n8 } = void 0 !== a7 ? ht(i6) : { backdropAnimation: r().fromTo("opacity", "var(--backdrop-opacity)", 0), wrapperAnimation: r().fromTo("transform", "translateY(0vh)", "translateY(100vh)") };
  n8.addElement(s11.querySelector("ion-backdrop")), r17.addElement(s11.querySelectorAll(".modal-wrapper, .modal-shadow")).beforeStyles({ opacity: 1 });
  const d10 = r("leaving-base").addElement(t9).easing("cubic-bezier(0.32,0.72,0,1)").duration(o8).addAnimation(r17);
  if (e5) {
    const t10 = window.innerWidth < 768, i7 = "ION-MODAL" === e5.tagName && void 0 !== e5.presentingElement, o9 = m(e5), a8 = r().beforeClearStyles(["transform"]).afterClearStyles(["transform"]).onFinish(((t11) => {
      1 === t11 && (e5.style.setProperty("overflow", ""), Array.from(s12.querySelectorAll("ion-modal:not(.overlay-hidden)")).filter(((t12) => void 0 !== t12.presentingElement)).length <= 1 && s12.style.setProperty("background-color", ""));
    })), s12 = document.body;
    if (t10) {
      const t11 = CSS.supports("width", "max(0px, 1px)") ? "max(30px, var(--ion-safe-area-top))" : "30px", o10 = `translateY(${i7 ? "-10px" : t11}) scale(0.915)`;
      a8.addElement(e5).keyframes([{ offset: 0, filter: "contrast(0.85)", transform: o10, borderRadius: "10px 10px 0 0" }, { offset: 1, filter: "contrast(1)", transform: "translateY(0px) scale(1)", borderRadius: "0px" }]), d10.addAnimation(a8);
    } else if (d10.addAnimation(n8), i7) {
      const t11 = `translateY(-10px) scale(${i7 ? st : 1})`;
      a8.addElement(o9.querySelector(".modal-wrapper")).afterStyles({ transform: "translate3d(0, 0, 0)" }).keyframes([{ offset: 0, filter: "contrast(0.85)", transform: t11 }, { offset: 1, filter: "contrast(1)", transform: "translateY(0) scale(1)" }]);
      const e6 = r().addElement(o9.querySelector(".modal-shadow")).afterStyles({ transform: "translateY(0) scale(1)" }).keyframes([{ offset: 0, opacity: "0", transform: t11 }, { offset: 1, opacity: "1", transform: "translateY(0) scale(1)" }]);
      d10.addAnimation([a8, e6]);
    } else r17.fromTo("opacity", "1", "0");
  } else d10.addAnimation(n8);
  return d10;
};
var ct = (t9, i6) => {
  const { currentBreakpoint: o8, expandToScroll: e5 } = i6, a7 = m(t9), { wrapperAnimation: s11, backdropAnimation: r17, contentAnimation: n8 } = void 0 !== o8 ? dt(i6) : { backdropAnimation: r().fromTo("opacity", 0.01, "var(--backdrop-opacity)").beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), wrapperAnimation: r().keyframes([{ offset: 0, opacity: 0.01, transform: "translateY(40px)" }, { offset: 1, opacity: 1, transform: "translateY(0px)" }]), contentAnimation: void 0 };
  r17.addElement(a7.querySelector("ion-backdrop")), s11.addElement(a7.querySelector(".modal-wrapper")), !e5 && n8?.addElement(t9.querySelector(".ion-page"));
  const d10 = r().addElement(t9).easing("cubic-bezier(0.36,0.66,0.04,1)").duration(280).addAnimation([r17, s11]);
  return n8 && d10.addAnimation(n8), d10;
};
var mt = (t9, i6) => {
  const { currentBreakpoint: o8 } = i6, e5 = m(t9), { wrapperAnimation: a7, backdropAnimation: s11 } = void 0 !== o8 ? ht(i6) : { backdropAnimation: r().fromTo("opacity", "var(--backdrop-opacity)", 0), wrapperAnimation: r().keyframes([{ offset: 0, opacity: 0.99, transform: "translateY(0px)" }, { offset: 1, opacity: 0, transform: "translateY(40px)" }]) };
  return s11.addElement(e5.querySelector("ion-backdrop")), a7.addElement(e5.querySelector(".modal-wrapper")), r().easing("cubic-bezier(0.47,0,0.745,0.715)").duration(200).addAnimation([s11, a7]);
};
var ft = null;
var ut = false;
var bt = () => {
  if (null !== ft) return ft;
  const t9 = d2?.document;
  if (!t9?.body) return 0;
  const i6 = t9.createElement("div");
  i6.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;top:0;left:0;padding-top:var(--ion-safe-area-top,0px);", t9.body.appendChild(i6);
  const o8 = parseFloat(getComputedStyle(i6).paddingTop) || 0;
  return i6.remove(), ft = o8, ut || (ut = true, f((() => {
    ft = null, ut = false;
  }))), o8;
};
var xt = (t9) => {
  const i6 = getComputedStyle(t9), o8 = tn(i6.getPropertyValue("--width")), e5 = tn(i6.getPropertyValue("--height"));
  return "fullscreen" === o8 && "fullscreen" === e5 ? { vertical: true, horizontal: true } : vt(t9);
};
var vt = (t9) => {
  const i6 = t9.shadowRoot?.querySelector(".modal-wrapper");
  if (null == i6 || void 0 === d2) return { vertical: false, horizontal: false };
  const o8 = t9.classList.contains("overlay-hidden");
  o8 && t9.classList.remove("overlay-hidden");
  const { width: e5, height: a7 } = i6.getBoundingClientRect();
  return o8 && t9.classList.add("overlay-hidden"), { vertical: a7 >= d2.innerHeight - 5, horizontal: e5 >= d2.innerWidth - 5 };
};
var wt = (t9, i6) => {
  t9.style.setProperty("--ion-safe-area-top", i6.top), t9.style.setProperty("--ion-safe-area-bottom", i6.bottom), t9.style.setProperty("--ion-safe-area-left", i6.left), t9.style.setProperty("--ion-safe-area-right", i6.right);
};
var gt = Kn(class extends A {
  constructor(t9) {
    super(), false !== t9 && this.__registerHost(), this.__attachShadow(), this.didPresent = nn(this, "ionModalDidPresent", 7), this.willPresent = nn(this, "ionModalWillPresent", 7), this.willDismiss = nn(this, "ionModalWillDismiss", 7), this.didDismiss = nn(this, "ionModalDidDismiss", 7), this.ionBreakpointDidChange = nn(this, "ionBreakpointDidChange", 7), this.didPresentShorthand = nn(this, "didPresent", 7), this.willPresentShorthand = nn(this, "willPresent", 7), this.willDismissShorthand = nn(this, "willDismiss", 7), this.didDismissShorthand = nn(this, "didDismiss", 7), this.ionMount = nn(this, "ionMount", 7), this.ionDragStart = nn(this, "ionDragStart", 7), this.ionDragMove = nn(this, "ionDragMove", 7), this.ionDragEnd = nn(this, "ionDragEnd", 7), this.lockController = t5(), this.triggerController = cn(), this.coreDelegate = r7(), this.isSheetModal = false, this.inheritedAttributes = {}, this.inline = false, this.gestureAnimationDismissing = false, this.isPresenting = false, this.presented = false, this.hasController = false, this.keyboardClose = true, this.expandToScroll = true, this.backdropBreakpoint = 0, this.handleBehavior = "cycle", this.backdropDismiss = true, this.showBackdrop = true, this.animated = true, this.isOpen = false, this.keepContentsMounted = false, this.focusTrap = true, this.canDismiss = true, this.onHandleClick = () => {
      const { sheetTransition: t10, handleBehavior: i6 } = this;
      "cycle" === i6 && void 0 === t10 && this.moveToNextBreakpoint();
    }, this.onBackdropTap = () => {
      const { sheetTransition: t10 } = this;
      void 0 === t10 && this.dismiss(void 0, an);
    }, this.onLifecycle = (t10) => {
      const i6 = this.usersElement, o8 = yt[t10.type];
      if (i6 && o8) {
        const e5 = new CustomEvent(o8, { bubbles: false, cancelable: false, detail: t10.detail });
        i6.dispatchEvent(e5);
      }
    }, this.onModalFocus = (t10) => {
      const { dragHandleEl: i6, el: o8 } = this;
      t10.target === o8 && null == o8.shadowRoot?.activeElement && i6 && -1 !== i6.tabIndex && i6.focus();
    }, this.onSlotChange = ({ target: t10 }) => {
      t10.assignedElements().forEach(((t11) => {
        t11.querySelectorAll("ion-modal").forEach(((t12) => {
          null === t12.getAttribute("data-parent-ion-modal") && t12.setAttribute("data-parent-ion-modal", this.el.id);
        }));
      }));
    };
  }
  onIsOpenChange(t9, i6) {
    true === t9 && false === i6 ? this.present() : false === t9 && true === i6 && this.dismiss();
  }
  triggerChanged() {
    const { trigger: t9, el: i6, triggerController: o8 } = this;
    t9 && o8.addClickListener(i6, t9);
  }
  onWindowResize() {
    this.presented && (clearTimeout(this.resizeTimeout), this.resizeTimeout = setTimeout((() => {
      const t9 = this.getSafeAreaContext();
      if (!t9.isCardModal || this.enterAnimation || this.leaveAnimation || this.handleViewTransition(), t9.isSheetModal && this.updateSheetOffsetTop(), !t9.isSheetModal && !t9.isCardModal) {
        this.updateSafeAreaOverrides();
        const { contentEl: t10, hasFooter: i6 } = this.findContentAndFooter();
        this.clearContentSafeAreaPadding(t10), this.applyFullscreenSafeAreaTo(t10, i6);
      }
    }), 50));
  }
  breakpointsChanged(t9) {
    void 0 !== t9 && (this.sortedBreakpoints = t9.sort(((t10, i6) => t10 - i6)));
  }
  connectedCallback() {
    const { el: t9 } = this;
    I(t9), this.triggerChanged(), (this.presented || this.isPresenting) && this.restoreSafeAreaOverrides(), this.presented && (q(t9), this.initParentRemovalObserver());
  }
  disconnectedCallback() {
    this.triggerController.removeClickListener(), this.cleanupViewTransitionListener(), this.cleanupParentRemovalObserver(), this.cleanupSafeAreaOverrides(), this.presented && V();
  }
  componentWillLoad() {
    const { breakpoints: t9, initialBreakpoint: i6, el: o8, htmlAttributes: a7 } = this, s11 = this.isSheetModal = void 0 !== t9 && void 0 !== i6, r17 = ["aria-label", "role"];
    this.inheritedAttributes = s2(o8, r17), o8.parentNode && (this.cachedOriginalParent = o8.parentNode), void 0 !== a7 && r17.forEach(((t10) => {
      a7[t10] && (this.inheritedAttributes = __spreadProps(__spreadValues({}, this.inheritedAttributes), { [t10]: a7[t10] }), delete a7[t10]);
    })), s11 && (this.currentBreakpoint = this.initialBreakpoint), void 0 === t9 || void 0 === i6 || t9.includes(i6) || d("[ion-modal] - Your breakpoints array must include the initialBreakpoint value."), this.htmlAttributes?.id || M3(this.el);
  }
  componentDidLoad() {
    true === this.isOpen && f((() => this.present())), this.breakpointsChanged(this.breakpoints), this.triggerChanged();
  }
  getDelegate(t9 = false) {
    if (this.workingDelegate && !t9) return { delegate: this.workingDelegate, inline: this.inline };
    const i6 = this.inline = null !== this.el.parentNode && !this.hasController;
    return { inline: i6, delegate: this.workingDelegate = i6 ? this.delegate || this.coreDelegate : this.delegate };
  }
  async checkCanDismiss(t9, i6) {
    const { canDismiss: o8 } = this;
    return "function" == typeof o8 ? o8(t9, i6) : o8;
  }
  async present() {
    const t9 = await this.lockController.lock();
    if (this.presented) return void t9();
    const { presentingElement: i6, el: o8 } = this;
    this.currentBreakpoint = this.initialBreakpoint;
    const { inline: e5, delegate: s11 } = this.getDelegate(true);
    this.ionMount.emit(), this.usersElement = await t4(s11, o8, this.component, ["ion-page"], this.componentProps, e5), o3(o8) ? await L(this.usersElement) : this.keepContentsMounted || await E(), Y((() => this.el.classList.add("show-modal"))), this.isSheetModal = void 0 !== this.breakpoints && void 0 !== this.initialBreakpoint, this.isPresenting = true;
    const r17 = void 0 !== i6;
    try {
      this.setInitialSafeAreaOverrides(), r17 && "ios" === P(this) && (this.statusBarStyle = await Q2.getStyle(), tt()), await J2(this, "modalEnter", pt, ct, { presentingEl: i6, currentBreakpoint: this.initialBreakpoint, backdropBreakpoint: this.backdropBreakpoint, expandToScroll: this.expandToScroll });
    } finally {
      this.isPresenting = false;
    }
    this.updateSafeAreaOverrides(), this.applyFullscreenSafeArea(), "undefined" != typeof window && (this.keyboardOpenCallback = () => {
      this.gesture && (this.gesture.enable(false), f((() => {
        this.gesture && this.gesture.enable(true);
      })));
    }, window.addEventListener(o4, this.keyboardOpenCallback)), this.isSheetModal ? this.initSheetGesture() : r17 && this.initSwipeToClose(), this.initViewTransitionListener(), this.initParentRemovalObserver(), t9();
  }
  initSwipeToClose() {
    if ("ios" !== P(this)) return;
    const { el: t9 } = this, i6 = this.leaveAnimation || e.get("modalLeave", lt), o8 = this.animation = i6(t9, { presentingEl: this.presentingElement, expandToScroll: this.expandToScroll });
    i2(t9) ? (this.gesture = ((t10, i7, o9, e5, a7, s11, r17) => {
      const n8 = 0.5, d10 = t10.offsetHeight;
      let p8 = false, f7 = false, u9 = null, b6 = true, x6 = 0;
      const v9 = n2({ el: t10, gestureName: "modalSwipeToClose", gesturePriority: dn, direction: "y", threshold: 10, canStart: (t11) => {
        const i8 = t11.event.target;
        return null === i8 || !i8.closest || (u9 = l4(i8), u9 ? ot(u9) : null === i8.closest("ion-footer"));
      }, onStart: (o10) => {
        const { deltaY: e6 } = o10;
        window.getSelection()?.removeAllRanges(), b6 = !u9 || !n4(u9) || u9.scrollY, f7 = void 0 !== t10.canDismiss && true !== t10.canDismiss, e6 > 0 && u9 && p2(u9), i7.progressStart(true, p8 ? 1 : 0), a7();
      }, onMove: (e6) => {
        const { deltaY: a8 } = e6;
        a8 > 0 && u9 && p2(u9);
        const r18 = e6.deltaY / d10, h7 = r18 >= 0 && f7, p9 = h7 ? 0.2 : 0.9999, l11 = h7 ? at(r18 / p9) : r18, m12 = h2(1e-4, l11, p9);
        i7.progressStep(m12), m12 >= n8 && x6 < n8 ? it(o9) : m12 < n8 && x6 >= n8 && tt(), x6 = m12;
        const b7 = { currentY: e6.currentY, deltaY: e6.deltaY, velocityY: e6.velocityY, progress: nt(t10, e6.deltaY) };
        s11(b7);
      }, onEnd: (o10) => {
        const a8 = o10.velocityY, s12 = o10.deltaY / d10, h7 = s12 >= 0 && f7, l11 = h7 ? 0.2 : 0.9999, c11 = h7 ? at(s12 / l11) : s12, x7 = h2(1e-4, c11, l11), w7 = !h7 && (o10.deltaY + 1e3 * a8) / d10 >= n8;
        let g6 = w7 ? -1e-3 : 1e-3;
        w7 ? (i7.easing("cubic-bezier(0.32, 0.72, 0, 1)"), g6 += t2([0, 0], [0.32, 0.72], [0, 1], [1, 1], x7)[0]) : (i7.easing("cubic-bezier(1, 0, 0.68, 0.28)"), g6 += t2([0, 0], [1, 0], [0.68, 0.28], [1, 1], x7)[0]);
        const k5 = rt(w7 ? s12 * d10 : (1 - x7) * d10, a8);
        p8 = w7, v9.enable(false), u9 && v2(u9, b6), i7.onFinish((() => {
          w7 || v9.enable(true);
        })).progressEnd(w7 ? 1 : 0, g6, k5);
        const A4 = h7 && x7 > l11 / 4;
        A4 ? et(t10, i7) : w7 && e5();
        const Y4 = h7 ? A4 && "function" == typeof t10.canDismiss : w7, D2 = { currentY: o10.currentY, deltaY: o10.deltaY, velocityY: o10.velocityY, progress: nt(t10, o10.deltaY), isDismissing: Y4 };
        r17(D2);
      } });
      return v9;
    })(t9, o8, this.statusBarStyle ?? X2.Default, (() => this.cardOnDismiss()), (() => this.onDragStart()), ((t10) => this.onDragMove(t10)), ((t10) => this.onDragEnd(t10))), this.gesture.enable(true)) : m2(t9);
  }
  initSheetGesture() {
    const { wrapperEl: t9, initialBreakpoint: i6, backdropBreakpoint: o8 } = this;
    if (!t9 || void 0 === i6) return;
    const e5 = this.enterAnimation || e.get("modalEnter", pt), a7 = this.animation = e5(this.el, { presentingEl: this.presentingElement, currentBreakpoint: i6, backdropBreakpoint: o8, expandToScroll: this.expandToScroll });
    a7.progressStart(true, 1);
    const { gesture: r17, moveSheetToBreakpoint: n8, resetContentScroll: d10 } = ((t10, i7, o9, e6, a8, s11, r18 = [], n9, d11, p8, c11, m12, f7, u9) => {
      const b6 = { WRAPPER_KEYFRAMES: [{ offset: 0, transform: "translateY(0%)" }, { offset: 1, transform: "translateY(100%)" }], BACKDROP_KEYFRAMES: 0 !== a8 ? [{ offset: 0, opacity: "var(--backdrop-opacity)" }, { offset: 1 - a8, opacity: 0 }, { offset: 1, opacity: 0 }] : [{ offset: 0, opacity: "var(--backdrop-opacity)" }, { offset: 1, opacity: 0.01 }], CONTENT_KEYFRAMES: [{ offset: 0, maxHeight: "100%" }, { offset: 1, maxHeight: "0%" }] }, x6 = t10.querySelector("ion-content"), v9 = x6?.scrollY ?? true, w7 = o9.clientHeight;
      let A4 = e6, Y4 = 0, D2 = false, S3 = null, C3 = null, E4 = null, O3 = null;
      const B3 = r18[r18.length - 1], M5 = r18[0], P4 = s11.childAnimations.find(((t11) => "wrapperAnimation" === t11.id)), I5 = s11.childAnimations.find(((t11) => "backdropAnimation" === t11.id)), N2 = s11.childAnimations.find(((t11) => "contentAnimation" === t11.id)), j4 = () => {
        false !== t10.focusTrap && false !== t10.showBackdrop && (t10.style.setProperty("pointer-events", "auto"), i7.style.setProperty("pointer-events", "auto"), t10.classList.remove(ln));
      }, z4 = () => {
        t10.style.setProperty("pointer-events", "none"), i7.style.setProperty("pointer-events", "none"), t10.classList.add(ln);
      }, R4 = (i8) => {
        if (!C3 && (C3 = Array.from(t10.querySelectorAll("ion-footer")), !C3.length)) return;
        const o10 = t10.querySelector(".ion-page");
        if (O3 = i8, "stationary" === i8) C3.forEach(((t11) => {
          t11.classList.remove("modal-footer-moving"), t11.style.removeProperty("position"), t11.style.removeProperty("width"), t11.style.removeProperty("height"), t11.style.removeProperty("top"), t11.style.removeProperty("left"), o10?.style.removeProperty("padding-bottom"), o10?.appendChild(t11);
        }));
        else {
          let i9 = 0;
          C3.forEach(((o11, e7) => {
            const a9 = o11.getBoundingClientRect(), s12 = document.body.getBoundingClientRect();
            i9 += o11.clientHeight;
            const r19 = a9.top - s12.top, n10 = a9.left - s12.left;
            if (o11.style.setProperty("--pinned-width", `${o11.clientWidth}px`), o11.style.setProperty("--pinned-height", `${o11.clientHeight}px`), o11.style.setProperty("--pinned-top", `${r19}px`), o11.style.setProperty("--pinned-left", `${n10}px`), 0 === e7) {
              E4 = r19;
              const i10 = t10.querySelector("ion-header");
              i10 && (E4 -= i10.clientHeight);
            }
          })), C3.forEach(((t11) => {
            o10?.style.setProperty("padding-bottom", `${i9}px`), t11.classList.add("modal-footer-moving"), t11.style.setProperty("position", "absolute"), t11.style.setProperty("width", "var(--pinned-width)"), t11.style.setProperty("height", "var(--pinned-height)"), t11.style.setProperty("top", "var(--pinned-top)"), t11.style.setProperty("left", "var(--pinned-left)"), document.body.appendChild(t11);
          }));
        }
      };
      P4 && I5 && (P4.keyframes([...b6.WRAPPER_KEYFRAMES]), I5.keyframes([...b6.BACKDROP_KEYFRAMES]), N2?.keyframes([...b6.CONTENT_KEYFRAMES]), s11.progressStart(true, 1 - A4), A4 > a8 && false !== t10.focusTrap && false !== t10.showBackdrop ? j4() : z4()), x6 && A4 !== B3 && n9 && (x6.scrollY = false);
      const $2 = (i8) => {
        const { breakpoint: o10, canDismiss: e7, breakpointOffset: d12, animated: h7 } = i8, l11 = e7 && 0 === o10, m13 = l11 ? A4 : o10, f8 = 0 !== m13;
        return A4 = 0, P4 && I5 && (P4.keyframes([{ offset: 0, transform: `translateY(${100 * d12}%)` }, { offset: 1, transform: `translateY(${100 * (1 - m13)}%)` }]), I5.keyframes([{ offset: 0, opacity: `calc(var(--backdrop-opacity) * ${J3(1 - d12, a8)})` }, { offset: 1, opacity: `calc(var(--backdrop-opacity) * ${J3(m13, a8)})` }]), N2 && N2.keyframes([{ offset: 0, maxHeight: 100 * (1 - d12) + "%" }, { offset: 1, maxHeight: 100 * m13 + "%" }]), s11.progressStep(0)), H4.enable(false), l11 ? et(t10, s11) : f8 || p8(), !x6 || m13 !== r18[r18.length - 1] && n9 || (x6.scrollY = v9), n9 || 0 !== m13 || R4("stationary"), new Promise(((i9) => {
          s11.onFinish((() => {
            f8 ? (n9 || R4("stationary"), P4 && I5 ? f((() => {
              P4.keyframes([...b6.WRAPPER_KEYFRAMES]), I5.keyframes([...b6.BACKDROP_KEYFRAMES]), N2?.keyframes([...b6.CONTENT_KEYFRAMES]), s11.progressStart(true, 1 - m13), A4 = m13, c11(A4), A4 > a8 && false !== t10.focusTrap && false !== t10.showBackdrop ? j4() : z4(), H4.enable(true), i9();
            })) : (H4.enable(true), i9())) : i9();
          }), { oneTimeCallback: true }).progressEnd(1, 0, h7 ? 500 : 0);
        }));
      }, L4 = (t11, i8) => {
        const o10 = F3(t11 + 350 * i8);
        return r18.reduce(((t12, i9) => Math.abs(i9 - o10) < Math.abs(t12 - o10) ? i9 : t12));
      }, F3 = (t11) => {
        const i8 = Math.round(1e3 * (A4 - t11 / w7)) / 1e3;
        return h2(0, i8, 1);
      }, W3 = (t11) => {
        const i8 = (F3(t11) - M5) / (B3 - M5);
        return h2(0, i8, 1);
      }, H4 = n2({ el: o9, gestureName: "modalSheet", gesturePriority: 40, direction: "y", threshold: 10, canStart: (t11) => {
        const i8 = l4(t11.event.target);
        return A4 = d11(), !(i8 && (!n9 || 1 === A4)) || ot(i8);
      }, onStart: (i8) => {
        if (window.getSelection()?.removeAllRanges(), D2 = void 0 !== t10.canDismiss && true !== t10.canDismiss && 0 === M5, !n9) {
          const t11 = l4(i8.event.target);
          S3 = t11 && n4(t11) ? m(t11).querySelector(".inner-scroll") : t11;
        }
        n9 || R4("moving"), i8.deltaY > 0 && x6 && (x6.scrollY = false), f((() => {
          t10.focus();
        })), s11.progressStart(true, 1 - A4), m12();
      }, onMove: (t11) => {
        if (n9 || null === E4 || null === O3 || (t11.currentY >= E4 && "moving" === O3 ? R4("stationary") : t11.currentY < E4 && "stationary" === O3 && R4("moving")), !n9 && t11.deltaY <= 0 && S3) return;
        t11.deltaY > 0 && x6 && (x6.scrollY = false);
        const i8 = r18.length > 1 ? 1 - r18[1] : void 0, o10 = 1 - A4 + t11.deltaY / w7, e7 = void 0 !== i8 && o10 >= i8 && D2, a9 = e7 ? 0.95 : 0.9999, d12 = e7 && void 0 !== i8 ? i8 + at((o10 - i8) / (a9 - i8)) : o10;
        Y4 = h2(1e-4, d12, a9), s11.progressStep(Y4);
        const h7 = L4(t11.deltaY, t11.velocityY), p9 = { currentY: t11.currentY, deltaY: t11.deltaY, velocityY: t11.velocityY, progress: W3(t11.deltaY), snapBreakpoint: h7 };
        f7(p9);
      }, onEnd: (i8) => {
        const o10 = L4(i8.deltaY, i8.velocityY), e7 = D2 && 0 === o10 ? "function" == typeof t10.canDismiss : 0 === o10, a9 = { currentY: i8.currentY, deltaY: i8.deltaY, velocityY: i8.velocityY, progress: W3(i8.deltaY), snapBreakpoint: o10, isDismissing: e7 };
        if (!n9 && i8.deltaY <= 0 && S3 && S3.scrollTop > 0) return R4("stationary"), void u9(__spreadProps(__spreadValues({}, a9), { isDismissing: false }));
        $2({ breakpoint: o10, breakpointOffset: Y4, canDismiss: D2, animated: true }), u9(a9);
      } });
      return { gesture: H4, moveSheetToBreakpoint: $2, resetContentScroll: () => {
        x6 && (x6.scrollY = v9);
      } };
    })(this.el, this.backdropEl, t9, i6, o8, a7, this.sortedBreakpoints, this.expandToScroll, (() => this.currentBreakpoint ?? 0), (() => this.sheetOnDismiss()), ((t10) => {
      this.currentBreakpoint !== t10 && (this.currentBreakpoint = t10, this.ionBreakpointDidChange.emit({ breakpoint: t10 }));
    }), (() => this.onDragStart()), ((t10) => this.onDragMove(t10)), ((t10) => this.onDragEnd(t10)));
    this.gesture = r17, this.moveSheetToBreakpoint = n8, this.resetSheetContentScroll = d10, this.gesture.enable(true), (false === this.showBackdrop || false === this.focusTrap || o8 > 0) && this.setupChildRoutePassthrough();
  }
  setupChildRoutePassthrough() {
    this.cachedPageParent = this.getOriginalPageParent();
    const t9 = this.cachedPageParent;
    if (!t9 || "ION-APP" === t9.tagName) return;
    if (Array.from(t9.children).some(((t10) => !(t10 === this.el || t10 instanceof A && "none" === window.getComputedStyle(t10).display || "TEMPLATE" === t10.tagName || "SLOT" === t10.tagName || t10.nodeType === Node.TEXT_NODE && !t10.textContent?.trim())))) return;
    t9.classList.add("ion-page-overlay-passthrough");
    const o8 = t9.parentElement;
    "ION-ROUTER-OUTLET" === o8?.tagName && "ION-APP" !== o8.parentElement?.tagName && (o8.style.setProperty("pointer-events", "none"), o8.setAttribute("data-overlay-passthrough", "true"));
  }
  getOriginalPageParent() {
    if (!this.cachedOriginalParent) return null;
    let t9 = this.cachedOriginalParent;
    for (; t9 && !t9.classList.contains("ion-page"); ) t9 = t9.parentElement;
    return t9;
  }
  cleanupChildRoutePassthrough() {
    const t9 = this.cachedPageParent;
    if (!t9) return;
    t9.classList.remove("ion-page-overlay-passthrough");
    const i6 = t9.parentElement;
    i6?.hasAttribute("data-overlay-passthrough") && (i6.style.removeProperty("pointer-events"), i6.removeAttribute("data-overlay-passthrough")), this.cachedPageParent = void 0;
  }
  sheetOnDismiss() {
    this.gestureAnimationDismissing = true, this.animation.onFinish((async () => {
      this.currentBreakpoint = 0, this.ionBreakpointDidChange.emit({ breakpoint: this.currentBreakpoint }), await this.dismiss(void 0, sn), this.gestureAnimationDismissing = false;
    }));
  }
  cardOnDismiss() {
    this.gestureAnimationDismissing = true, it(this.statusBarStyle), this.animation.onFinish((async () => {
      await this.dismiss(void 0, sn), this.gestureAnimationDismissing = false;
    }));
  }
  async dismiss(t9, i6) {
    if (this.gestureAnimationDismissing && i6 !== sn) return false;
    clearTimeout(this.resizeTimeout), this.resizeTimeout = void 0;
    const o8 = await this.lockController.lock();
    if (await this.dismissNestedModals(), "handler" !== i6 && !await this.checkCanDismiss(t9, i6)) return o8(), false;
    const { presentingElement: e5 } = this;
    void 0 !== e5 && "ios" === P(this) && it(this.statusBarStyle), "undefined" != typeof window && this.keyboardOpenCallback && (window.removeEventListener(o4, this.keyboardOpenCallback), this.keyboardOpenCallback = void 0);
    const s11 = await W(this, t9, i6, "modalLeave", lt, mt, { presentingEl: e5, currentBreakpoint: this.currentBreakpoint ?? this.initialBreakpoint, backdropBreakpoint: this.backdropBreakpoint, expandToScroll: this.expandToScroll });
    if (s11) {
      const { delegate: t10 } = this.getDelegate();
      await o7(t10, this.usersElement), Y((() => this.el.classList.remove("show-modal"))), this.animation && this.animation.destroy(), this.gesture && this.gesture.destroy(), this.resetSheetContentScroll?.(), this.resetSheetContentScroll = void 0, this.cleanupViewTransitionListener(), this.cleanupParentRemovalObserver(), this.cleanupSafeAreaOverrides(), this.cleanupChildRoutePassthrough();
    }
    return this.currentBreakpoint = void 0, this.animation = void 0, o8(), s11;
  }
  onDidDismiss() {
    return Q(this.el, "ionModalDidDismiss");
  }
  onWillDismiss() {
    return Q(this.el, "ionModalWillDismiss");
  }
  async setCurrentBreakpoint(t9) {
    if (!this.isSheetModal) return void d("[ion-modal] - setCurrentBreakpoint is only supported on sheet modals.");
    if (!this.breakpoints.includes(t9)) return void d(`[ion-modal] - Attempted to set invalid breakpoint value ${t9}. Please double check that the breakpoint value is part of your defined breakpoints.`);
    const { currentBreakpoint: i6, moveSheetToBreakpoint: o8, canDismiss: a7, breakpoints: s11, animated: r17 } = this;
    i6 !== t9 && o8 && (this.sheetTransition = o8({ breakpoint: t9, breakpointOffset: 1 - i6, canDismiss: void 0 !== a7 && true !== a7 && 0 === s11[0], animated: r17 }), await this.sheetTransition, this.sheetTransition = void 0);
  }
  async getCurrentBreakpoint() {
    return this.currentBreakpoint;
  }
  async moveToNextBreakpoint() {
    const { breakpoints: t9, currentBreakpoint: i6 } = this;
    if (!t9 || null == i6) return false;
    const o8 = t9.filter(((t10) => 0 !== t10)), e5 = o8.indexOf(i6), a7 = o8[(e5 + 1) % o8.length];
    return await this.setCurrentBreakpoint(a7), true;
  }
  initViewTransitionListener() {
    "ios" !== P(this) || !this.presentingElement || this.enterAnimation || this.leaveAnimation || (this.currentViewIsPortrait = window.innerWidth < 768);
  }
  handleViewTransition() {
    if (!this.presented) return;
    const t9 = window.innerWidth < 768;
    if (this.currentViewIsPortrait === t9) return;
    this.viewTransitionAnimation && (this.viewTransitionAnimation.destroy(), this.viewTransitionAnimation = void 0);
    const { presentingElement: i6 } = this;
    if (!i6) return;
    let o8;
    o8 = this.currentViewIsPortrait && !t9 ? ((t10, i7, o9 = 300) => {
      const { presentingEl: e5 } = i7;
      if (!e5) return r("portrait-to-landscape-transition");
      const a7 = "ION-MODAL" === e5.tagName && void 0 !== e5.presentingElement, s11 = m(e5), r17 = document.body, n8 = r("portrait-to-landscape-transition").addElement(t10).easing("cubic-bezier(0.32,0.72,0,1)").duration(o9), d10 = r().beforeStyles({ transform: "translateY(0)", "transform-origin": "top center", overflow: "hidden" });
      if (a7) {
        const t11 = "translateY(-10px) scale(0.915)", i8 = "translateY(0px) scale(1)";
        d10.addElement(e5).afterStyles({ transform: i8 }).fromTo("transform", t11, i8).fromTo("filter", "contrast(0.85)", "contrast(1)");
        const o10 = r().addElement(s11.querySelector(".modal-shadow")).afterStyles({ transform: i8, opacity: "0" }).fromTo("transform", t11, i8);
        n8.addAnimation([d10, o10]);
      } else {
        const i8 = m(t10), o10 = r().addElement(i8.querySelectorAll(".modal-wrapper, .modal-shadow")).fromTo("opacity", "1", "1"), a8 = r().addElement(i8.querySelector("ion-backdrop")).fromTo("opacity", "var(--backdrop-opacity)", "var(--backdrop-opacity)"), s12 = `translateY(${CSS.supports("width", "max(0px, 1px)") ? "max(30px, var(--ion-safe-area-top))" : "30px"}) scale(0.915)`;
        d10.addElement(e5).afterStyles({ transform: "translateY(0px) scale(1)", "border-radius": "0px" }).beforeAddWrite((() => r17.style.setProperty("background-color", ""))).fromTo("transform", s12, "translateY(0px) scale(1)").fromTo("filter", "contrast(0.85)", "contrast(1)").fromTo("border-radius", "10px 10px 0 0", "0px"), n8.addAnimation([d10, o10, a8]);
      }
      return n8;
    })(this.el, { presentingEl: i6 }) : ((t10, i7, o9 = 300) => {
      const { presentingEl: e5 } = i7;
      if (!e5) return r("landscape-to-portrait-transition");
      const a7 = "ION-MODAL" === e5.tagName && void 0 !== e5.presentingElement, s11 = m(e5), r17 = document.body, n8 = r("landscape-to-portrait-transition").addElement(t10).easing("cubic-bezier(0.32,0.72,0,1)").duration(o9), d10 = r().beforeStyles({ transform: "translateY(0)", "transform-origin": "top center", overflow: "hidden" });
      if (a7) {
        const t11 = "translateY(-10px) scale(0.915)", i8 = "translateY(0) scale(1)";
        d10.addElement(e5).afterStyles({ transform: i8 }).fromTo("transform", t11, i8);
        const o10 = r().addElement(s11.querySelector(".modal-shadow")).afterStyles({ transform: i8, opacity: "0" }).fromTo("transform", t11, i8);
        n8.addAnimation([d10, o10]);
      } else {
        const i8 = m(t10), o10 = r().addElement(i8.querySelectorAll(".modal-wrapper, .modal-shadow")).fromTo("opacity", "1", "1"), a8 = r().addElement(i8.querySelector("ion-backdrop")).fromTo("opacity", "var(--backdrop-opacity)", "var(--backdrop-opacity)"), s12 = `translateY(${CSS.supports("width", "max(0px, 1px)") ? "max(30px, var(--ion-safe-area-top))" : "30px"}) scale(0.915)`;
        d10.addElement(e5).afterStyles({ transform: s12 }).beforeAddWrite((() => r17.style.setProperty("background-color", "black"))).keyframes([{ offset: 0, transform: "translateY(0px) scale(1)", filter: "contrast(1)", borderRadius: "0px" }, { offset: 0.2, transform: "translateY(0px) scale(1)", filter: "contrast(1)", borderRadius: "10px 10px 0 0" }, { offset: 1, transform: s12, filter: "contrast(0.85)", borderRadius: "10px 10px 0 0" }]), n8.addAnimation([d10, o10, a8]);
      }
      return n8;
    })(this.el, { presentingEl: i6 }), this.currentViewIsPortrait = t9, this.viewTransitionAnimation = o8, o8.play().then((() => {
      this.viewTransitionAnimation = void 0, f((() => this.updateSafeAreaOverrides())), this.reinitSwipeToClose();
    }));
  }
  cleanupViewTransitionListener() {
    this.resizeTimeout && (clearTimeout(this.resizeTimeout), this.resizeTimeout = void 0), this.viewTransitionAnimation && (this.viewTransitionAnimation.destroy(), this.viewTransitionAnimation = void 0);
  }
  reinitSwipeToClose() {
    "ios" === P(this) && this.presentingElement && (this.gesture && (this.gesture.destroy(), this.gesture = void 0), this.animation && (this.animation.progressEnd(0, 0, 0), this.animation.destroy(), this.animation = void 0), f((() => {
      this.ensureCorrectModalPosition(), this.initSwipeToClose();
    })));
  }
  ensureCorrectModalPosition() {
    const { el: t9, presentingElement: i6 } = this, o8 = m(t9).querySelector(".modal-wrapper");
    if (o8 && (o8.style.transform = "translateY(0vh)", o8.style.opacity = "1"), "ION-MODAL" === i6?.tagName) if (window.innerWidth < 768) {
      const t10 = CSS.supports("width", "max(0px, 1px)") ? "max(30px, var(--ion-safe-area-top))" : "30px";
      i6.style.transform = `translateY(${t10}) scale(0.915)`;
    } else i6.style.transform = "translateY(0px) scale(1)";
  }
  async dismissNestedModals() {
    const t9 = document.querySelectorAll(`ion-modal[data-parent-ion-modal="${this.el.id}"]`);
    t9?.forEach((async (t10) => {
      await t10.dismiss(void 0, "parent-dismissed");
    }));
  }
  initParentRemovalObserver() {
    "undefined" != typeof MutationObserver && "undefined" != typeof window && this.cachedOriginalParent && this.cachedOriginalParent.nodeType !== Node.DOCUMENT_NODE && this.cachedOriginalParent.nodeType !== Node.DOCUMENT_FRAGMENT_NODE && (this.hasController || this.cachedOriginalParent === document.body || "ION-APP" === this.cachedOriginalParent.tagName || (this.cleanupParentRemovalObserver(), this.parentRemovalObserver = new MutationObserver(((t9) => {
      t9.forEach(((t10) => {
        "childList" === t10.type && t10.removedNodes.length > 0 && (Array.from(t10.removedNodes).some(((t11) => {
          const i6 = t11 === this.cachedOriginalParent, o8 = !!this.cachedOriginalParent && t11.contains?.(this.cachedOriginalParent);
          return i6 || o8;
        })) || this.cachedOriginalParent && !this.cachedOriginalParent.isConnected) && (this.dismiss(void 0, "parent-removed"), this.cachedOriginalParent = void 0);
      }));
    })), this.parentRemovalObserver.observe(document.body, { childList: true, subtree: true })));
  }
  cleanupParentRemovalObserver() {
    this.parentRemovalObserver?.disconnect(), this.parentRemovalObserver = void 0;
  }
  onDragStart() {
    this.ionDragStart.emit();
  }
  onDragMove(t9) {
    this.ionDragMove.emit(t9);
  }
  onDragEnd(t9) {
    this.ionDragEnd.emit(t9);
  }
  getSafeAreaContext() {
    return { isSheetModal: this.isSheetModal, isCardModal: void 0 !== this.presentingElement && "ios" === P(this), presentingElement: this.presentingElement, breakpoints: this.breakpoints, currentBreakpoint: this.currentBreakpoint };
  }
  watchHeightForContent() {
    var t9;
    this.isSheetModal || (this.unsubscribeHeightChange?.(), this.unsubscribeHeightChange = (t9 = () => {
      this.el.querySelectorAll("ion-content").forEach(((t10) => t10.recalculateDimensions()));
    }, p(this.el, "--height", (() => t9()))));
  }
  setInitialSafeAreaOverrides() {
    const t9 = __spreadProps(__spreadValues({}, this.getSafeAreaContext()), { coveredAxes: xt(this.el) }), i6 = ((t10) => {
      const { isSheetModal: i7, isCardModal: o9 } = t10;
      if (i7) return { top: "0px", bottom: "inherit", left: "0px", right: "0px" };
      if (o9) return { top: "inherit", bottom: "inherit", left: "0px", right: "0px" };
      const { vertical: e5, horizontal: a7 } = t10.coveredAxes ?? { vertical: true, horizontal: true };
      return { top: e5 ? "inherit" : "0px", bottom: e5 ? "inherit" : "0px", left: a7 ? "inherit" : "0px", right: a7 ? "inherit" : "0px" };
    })(t9);
    var o8;
    wt(this.el, i6), this.watchHeightForContent(), t9.isSheetModal && (this.updateSheetOffsetTop(), this.unsubscribeRootSafeAreaTop?.(), this.unsubscribeRootSafeAreaTop = (o8 = (t10) => this.updateSheetOffsetTop(t10), p(d2?.document?.body, "--ion-safe-area-top", o8, bt())));
  }
  updateSheetOffsetTop(t9) {
    const i6 = t9 ?? bt();
    this.el.style.setProperty("--ion-modal-offset-top", `${i6}px`);
  }
  updateSafeAreaOverrides() {
    const { wrapperEl: t9, el: i6 } = this, o8 = this.getSafeAreaContext();
    if (o8.isSheetModal) return;
    if (o8.isCardModal) return;
    if (!t9) return;
    const e5 = ((t10) => {
      const i7 = t10.getBoundingClientRect();
      return { top: i7.top <= 5 ? "inherit" : "0px", bottom: i7.bottom >= (d2?.innerHeight ?? 0) - 5 ? "inherit" : "0px", left: i7.left <= 5 ? "inherit" : "0px", right: i7.right >= (d2?.innerWidth ?? 0) - 5 ? "inherit" : "0px" };
    })(t9);
    wt(i6, e5);
  }
  applyFullscreenSafeArea() {
    const t9 = this.getSafeAreaContext();
    if (t9.isSheetModal || t9.isCardModal) return;
    const { contentEl: i6, hasFooter: o8 } = this.findContentAndFooter();
    this.applyFullscreenSafeAreaTo(i6, o8);
  }
  applyFullscreenSafeAreaTo(t9, i6) {
    t9 && !i6 && t9.style.setProperty("--internal-content-safe-area-padding-bottom", "var(--ion-safe-area-bottom, 0px)");
  }
  clearContentSafeAreaPadding(t9) {
    t9 && t9.style.removeProperty("--internal-content-safe-area-padding-bottom");
  }
  findContentAndFooter() {
    let t9 = null, i6 = false;
    for (const o8 of Array.from(this.el.children)) {
      "ION-CONTENT" === o8.tagName && (t9 = o8), "ION-FOOTER" === o8.tagName && (i6 = true);
      for (const e5 of Array.from(o8.children)) "ION-CONTENT" !== e5.tagName || t9 || (t9 = e5), "ION-FOOTER" === e5.tagName && (i6 = true);
    }
    return { contentEl: t9, hasFooter: i6 };
  }
  cleanupSafeAreaOverrides() {
    var t9;
    (t9 = this.el).style.removeProperty("--ion-safe-area-top"), t9.style.removeProperty("--ion-safe-area-bottom"), t9.style.removeProperty("--ion-safe-area-left"), t9.style.removeProperty("--ion-safe-area-right"), this.unsubscribeRootSafeAreaTop?.(), this.unsubscribeRootSafeAreaTop = void 0, this.unsubscribeHeightChange?.(), this.unsubscribeHeightChange = void 0, this.el.style.removeProperty("--ion-modal-offset-top");
    const { contentEl: i6 } = this.findContentAndFooter();
    this.clearContentSafeAreaPadding(i6);
  }
  restoreSafeAreaOverrides() {
    this.setInitialSafeAreaOverrides(), this.applyFullscreenSafeArea(), f((() => {
      if (!this.presented || !this.el.isConnected || this.isPresenting) return;
      const { width: t9, height: i6 } = this.el.getBoundingClientRect();
      0 === t9 && 0 === i6 || this.updateSafeAreaOverrides();
    }));
  }
  render() {
    const { handle: t9, isSheetModal: i6, presentingElement: o8, htmlAttributes: e5, handleBehavior: a7, inheritedAttributes: s11, focusTrap: d10, expandToScroll: h7 } = this, p8 = false !== t9 && i6, l11 = P(this), c11 = void 0 !== o8 && "ios" === l11, m12 = "cycle" === a7;
    return Rt(_t, __spreadProps(__spreadValues({ key: "0f5bf017911db2f82bc69ba85b173b7573a21d6c", "no-router": true, tabIndex: m12 && i6 && p8 ? 0 : -1 }, e5), { style: { zIndex: `${2e4 + this.overlayIndex}` }, class: __spreadValues({ [l11]: true, "modal-default": !c11 && !i6, "modal-card": c11, "modal-sheet": i6, "modal-no-expand-scroll": i6 && !h7, "overlay-hidden": true, [ln]: false === d10 }, r6(this.cssClass)), onIonBackdropTap: this.onBackdropTap, onIonModalDidPresent: this.onLifecycle, onIonModalWillPresent: this.onLifecycle, onIonModalWillDismiss: this.onLifecycle, onIonModalDidDismiss: this.onLifecycle, onFocus: this.onModalFocus }), Rt("ion-backdrop", { key: "16ead017af217106e7eceb53a727f9b0b2dcf956", ref: (t10) => this.backdropEl = t10, visible: this.showBackdrop, tappable: this.backdropDismiss, part: "backdrop" }), "ios" === l11 && Rt("div", { key: "e040ccf1fd3757245c9804258e1d0d651a0af622", class: "modal-shadow" }), Rt(s7, { key: "462e5424d6e04684e68cfd71bf1e526af6446681", overlay: this.el, edge: "start" }), Rt("div", __spreadProps(__spreadValues({ key: "98de2956a7dbbb3fd2709b689426ff00debf96d9", role: "dialog" }, s11), { "aria-modal": "true", tabIndex: -1, class: "modal-wrapper ion-overlay-wrapper", part: "content", ref: (t10) => this.wrapperEl = t10 }), p8 && Rt("button", { key: "33d09f0ec7ad39e64fef18271a15491ae1f48a18", class: "modal-handle", tabIndex: m12 ? 0 : -1, "aria-label": "Activate to adjust the size of the dialog overlaying the screen", onClick: m12 ? this.onHandleClick : void 0, part: "handle", ref: (t10) => this.dragHandleEl = t10 }), Rt("slot", { key: "950bf5bbf3f29ee2888d3a46a5f0dde6566af0e8", onSlotchange: this.onSlotChange })), Rt(s7, { key: "4d28b0066b3a0c57a315844761acc454055e6339", overlay: this.el, edge: "end" }));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }], breakpoints: [{ breakpointsChanged: 0 }] };
  }
  static get style() {
    return { ios: ':host{--width:100%;--min-width:auto;--max-width:auto;--height:100%;--min-height:auto;--max-height:100%;--overflow:hidden;--border-radius:0;--border-width:0;--border-style:none;--border-color:transparent;--background:var(--ion-background-color, #fff);--box-shadow:none;--backdrop-opacity:0;left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:absolute;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;outline:none;color:var(--ion-text-color, #000);contain:strict}.modal-wrapper,ion-backdrop{pointer-events:auto}:host(.overlay-hidden){display:none}.modal-wrapper,.modal-shadow{border-radius:var(--border-radius);width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);background:var(--background);-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);overflow:var(--overflow);z-index:10}.modal-wrapper{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;outline:none}.modal-shadow{position:absolute;background:transparent}:host(.ion-disable-focus-trap) .ion-overlay-focus-boundary{display:none}@media only screen and (min-width: 768px) and (min-height: 600px){:host{--width:600px;--height:500px}}@media only screen and (min-width: 768px) and (min-height: 768px){:host{--width:600px;--height:600px}}.modal-handle{left:0px;right:0px;top:5px;border-radius:8px;-webkit-margin-start:auto;margin-inline-start:auto;-webkit-margin-end:auto;margin-inline-end:auto;position:absolute;width:36px;height:5px;-webkit-transform:translateZ(0);transform:translateZ(0);border:0;background:var(--ion-color-step-350, var(--ion-background-color-step-350, #c0c0be));cursor:pointer;z-index:11}.modal-handle::before{-webkit-padding-start:4px;padding-inline-start:4px;-webkit-padding-end:4px;padding-inline-end:4px;padding-top:4px;padding-bottom:4px;position:absolute;width:36px;height:5px;-webkit-transform:translate(-50%, -50%);transform:translate(-50%, -50%);content:""}:host(.modal-sheet){--height:calc(100% - (var(--ion-modal-offset-top, 0px) + 10px))}:host(.modal-sheet) .modal-wrapper,:host(.modal-sheet) .modal-shadow{position:absolute;bottom:0}:host(.modal-sheet.modal-no-expand-scroll) ion-footer{position:absolute;bottom:0;width:var(--width)}:host{--backdrop-opacity:var(--ion-backdrop-opacity, 0.4)}:host(.modal-card),:host(.modal-sheet){--border-radius:10px}@media only screen and (min-width: 768px) and (min-height: 600px){:host{--border-radius:10px}}.modal-wrapper{-webkit-transform:translate3d(0,  100%,  0);transform:translate3d(0,  100%,  0)}@media screen and (max-width: 767px){@supports (width: max(0px, 1px)){:host(.modal-card){--height:calc(100% - max(30px, var(--ion-safe-area-top)) - 10px)}}@supports not (width: max(0px, 1px)){:host(.modal-card){--height:calc(100% - 40px)}}:host(.modal-card) .modal-wrapper{border-start-start-radius:var(--border-radius);border-start-end-radius:var(--border-radius);border-end-end-radius:0;border-end-start-radius:0}:host(.modal-card){--backdrop-opacity:0;--width:100%;-ms-flex-align:end;align-items:flex-end}:host(.modal-card) .modal-shadow{display:none}:host(.modal-card) ion-backdrop{pointer-events:none}}@media screen and (min-width: 768px){:host(.modal-card){--width:calc(100% - 120px);--height:calc(100% - (120px + var(--ion-safe-area-top) + var(--ion-safe-area-bottom)));--max-width:720px;--max-height:1000px;--backdrop-opacity:0;--box-shadow:0px 0px 30px 10px rgba(0, 0, 0, 0.1);-webkit-transition:all 0.5s ease-in-out;transition:all 0.5s ease-in-out}:host(.modal-card) .modal-wrapper{-webkit-box-shadow:none;box-shadow:none}:host(.modal-card) .modal-shadow{-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow)}}:host(.modal-sheet) .modal-wrapper{border-start-start-radius:var(--border-radius);border-start-end-radius:var(--border-radius);border-end-end-radius:0;border-end-start-radius:0}', md: ':host{--width:100%;--min-width:auto;--max-width:auto;--height:100%;--min-height:auto;--max-height:100%;--overflow:hidden;--border-radius:0;--border-width:0;--border-style:none;--border-color:transparent;--background:var(--ion-background-color, #fff);--box-shadow:none;--backdrop-opacity:0;left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:absolute;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;outline:none;color:var(--ion-text-color, #000);contain:strict}.modal-wrapper,ion-backdrop{pointer-events:auto}:host(.overlay-hidden){display:none}.modal-wrapper,.modal-shadow{border-radius:var(--border-radius);width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);background:var(--background);-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);overflow:var(--overflow);z-index:10}.modal-wrapper{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;outline:none}.modal-shadow{position:absolute;background:transparent}:host(.ion-disable-focus-trap) .ion-overlay-focus-boundary{display:none}@media only screen and (min-width: 768px) and (min-height: 600px){:host{--width:600px;--height:500px}}@media only screen and (min-width: 768px) and (min-height: 768px){:host{--width:600px;--height:600px}}.modal-handle{left:0px;right:0px;top:5px;border-radius:8px;-webkit-margin-start:auto;margin-inline-start:auto;-webkit-margin-end:auto;margin-inline-end:auto;position:absolute;width:36px;height:5px;-webkit-transform:translateZ(0);transform:translateZ(0);border:0;background:var(--ion-color-step-350, var(--ion-background-color-step-350, #c0c0be));cursor:pointer;z-index:11}.modal-handle::before{-webkit-padding-start:4px;padding-inline-start:4px;-webkit-padding-end:4px;padding-inline-end:4px;padding-top:4px;padding-bottom:4px;position:absolute;width:36px;height:5px;-webkit-transform:translate(-50%, -50%);transform:translate(-50%, -50%);content:""}:host(.modal-sheet){--height:calc(100% - (var(--ion-modal-offset-top, 0px) + 10px))}:host(.modal-sheet) .modal-wrapper,:host(.modal-sheet) .modal-shadow{position:absolute;bottom:0}:host(.modal-sheet.modal-no-expand-scroll) ion-footer{position:absolute;bottom:0;width:var(--width)}:host{--backdrop-opacity:var(--ion-backdrop-opacity, 0.32)}@media only screen and (min-width: 768px) and (min-height: 600px){:host{--border-radius:2px;--box-shadow:0 28px 48px rgba(0, 0, 0, 0.4)}}.modal-wrapper{-webkit-transform:translate3d(0,  40px,  0);transform:translate3d(0,  40px,  0);opacity:0.01}' };
  }
}, [289, "ion-modal", { hasController: [4, "has-controller"], overlayIndex: [2, "overlay-index"], delegate: [16], keyboardClose: [4, "keyboard-close"], enterAnimation: [16], leaveAnimation: [16], breakpoints: [16], expandToScroll: [4, "expand-to-scroll"], initialBreakpoint: [2, "initial-breakpoint"], backdropBreakpoint: [2, "backdrop-breakpoint"], handle: [4], handleBehavior: [1, "handle-behavior"], component: [1], componentProps: [16], cssClass: [1, "css-class"], backdropDismiss: [4, "backdrop-dismiss"], showBackdrop: [4, "show-backdrop"], animated: [4], presentingElement: [16], htmlAttributes: [16], isOpen: [4, "is-open"], trigger: [1], keepContentsMounted: [4, "keep-contents-mounted"], focusTrap: [4, "focus-trap"], canDismiss: [4, "can-dismiss"], isSheetModal: [32], presented: [32], present: [64], dismiss: [64], onDidDismiss: [64], onWillDismiss: [64], setCurrentBreakpoint: [64], getCurrentBreakpoint: [64] }, [[9, "resize", "onWindowResize"]], { isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }], breakpoints: [{ breakpointsChanged: 0 }] }]);
var yt = { ionModalDidPresent: "ionViewDidEnter", ionModalWillPresent: "ionViewWillEnter", ionModalWillDismiss: "ionViewWillLeave", ionModalDidDismiss: "ionViewDidLeave" };
function kt() {
  "undefined" != typeof customElements && ["ion-modal", "ion-backdrop"].forEach(((t9) => {
    switch (t9) {
      case "ion-modal":
        customElements.get(re(t9)) || customElements.define(re(t9), gt);
        break;
      case "ion-backdrop":
        customElements.get(re(t9)) || e2();
    }
  }));
}

// node_modules/@ionic/core/components/ion-modal.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var r8 = kt;

// node_modules/@ionic/angular/dist/standalone/providers/modal-controller.js
var ModalController = class _ModalController extends OverlayBaseController {
  angularDelegate = inject(AngularDelegate);
  injector = inject(Injector);
  environmentInjector = inject(EnvironmentInjector);
  constructor() {
    super(P2);
    r8();
  }
  create(opts) {
    const _a = opts, { injector: customInjector } = _a, restOpts = __objRest(_a, ["injector"]);
    return super.create(__spreadProps(__spreadValues({}, restOpts), {
      delegate: this.angularDelegate.create(this.environmentInjector, this.injector, "modal", customInjector)
    }));
  }
  /** @nocollapse */
  static \u0275fac = function ModalController_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModalController)();
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _ModalController,
    factory: _ModalController.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalController, [{
    type: Injectable
  }], () => [], null);
})();

// node_modules/@ionic/core/components/p-vU3qJ6VA.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var j3 = null;
var z2 = false;
var B2 = (t9) => {
  if (null !== j3) return j3;
  if (null === t9.body) return { top: 0, bottom: 0, left: 0, right: 0 };
  const e5 = t9.createElement("div");
  e5.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;top:0;left:0;padding-top:var(--ion-safe-area-top,0px);padding-bottom:var(--ion-safe-area-bottom,0px);padding-left:var(--ion-safe-area-left,0px);padding-right:var(--ion-safe-area-right,0px);", t9.body.appendChild(e5);
  const o8 = getComputedStyle(e5), r17 = { top: parseFloat(o8.paddingTop) || 0, bottom: parseFloat(o8.paddingBottom) || 0, left: parseFloat(o8.paddingLeft) || 0, right: parseFloat(o8.paddingRight) || 0 };
  return e5.remove(), j3 = r17, z2 || (z2 = true, f((() => {
    j3 = null, z2 = false;
  }))), r17;
};
var S2 = (t9) => {
  if (!t9) return 1;
  const e5 = t9.currentCSSZoom;
  if ("number" == typeof e5 && e5 > 0) return e5;
  const { width: o8 } = t9.getBoundingClientRect(), { offsetWidth: r17 } = t9;
  if (r17 > 0 && o8 > 0) {
    const t10 = o8 / r17;
    return Math.abs(t10 - 1) < 0.01 ? 1 : t10;
  }
  return 1;
};
var E3 = (t9, e5, o8, r17 = 1) => {
  const i6 = e5.getBoundingClientRect(), s11 = i6.height / r17;
  let n8 = i6.width / r17;
  return "cover" === t9 && o8 && (n8 = o8.getBoundingClientRect().width / r17), { contentWidth: n8, contentHeight: s11 };
};
var Y3 = (t9, e5) => e5 && "ION-ITEM" === e5.tagName ? t9.findIndex(((t10) => t10 === e5)) : -1;
var M4 = (t9) => {
  const e5 = m(t9).querySelector("button");
  e5 && f((() => e5.focus()));
};
var X3 = (t9, e5, o8, r17, i6, s11, n8, a7, p8, c11, d10, h7 = 1) => {
  let l11 = { top: 0, left: 0, width: 0, height: 0 };
  if ("event" === s11) {
    if (!d10) return p8;
    l11 = { top: d10.clientY / h7, left: d10.clientX / h7, width: 1, height: 1 };
  } else {
    const t10 = d10, e6 = c11 || t10?.detail?.ionShadowTarget || t10?.target;
    if (!e6) return p8;
    const o9 = e6.getBoundingClientRect();
    l11 = { top: o9.top / h7, left: o9.left / h7, width: o9.width / h7, height: o9.height / h7 };
  }
  const v9 = K2(n8, l11, e5, o8, r17, i6, t9), f7 = U3(a7, n8, l11, e5, o8, t9), g6 = v9.top + f7.top, m12 = v9.left + f7.left, { arrowTop: b6, arrowLeft: x6 } = V2(n8, r17, i6, g6, m12, e5, o8, t9), { originX: u9, originY: w7 } = H2(n8, a7, t9);
  return { top: g6, left: m12, referenceCoordinates: l11, arrowTop: b6, arrowLeft: x6, originX: u9, originY: w7 };
};
var H2 = (t9, e5, o8) => {
  switch (t9) {
    case "top":
      return { originX: F2(e5, o8), originY: "bottom" };
    case "bottom":
      return { originX: F2(e5, o8), originY: "top" };
    case "left":
      return { originX: "right", originY: R2(e5) };
    case "right":
      return { originX: "left", originY: R2(e5) };
    case "start":
      return { originX: o8 ? "left" : "right", originY: R2(e5) };
    case "end":
      return { originX: o8 ? "right" : "left", originY: R2(e5) };
  }
};
var F2 = (t9, e5) => {
  switch (t9) {
    case "start":
      return e5 ? "right" : "left";
    case "center":
      return "center";
    case "end":
      return e5 ? "left" : "right";
  }
};
var R2 = (t9) => {
  switch (t9) {
    case "start":
      return "top";
    case "center":
      return "center";
    case "end":
      return "bottom";
  }
};
var V2 = (t9, e5, o8, r17, i6, s11, n8, a7) => {
  const p8 = { arrowTop: r17 + n8 / 2 - e5 / 2, arrowLeft: i6 + s11 - e5 / 2 }, c11 = { arrowTop: r17 + n8 / 2 - e5 / 2, arrowLeft: i6 - 1.5 * e5 };
  switch (t9) {
    case "top":
      return { arrowTop: r17 + n8, arrowLeft: i6 + s11 / 2 - e5 / 2 };
    case "bottom":
      return { arrowTop: r17 - o8, arrowLeft: i6 + s11 / 2 - e5 / 2 };
    case "left":
      return p8;
    case "right":
      return c11;
    case "start":
      return a7 ? c11 : p8;
    case "end":
      return a7 ? p8 : c11;
    default:
      return { arrowTop: 0, arrowLeft: 0 };
  }
};
var K2 = (t9, e5, o8, r17, i6, s11, n8) => {
  const a7 = { top: e5.top, left: e5.left - o8 - i6 }, p8 = { top: e5.top, left: e5.left + e5.width + i6 };
  switch (t9) {
    case "top":
      return { top: e5.top - r17 - s11, left: e5.left };
    case "right":
      return p8;
    case "bottom":
      return { top: e5.top + e5.height + s11, left: e5.left };
    case "left":
      return a7;
    case "start":
      return n8 ? p8 : a7;
    case "end":
      return n8 ? a7 : p8;
  }
};
var U3 = (t9, e5, o8, r17, i6, s11) => {
  switch (e5) {
    case "start":
    case "end":
    case "left":
    case "right":
      switch (t9) {
        case "end":
          return { top: -(i6 - o8.height), left: 0 };
        case "center":
          return { top: -(i6 / 2 - o8.height / 2), left: 0 };
        default:
          return { top: 0, left: 0 };
      }
    default:
      switch (t9) {
        case "end":
          return { top: 0, left: s11 ? 0 : -(r17 - o8.width) };
        case "center":
          return { top: 0, left: -(r17 / 2 - o8.width / 2) };
        default:
          return { top: 0, left: s11 ? -(r17 - o8.width) : 0 };
      }
  }
};
var q2 = (t9, e5, o8, r17, i6, s11, n8, a7, p8, c11, d10, h7, l11 = 0, v9 = 0, f7 = 0) => {
  let g6, m12 = l11, b6 = o8, x6 = e5, u9 = c11, w7 = d10, k5 = false, y7 = false, P4 = false, D2 = false;
  const T3 = h7 ? h7.top + h7.height : s11 / 2 - a7 / 2, A4 = h7 ? h7.height : 0;
  let $2 = false;
  if (b6 < r17 + p8.left ? (b6 = r17, k5 = true, u9 = "left") : n8 + r17 + b6 + p8.right > i6 && (y7 = true, b6 = i6 - n8 - r17, u9 = "right"), T3 + A4 + a7 > s11 - p8.bottom && ("top" === t9 || "bottom" === t9)) {
    const t10 = T3 - a7 - A4 - (f7 - 1);
    t10 >= p8.top + r17 ? (x6 = t10, m12 = x6 + a7, w7 = "bottom", $2 = true) : (g6 = r17, D2 = true, x6 >= s11 - p8.bottom - r17 && (x6 = p8.top + r17, P4 = true));
  }
  return { top: x6, left: b6, bottom: g6, originX: u9, originY: w7, checkSafeAreaLeft: k5, checkSafeAreaRight: y7, checkSafeAreaTop: P4, checkSafeAreaBottom: D2, arrowTop: m12, arrowLeft: v9, addPopoverBottomClass: $2, hideArrow: false };
};
var G3 = (t9, e5) => {
  const { event: o8, size: r17, trigger: i6, reference: s11, side: n8, align: a7 } = e5, p8 = t9.ownerDocument, c11 = r2(t9), d10 = m(t9), h7 = d10.querySelector(".popover-content"), l11 = d10.querySelector(".popover-arrow"), v9 = S2(h7), f7 = p8.defaultView.innerWidth / v9, g6 = p8.defaultView.innerHeight / v9, m12 = i6 || o8?.detail?.ionShadowTarget || o8?.target, { contentWidth: b6, contentHeight: x6 } = E3(r17, h7, m12, v9), { arrowWidth: u9, arrowHeight: k5 } = ((t10, e6 = 1) => {
    if (!t10) return { arrowWidth: 0, arrowHeight: 0 };
    const { width: o9, height: r18 } = t10.getBoundingClientRect();
    return { arrowWidth: o9 / e6, arrowHeight: r18 / e6 };
  })(l11, v9), y7 = X3(c11, b6, x6, u9, k5, s11, n8, a7, { top: g6 / 2 - x6 / 2, left: f7 / 2 - b6 / 2, originX: c11 ? "right" : "left", originY: "top" }, i6, o8, v9), P4 = "cover" === r17 ? 0 : 5, D2 = B2(p8), T3 = "cover" === r17 ? { top: 0, bottom: 0, left: 0, right: 0 } : { top: Math.max(D2.top, 25), bottom: Math.max(D2.bottom, 25), left: Math.max(D2.left, 25), right: Math.max(D2.right, 25) }, { originX: A4, originY: $2, top: I5, left: L4, bottom: W3, checkSafeAreaLeft: N2, checkSafeAreaRight: j4, checkSafeAreaTop: z4, checkSafeAreaBottom: Y4, arrowTop: M5, arrowLeft: H4, addPopoverBottomClass: F3 } = q2(n8, y7.top, y7.left, P4, f7, g6, b6, x6, T3, y7.originX, y7.originY, y7.referenceCoordinates, y7.arrowTop, y7.arrowLeft, k5), R4 = r(), V3 = r(), K3 = r();
  return V3.addElement(d10.querySelector("ion-backdrop")).fromTo("opacity", 0.01, "var(--backdrop-opacity)").beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), K3.addElement(d10.querySelector(".popover-arrow")).addElement(d10.querySelector(".popover-content")).fromTo("opacity", 0.01, 1), R4.easing("ease").duration(100).beforeAddWrite((() => {
    if ("cover" === r17 && t9.style.setProperty("--width", `${b6}px`), F3 && t9.classList.add("popover-bottom"), void 0 !== W3) {
      let t10 = `${W3}px`;
      Y4 && (t10 = `${W3}px + var(--ion-safe-area-bottom, 0px)`), h7.style.setProperty("bottom", `calc(${t10})`);
    }
    let e6 = `${L4}px`;
    N2 && (e6 = `${L4}px + var(--ion-safe-area-left, 0px)`), j4 && (e6 = `${L4}px - var(--ion-safe-area-right, 0px)`);
    let s12 = `${I5}px`;
    if (z4 && (s12 = `${I5}px + var(--ion-safe-area-top, 0px)`), h7.style.setProperty("top", `calc(${s12} + var(--offset-y, 0))`), h7.style.setProperty("left", `calc(${e6} + var(--offset-x, 0))`), h7.style.setProperty("transform-origin", `${$2} ${A4}`), null !== l11) {
      const t10 = /* @__PURE__ */ ((t11, e7 = false, o9, r18) => !(!o9 && !r18 || "top" !== t11 && "bottom" !== t11 && e7))(n8, y7.top !== I5 || y7.left !== L4, o8, i6);
      t10 ? (l11.style.setProperty("top", `calc(${M5}px + var(--offset-y, 0))`), l11.style.setProperty("left", `calc(${H4}px + var(--offset-x, 0))`)) : l11.style.setProperty("display", "none");
    }
  })).addAnimation([V3, K3]);
};
var J4 = (t9) => {
  const e5 = m(t9), o8 = e5.querySelector(".popover-content"), r17 = e5.querySelector(".popover-arrow"), i6 = r(), s11 = r(), n8 = r();
  return s11.addElement(e5.querySelector("ion-backdrop")).fromTo("opacity", "var(--backdrop-opacity)", 0), n8.addElement(e5.querySelector(".popover-arrow")).addElement(e5.querySelector(".popover-content")).fromTo("opacity", 0.99, 0), i6.easing("ease").afterAddWrite((() => {
    t9.style.removeProperty("--width"), t9.classList.remove("popover-bottom"), o8.style.removeProperty("top"), o8.style.removeProperty("left"), o8.style.removeProperty("bottom"), o8.style.removeProperty("transform-origin"), r17 && (r17.style.removeProperty("top"), r17.style.removeProperty("left"), r17.style.removeProperty("display"));
  })).duration(300).addAnimation([s11, n8]);
};
var Z2 = (t9, e5) => {
  const { event: o8, size: r17, trigger: i6, reference: s11, side: n8, align: a7 } = e5, p8 = t9.ownerDocument, c11 = r2(t9), d10 = m(t9), h7 = d10.querySelector(".popover-content"), l11 = S2(h7), v9 = p8.defaultView.innerWidth / l11, f7 = p8.defaultView.innerHeight / l11, g6 = i6 || o8?.detail?.ionShadowTarget || o8?.target, { contentWidth: m12, contentHeight: b6 } = E3(r17, h7, g6, l11), x6 = X3(c11, m12, b6, 0, 0, s11, n8, a7, { top: f7 / 2 - b6 / 2, left: v9 / 2 - m12 / 2, originX: c11 ? "right" : "left", originY: "top" }, i6, o8, l11), u9 = "cover" === r17 ? 0 : 12, k5 = "cover" === r17 ? { top: 0, bottom: 0, left: 0, right: 0 } : B2(p8), { originX: y7, originY: P4, top: D2, left: T3, bottom: A4, checkSafeAreaLeft: $2, checkSafeAreaRight: I5, checkSafeAreaTop: L4, checkSafeAreaBottom: W3, addPopoverBottomClass: N2 } = q2(n8, x6.top, x6.left, u9, v9, f7, m12, b6, k5, x6.originX, x6.originY, x6.referenceCoordinates);
  let j4 = `${T3}px`;
  $2 && (j4 = `${T3}px + var(--ion-safe-area-left, 0px)`), I5 && (j4 = `${T3}px - var(--ion-safe-area-right, 0px)`);
  let z4 = `${D2}px`;
  L4 && (z4 = `${D2}px + var(--ion-safe-area-top, 0px)`);
  const Y4 = r(), M5 = r(), H4 = r(), F3 = r(), R4 = r();
  return M5.addElement(d10.querySelector("ion-backdrop")).fromTo("opacity", 0.01, "var(--backdrop-opacity)").beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), H4.addElement(d10.querySelector(".popover-wrapper")).duration(150).fromTo("opacity", 0.01, 1), F3.addElement(h7).beforeStyles({ top: `calc(${z4} + var(--offset-y, 0px))`, left: `calc(${j4} + var(--offset-x, 0px))`, "transform-origin": `${P4} ${y7}` }).beforeAddWrite((() => {
    if (void 0 !== A4) {
      let t10 = `${A4}px`;
      W3 && (t10 = `${A4}px + var(--ion-safe-area-bottom, 0px)`), h7.style.setProperty("bottom", `calc(${t10})`);
    }
  })).fromTo("transform", "scale(0.8)", "scale(1)"), R4.addElement(d10.querySelector(".popover-viewport")).fromTo("opacity", 0.01, 1), Y4.easing("cubic-bezier(0.36,0.66,0.04,1)").duration(300).beforeAddWrite((() => {
    "cover" === r17 && t9.style.setProperty("--width", `${m12}px`), N2 && t9.classList.add("popover-bottom");
  })).addAnimation([M5, H4, F3, R4]);
};
var _2 = (t9) => {
  const e5 = m(t9), o8 = e5.querySelector(".popover-content"), r17 = r(), i6 = r(), s11 = r();
  return i6.addElement(e5.querySelector("ion-backdrop")).fromTo("opacity", "var(--backdrop-opacity)", 0), s11.addElement(e5.querySelector(".popover-wrapper")).fromTo("opacity", 0.99, 0), r17.easing("ease").afterAddWrite((() => {
    t9.style.removeProperty("--width"), t9.classList.remove("popover-bottom"), o8.style.removeProperty("top"), o8.style.removeProperty("left"), o8.style.removeProperty("bottom"), o8.style.removeProperty("transform-origin");
  })).duration(150).addAnimation([i6, s11]);
};
var Q3 = Kn(class extends A {
  constructor(t9) {
    super(), false !== t9 && this.__registerHost(), this.__attachShadow(), this.didPresent = nn(this, "ionPopoverDidPresent", 7), this.willPresent = nn(this, "ionPopoverWillPresent", 7), this.willDismiss = nn(this, "ionPopoverWillDismiss", 7), this.didDismiss = nn(this, "ionPopoverDidDismiss", 7), this.didPresentShorthand = nn(this, "didPresent", 7), this.willPresentShorthand = nn(this, "willPresent", 7), this.willDismissShorthand = nn(this, "willDismiss", 7), this.didDismissShorthand = nn(this, "didDismiss", 7), this.ionMount = nn(this, "ionMount", 7), this.parentPopover = null, this.coreDelegate = r7(), this.lockController = t5(), this.inline = false, this.focusDescendantOnPresent = false, this.dirSetOnPresent = false, this.presented = false, this.hasController = false, this.keyboardClose = true, this.backdropDismiss = true, this.showBackdrop = true, this.translucent = false, this.animated = true, this.triggerAction = "click", this.size = "auto", this.dismissOnSelect = false, this.reference = "trigger", this.side = "bottom", this.arrow = true, this.isOpen = false, this.keyboardEvents = false, this.focusTrap = true, this.keepContentsMounted = false, this.onBackdropTap = () => {
      this.dismiss(void 0, an);
    }, this.onLifecycle = (t10) => {
      const e5 = this.usersElement, o8 = tt2[t10.type];
      if (e5 && o8) {
        const r17 = new CustomEvent(o8, { bubbles: false, cancelable: false, detail: t10.detail });
        e5.dispatchEvent(r17);
      }
    }, this.configureTriggerInteraction = () => {
      const { trigger: t10, triggerAction: e5, el: o8, destroyTriggerInteraction: i6 } = this;
      if (i6 && i6(), void 0 === t10) return;
      const s11 = this.triggerEl = void 0 !== t10 ? document.getElementById(t10) : null;
      s11 ? this.destroyTriggerInteraction = ((t11, e6, o9) => {
        let r17 = [];
        switch (e6) {
          case "hover":
            let t12;
            r17 = [{ eventName: "mouseenter", callback: async (e7) => {
              e7.stopPropagation(), t12 && clearTimeout(t12), t12 = setTimeout((() => {
                f((() => {
                  o9.presentFromTrigger(e7), t12 = void 0;
                }));
              }), 100);
            } }, { eventName: "mouseleave", callback: (e7) => {
              t12 && clearTimeout(t12);
              const r18 = e7.relatedTarget;
              r18 && r18.closest("ion-popover") !== o9 && o9.dismiss(void 0, void 0, false);
            } }, { eventName: "click", callback: (t13) => t13.stopPropagation() }, { eventName: "ionPopoverActivateTrigger", callback: (t13) => o9.presentFromTrigger(t13, true) }];
            break;
          case "context-menu":
            r17 = [{ eventName: "contextmenu", callback: (t13) => {
              t13.preventDefault(), o9.presentFromTrigger(t13);
            } }, { eventName: "click", callback: (t13) => t13.stopPropagation() }, { eventName: "ionPopoverActivateTrigger", callback: (t13) => o9.presentFromTrigger(t13, true) }];
            break;
          default:
            r17 = [{ eventName: "click", callback: (t13) => o9.presentFromTrigger(t13) }, { eventName: "ionPopoverActivateTrigger", callback: (t13) => o9.presentFromTrigger(t13, true) }];
        }
        return r17.forEach((({ eventName: e7, callback: o10 }) => t11.addEventListener(e7, o10))), t11.setAttribute("data-ion-popover-trigger", "true"), () => {
          r17.forEach((({ eventName: e7, callback: o10 }) => t11.removeEventListener(e7, o10))), t11.removeAttribute("data-ion-popover-trigger");
        };
      })(s11, e5, o8) : d(`[ion-popover] - A trigger element with the ID "${t10}" was not found in the DOM. The trigger element must be in the DOM when the "trigger" property is set on ion-popover.`, this.el);
    }, this.configureKeyboardInteraction = () => {
      const { destroyKeyboardInteraction: t10, el: e5 } = this;
      t10 && t10(), this.destroyKeyboardInteraction = ((t11) => {
        const e6 = async (e7) => {
          const o8 = document.activeElement;
          let r17 = [];
          const i6 = e7.target?.tagName;
          if ("ION-POPOVER" === i6 || "ION-ITEM" === i6) {
            try {
              r17 = Array.from(t11.querySelectorAll("ion-item:not(ion-popover ion-popover *):not([disabled])"));
            } catch {
            }
            switch (e7.key) {
              case "ArrowLeft":
                await t11.getParentPopover() && t11.dismiss(void 0, void 0, false);
                break;
              case "ArrowDown":
                e7.preventDefault();
                const i7 = ((t12, e8) => t12[Y3(t12, e8) + 1])(r17, o8);
                void 0 !== i7 && M4(i7);
                break;
              case "ArrowUp":
                e7.preventDefault();
                const s11 = ((t12, e8) => t12[Y3(t12, e8) - 1])(r17, o8);
                void 0 !== s11 && M4(s11);
                break;
              case "Home":
                e7.preventDefault();
                const n8 = r17[0];
                void 0 !== n8 && M4(n8);
                break;
              case "End":
                e7.preventDefault();
                const a7 = r17[r17.length - 1];
                void 0 !== a7 && M4(a7);
                break;
              case "ArrowRight":
              case " ":
              case "Enter":
                if (o8 && o8.hasAttribute("data-ion-popover-trigger")) {
                  const t12 = new CustomEvent("ionPopoverActivateTrigger");
                  o8.dispatchEvent(t12);
                }
            }
          }
        };
        return t11.addEventListener("keydown", e6), () => t11.removeEventListener("keydown", e6);
      })(e5);
    }, this.configureDismissInteraction = () => {
      const { destroyDismissInteraction: t10, parentPopover: e5, triggerAction: o8, triggerEl: r17, el: i6 } = this;
      e5 && r17 && (t10 && t10(), this.destroyDismissInteraction = ((t11, e6, o9, r18) => {
        let i7 = [];
        const s11 = m(r18).querySelector(".popover-content");
        return i7 = "hover" === e6 ? [{ eventName: "mouseenter", callback: (e7) => {
          document.elementFromPoint(e7.clientX, e7.clientY) !== t11 && o9.dismiss(void 0, void 0, false);
        } }] : [{ eventName: "click", callback: (e7) => {
          e7.target.closest("[data-ion-popover-trigger]") !== t11 ? o9.dismiss(void 0, void 0, false) : e7.stopPropagation();
        } }], i7.forEach((({ eventName: t12, callback: e7 }) => s11.addEventListener(t12, e7))), () => {
          i7.forEach((({ eventName: t12, callback: e7 }) => s11.removeEventListener(t12, e7)));
        };
      })(r17, o8, i6, e5));
    };
  }
  onTriggerChange() {
    this.configureTriggerInteraction();
  }
  onIsOpenChange(t9, e5) {
    true === t9 && false === e5 ? this.present() : false === t9 && true === e5 && this.dismiss();
  }
  connectedCallback() {
    const { configureTriggerInteraction: t9, el: e5 } = this;
    I(e5), t9(), this.presented && (q(e5), this.recalculateContentOnHeaderReady());
  }
  disconnectedCallback() {
    const { destroyTriggerInteraction: t9 } = this;
    t9 && t9(), this.headerResizeObserver && (this.headerResizeObserver.disconnect(), this.headerResizeObserver = void 0), this.presented && V();
  }
  componentWillLoad() {
    const { el: t9 } = this, e5 = this.htmlAttributes?.id ?? M3(t9);
    this.parentPopover = t9.closest(`ion-popover:not(#${e5})`), void 0 === this.alignment && (this.alignment = "ios" === P(this) ? "center" : "start");
  }
  componentDidLoad() {
    const { parentPopover: t9, isOpen: e5 } = this;
    true === e5 && f((() => this.present())), t9 && d3(t9, "ionPopoverWillDismiss", (() => {
      this.dismiss(void 0, void 0, false);
    })), this.configureTriggerInteraction();
  }
  async presentFromTrigger(t9, e5 = false) {
    this.focusDescendantOnPresent = e5, await this.present(t9), this.focusDescendantOnPresent = false;
  }
  getDelegate(t9 = false) {
    if (this.workingDelegate && !t9) return { delegate: this.workingDelegate, inline: this.inline };
    const e5 = this.inline = null !== this.el.parentNode && !this.hasController;
    return { inline: e5, delegate: this.workingDelegate = e5 ? this.delegate || this.coreDelegate : this.delegate };
  }
  async present(t9) {
    const e5 = await this.lockController.lock();
    if (this.presented) return void e5();
    const { el: o8 } = this, { inline: r17, delegate: i6 } = this.getDelegate(true);
    o8.hasAttribute("dir") || (o8.setAttribute("dir", r2(o8) ? "rtl" : "ltr"), this.dirSetOnPresent = true), this.ionMount.emit(), this.usersElement = await t4(i6, o8, this.component, ["popover-viewport"], this.componentProps, r17), this.recalculateContentOnHeaderReady(), this.keyboardEvents || this.configureKeyboardInteraction(), this.configureDismissInteraction(), o3(o8) ? await L(this.usersElement) : this.keepContentsMounted || await E(), await J2(this, "popoverEnter", G3, Z2, { event: t9 || this.event, size: this.size, trigger: this.triggerEl, reference: this.reference, side: this.side, align: this.alignment }), this.focusDescendantOnPresent && b3(o8), e5();
  }
  recalculateContentOnHeaderReady() {
    const t9 = this.el.shadowRoot?.querySelector(".popover-content");
    if (!t9) return;
    const e5 = this.usersElement || t9, o8 = e5.querySelector("ion-header"), r17 = e5.querySelectorAll("ion-content");
    o8 && 0 !== r17.length && (this.headerResizeObserver && (this.headerResizeObserver.disconnect(), this.headerResizeObserver = void 0), this.headerResizeObserver = new ResizeObserver((async () => {
      if (o8.offsetHeight > 0) {
        this.headerResizeObserver?.disconnect(), this.headerResizeObserver = void 0;
        for (const t10 of r17) await t10.recalculateDimensions();
      }
    })), this.headerResizeObserver.observe(o8));
  }
  async dismiss(t9, e5, o8 = true) {
    const r17 = await this.lockController.lock(), { destroyKeyboardInteraction: i6, destroyDismissInteraction: s11 } = this;
    o8 && this.parentPopover && this.parentPopover.dismiss(t9, e5, o8);
    const n8 = await W(this, t9, e5, "popoverLeave", J4, _2, this.event);
    if (n8) {
      i6 && (i6(), this.destroyKeyboardInteraction = void 0), s11 && (s11(), this.destroyDismissInteraction = void 0);
      const { delegate: t10 } = this.getDelegate();
      await o7(t10, this.usersElement), this.dirSetOnPresent && (this.el.removeAttribute("dir"), this.dirSetOnPresent = false);
    }
    return r17(), n8;
  }
  async getParentPopover() {
    return this.parentPopover;
  }
  onDidDismiss() {
    return Q(this.el, "ionPopoverDidDismiss");
  }
  onWillDismiss() {
    return Q(this.el, "ionPopoverWillDismiss");
  }
  render() {
    const t9 = P(this), { onLifecycle: e5, parentPopover: o8, dismissOnSelect: r17, side: n8, arrow: a7, htmlAttributes: p8, focusTrap: c11 } = this, d10 = d5("desktop"), h7 = a7 && !o8;
    return Rt(_t, __spreadProps(__spreadValues({ key: "799f0b8c23298152f4d1acce57af3b0b841088cc", "aria-modal": "true", "no-router": true, tabindex: "-1" }, p8), { style: { zIndex: `${2e4 + this.overlayIndex}` }, class: __spreadProps(__spreadValues({}, r6(this.cssClass)), { [t9]: true, "popover-translucent": this.translucent, "overlay-hidden": true, "popover-desktop": d10, [`popover-side-${n8}`]: true, [ln]: false === c11, "popover-nested": !!o8 }), onIonPopoverDidPresent: e5, onIonPopoverWillPresent: e5, onIonPopoverWillDismiss: e5, onIonPopoverDidDismiss: e5, onIonBackdropTap: this.onBackdropTap }), !o8 && Rt("ion-backdrop", { key: "bb018f8e093cab6b565455619f6c17f384184f7f", tappable: this.backdropDismiss, visible: this.showBackdrop, part: "backdrop" }), Rt(s7, { key: "1f71ca9bc25e76863ab5f504ce37464eaf6c48d8", overlay: this.el, edge: "start" }), Rt("div", { key: "650eddc581be1dadab01a9690d7d4c0bf36bcf91", class: "popover-wrapper ion-overlay-wrapper", onClick: r17 ? () => this.dismiss() : void 0 }, h7 && Rt("div", { key: "95f2639dae6ac16a3ba01e1ce8eb18869024694c", class: "popover-arrow", part: "arrow" }), Rt("div", { key: "1f4ce7f6b56b4b8d51c8f1c9e502c78c3430b0a2", class: "popover-content", part: "content" }, Rt("slot", { key: "a936b487579eed45153dab5db3dd92d4a48f6101" }))), Rt(s7, { key: "b583cf2f37c370ab9753df7639c5cc0fc2b16f44", overlay: this.el, edge: "end" }));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { trigger: [{ onTriggerChange: 0 }], triggerAction: [{ onTriggerChange: 0 }], isOpen: [{ onIsOpenChange: 0 }] };
  }
  static get style() {
    return { ios: ':host{--background:var(--ion-background-color, #fff);--min-width:0;--min-height:0;--max-width:auto;--height:auto;--offset-x:0px;--offset-y:0px;left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:fixed;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;outline:none;color:var(--ion-text-color, #000);z-index:1001}:host(.popover-nested){pointer-events:none}:host(.popover-nested) .popover-wrapper{pointer-events:auto}:host(.overlay-hidden){display:none}.popover-wrapper{z-index:10}:host(.ion-disable-focus-trap) .ion-overlay-focus-boundary{display:none}.popover-content{display:-ms-flexbox;display:flex;position:absolute;-ms-flex-direction:column;flex-direction:column;width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);background:var(--background);-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);overflow:auto;z-index:10}::slotted(.popover-viewport){--ion-safe-area-top:0px;--ion-safe-area-right:0px;--ion-safe-area-bottom:0px;--ion-safe-area-left:0px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column}:host(.popover-nested.popover-side-left){--offset-x:5px}:host(.popover-nested.popover-side-right){--offset-x:-5px}:host(.popover-nested.popover-side-start){--offset-x:5px}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.popover-nested.popover-side-start),:host-context([dir=rtl]).popover-nested.popover-side-start{--offset-x:-5px}}@supports selector(:dir(rtl)){:host(.popover-nested.popover-side-start:dir(rtl)){--offset-x:-5px}}:host(.popover-nested.popover-side-end){--offset-x:-5px}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.popover-nested.popover-side-end),:host-context([dir=rtl]).popover-nested.popover-side-end{--offset-x:5px}}@supports selector(:dir(rtl)){:host(.popover-nested.popover-side-end:dir(rtl)){--offset-x:5px}}:host(.select-popover-rich-content){--width:clamp(250px, calc(100vw - 40px), 400px)}:host{--width:200px;--max-height:90%;--box-shadow:none;--backdrop-opacity:var(--ion-backdrop-opacity, 0.08)}:host(.popover-desktop){--box-shadow:0px 4px 16px 0px rgba(0, 0, 0, 0.12)}.popover-content{border-radius:10px}:host(.popover-desktop) .popover-content{border:0.5px solid var(--ion-color-step-100, var(--ion-background-color-step-100, #e6e6e6))}.popover-arrow{display:block;position:absolute;width:20px;height:10px;overflow:hidden;z-index:11}.popover-arrow::after{top:3px;border-radius:3px;position:absolute;width:14px;height:14px;-webkit-transform:rotate(45deg);transform:rotate(45deg);background:var(--background);content:"";z-index:10}.popover-arrow::after{inset-inline-start:3px}:host(.popover-bottom) .popover-arrow{top:auto;bottom:-10px}:host(.popover-bottom) .popover-arrow::after{top:-6px}:host(.popover-side-left) .popover-arrow{-webkit-transform:rotate(90deg);transform:rotate(90deg)}:host(.popover-side-right) .popover-arrow{-webkit-transform:rotate(-90deg);transform:rotate(-90deg)}:host(.popover-side-top) .popover-arrow{-webkit-transform:rotate(180deg);transform:rotate(180deg)}:host(.popover-side-start) .popover-arrow{-webkit-transform:rotate(90deg);transform:rotate(90deg)}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.popover-side-start) .popover-arrow,:host-context([dir=rtl]).popover-side-start .popover-arrow{-webkit-transform:rotate(-90deg);transform:rotate(-90deg)}}@supports selector(:dir(rtl)){:host(.popover-side-start:dir(rtl)) .popover-arrow{-webkit-transform:rotate(-90deg);transform:rotate(-90deg)}}:host(.popover-side-end) .popover-arrow{-webkit-transform:rotate(-90deg);transform:rotate(-90deg)}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.popover-side-end) .popover-arrow,:host-context([dir=rtl]).popover-side-end .popover-arrow{-webkit-transform:rotate(90deg);transform:rotate(90deg)}}@supports selector(:dir(rtl)){:host(.popover-side-end:dir(rtl)) .popover-arrow{-webkit-transform:rotate(90deg);transform:rotate(90deg)}}.popover-arrow,.popover-content{opacity:0}@supports ((-webkit-backdrop-filter: blur(0)) or (backdrop-filter: blur(0))){:host(.popover-translucent) .popover-content,:host(.popover-translucent) .popover-arrow::after{background:rgba(var(--ion-background-color-rgb, 255, 255, 255), 0.8);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px)}}', md: ":host{--background:var(--ion-background-color, #fff);--min-width:0;--min-height:0;--max-width:auto;--height:auto;--offset-x:0px;--offset-y:0px;left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:fixed;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;outline:none;color:var(--ion-text-color, #000);z-index:1001}:host(.popover-nested){pointer-events:none}:host(.popover-nested) .popover-wrapper{pointer-events:auto}:host(.overlay-hidden){display:none}.popover-wrapper{z-index:10}:host(.ion-disable-focus-trap) .ion-overlay-focus-boundary{display:none}.popover-content{display:-ms-flexbox;display:flex;position:absolute;-ms-flex-direction:column;flex-direction:column;width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);background:var(--background);-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);overflow:auto;z-index:10}::slotted(.popover-viewport){--ion-safe-area-top:0px;--ion-safe-area-right:0px;--ion-safe-area-bottom:0px;--ion-safe-area-left:0px;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column}:host(.popover-nested.popover-side-left){--offset-x:5px}:host(.popover-nested.popover-side-right){--offset-x:-5px}:host(.popover-nested.popover-side-start){--offset-x:5px}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.popover-nested.popover-side-start),:host-context([dir=rtl]).popover-nested.popover-side-start{--offset-x:-5px}}@supports selector(:dir(rtl)){:host(.popover-nested.popover-side-start:dir(rtl)){--offset-x:-5px}}:host(.popover-nested.popover-side-end){--offset-x:-5px}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.popover-nested.popover-side-end),:host-context([dir=rtl]).popover-nested.popover-side-end{--offset-x:5px}}@supports selector(:dir(rtl)){:host(.popover-nested.popover-side-end:dir(rtl)){--offset-x:5px}}:host(.select-popover-rich-content){--width:clamp(250px, calc(100vw - 40px), 400px)}:host{--width:250px;--max-height:90%;--box-shadow:0 5px 5px -3px rgba(0, 0, 0, 0.2), 0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12);--backdrop-opacity:var(--ion-backdrop-opacity, 0.32)}.popover-content{border-radius:4px;-webkit-transform-origin:left top;transform-origin:left top}@supports not selector(:dir(rtl)){:host-context([dir=rtl]) .popover-content{-webkit-transform-origin:right top;transform-origin:right top}}[dir=rtl] .popover-content{-webkit-transform-origin:right top;transform-origin:right top}@supports selector(:dir(rtl)){.popover-content:dir(rtl){-webkit-transform-origin:right top;transform-origin:right top}}.popover-viewport{-webkit-transition-delay:100ms;transition-delay:100ms}.popover-wrapper{opacity:0}" };
  }
}, [289, "ion-popover", { hasController: [4, "has-controller"], delegate: [16], overlayIndex: [2, "overlay-index"], enterAnimation: [16], leaveAnimation: [16], component: [1], componentProps: [16], keyboardClose: [4, "keyboard-close"], cssClass: [1, "css-class"], backdropDismiss: [4, "backdrop-dismiss"], event: [8], showBackdrop: [4, "show-backdrop"], translucent: [4], animated: [4], htmlAttributes: [16], triggerAction: [1, "trigger-action"], trigger: [1], size: [1], dismissOnSelect: [4, "dismiss-on-select"], reference: [1], side: [1], alignment: [1025], arrow: [4], isOpen: [4, "is-open"], keyboardEvents: [4, "keyboard-events"], focusTrap: [4, "focus-trap"], keepContentsMounted: [4, "keep-contents-mounted"], presented: [32], presentFromTrigger: [64], present: [64], dismiss: [64], getParentPopover: [64], onDidDismiss: [64], onWillDismiss: [64] }, void 0, { trigger: [{ onTriggerChange: 0 }], triggerAction: [{ onTriggerChange: 0 }], isOpen: [{ onIsOpenChange: 0 }] }]);
var tt2 = { ionPopoverDidPresent: "ionViewDidEnter", ionPopoverWillPresent: "ionViewWillEnter", ionPopoverWillDismiss: "ionViewWillLeave", ionPopoverDidDismiss: "ionViewDidLeave" };
function et2() {
  "undefined" != typeof customElements && ["ion-popover", "ion-backdrop"].forEach(((t9) => {
    switch (t9) {
      case "ion-popover":
        customElements.get(re(t9)) || customElements.define(re(t9), Q3);
        break;
      case "ion-backdrop":
        customElements.get(re(t9)) || e2();
    }
  }));
}

// node_modules/@ionic/core/components/ion-popover.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var r9 = et2;

// node_modules/@ionic/angular/dist/standalone/providers/popover-controller.js
var PopoverController = class extends OverlayBaseController {
  angularDelegate = inject(AngularDelegate);
  injector = inject(Injector);
  environmentInjector = inject(EnvironmentInjector);
  constructor() {
    super(D);
    r9();
  }
  create(opts) {
    const _a = opts, { injector: customInjector } = _a, restOpts = __objRest(_a, ["injector"]);
    return super.create(__spreadProps(__spreadValues({}, restOpts), {
      delegate: this.angularDelegate.create(this.environmentInjector, this.injector, "popover", customInjector)
    }));
  }
};

// node_modules/@ionic/angular/dist/standalone/providers/ionic-angular.js
var provideIonicAngular = (config = {}) => {
  return makeEnvironmentProviders([
    {
      provide: ConfigToken,
      useValue: config
    },
    {
      provide: APP_INITIALIZER,
      useFactory: initializeIonicAngular,
      multi: true,
      deps: [ConfigToken, DOCUMENT]
    },
    provideComponentInputBinding(),
    AngularDelegate,
    ModalController,
    PopoverController
  ]);
};
var initializeIonicAngular = (config, doc) => {
  return () => {
    doc.documentElement.classList.add("ion-ce");
    v3(config);
  };
};

// node_modules/@ionic/core/components/p-B8n838RS.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var s8;
var c7 = (o8, t9, n8, i6, e5) => (n8 = "ios" === (n8 && h6(n8)) ? "ios" : "md", i6 && "ios" === n8 ? o8 = h6(i6) : e5 && "md" === n8 ? o8 = h6(e5) : (o8 || !t9 || a4(t9) || (o8 = t9), d6(o8) && (o8 = h6(o8))), d6(o8) && "" !== o8.trim() ? "" !== o8.replace(/[a-z]|-|\d/gi, "") ? null : o8 : null);
var l7 = (o8) => d6(o8) && (o8 = o8.trim(), a4(o8)) ? o8 : null;
var a4 = (o8) => o8.length > 0 && /(\/|\.)/.test(o8);
var d6 = (o8) => "string" == typeof o8;
var h6 = (o8) => o8.toLowerCase();
var f4 = (o8) => {
  for (let t9 = o8.children.length - 1; t9 >= 0; t9--) {
    const n8 = o8.children[t9];
    "foreignobject" === n8.nodeName.toLowerCase() ? n8.remove() : f4(n8);
  }
};
var u5 = /* @__PURE__ */ new Set(["script", "foreignobject", "iframe", "embed", "object"]);
var m5 = (o8) => o8.replace(/[\u0000-\u0020]/g, "").toLowerCase().includes("javascript:");
var p5 = (o8) => {
  if (1 === o8.nodeType) {
    if ("http://www.w3.org/2000/svg" !== o8.namespaceURI || u5.has(o8.nodeName.toLowerCase())) return false;
    for (let t9 = 0; t9 < o8.attributes.length; t9++) {
      const { name: n8, value: i6 } = o8.attributes[t9];
      if (d6(n8) && 0 === n8.toLowerCase().indexOf("on")) return false;
      if (d6(i6) && m5(i6)) return false;
    }
    for (let t9 = 0; t9 < o8.childNodes.length; t9++) if (!p5(o8.childNodes[t9])) return false;
  }
  return true;
};
var g3 = /* @__PURE__ */ new Map();
var b4 = /* @__PURE__ */ new Map();
var w3;
var v5 = (o8, t9) => `${false !== t9 ? "sanitized" : "unsanitized"}:${o8}`;
var y4 = (o8, t9) => ((o9, t10) => {
  const n8 = document.createElement("template");
  n8.innerHTML = o9;
  const i6 = n8.content;
  for (let o10 = i6.childNodes.length - 1; o10 >= 0; o10--) "svg" !== i6.childNodes[o10].nodeName.toLowerCase() && i6.removeChild(i6.childNodes[o10]);
  const e5 = i6.firstElementChild;
  if (e5 && "svg" === e5.nodeName.toLowerCase()) {
    const o10 = e5.getAttribute("class") || "";
    if (e5.setAttribute("class", (o10 + " s-ion-icon").trim()), f4(e5), 1 === i6.children.length && p5(e5)) return n8.innerHTML;
    null == t10 || t10();
  }
  return "";
})(t9, (() => {
  const t10 = o8.length > 100 ? `${o8.slice(0, 100)}...` : o8;
  console.warn(`[Ionicons Warning]: The SVG from "${t10}" was not rendered because it failed sanitization. Only set sanitize="false" for SVG content from a trusted source.`);
}));
function k2(o8) {
  return g3.set(o8, ""), "";
}
var x2 = Kn(class extends A {
  constructor(o8) {
    super(), false !== o8 && this.__registerHost(), this.__attachShadow(), this.iconName = null, this.inheritedAttributes = {}, this.didLoadIcon = false, this.isVisible = false, this.mode = I2(), this.lazy = false, this.sanitize = true;
  }
  componentWillLoad() {
    this.inheritedAttributes = ((o8, t9 = []) => {
      const n8 = {};
      return t9.forEach(((t10) => {
        o8.hasAttribute(t10) && (null !== o8.getAttribute(t10) && (n8[t10] = o8.getAttribute(t10)), o8.removeAttribute(t10));
      })), n8;
    })(this.el, ["aria-label"]);
  }
  connectedCallback() {
    this.waitUntilVisible(this.el, "50px", (() => {
      this.isVisible = true, this.loadIcon();
    }));
  }
  componentDidLoad() {
    this.didLoadIcon || this.loadIcon();
  }
  disconnectedCallback() {
    this.io && (this.io.disconnect(), this.io = void 0);
  }
  waitUntilVisible(o8, t9, n8) {
    if (!Boolean(this.lazy && "undefined" != typeof window && window.IntersectionObserver)) return n8();
    const i6 = this.io = new window.IntersectionObserver(((o9) => {
      o9[0].isIntersecting && (i6.disconnect(), this.io = void 0, n8());
    }), { rootMargin: t9 });
    i6.observe(o8);
  }
  loadIcon() {
    if (this.isVisible) {
      const t9 = ((t10) => {
        let n8 = l7(t10.src);
        if (n8) return n8;
        if (n8 = c7(t10.name, t10.icon, t10.mode, t10.ios, t10.md), n8) return ((t11, n9) => {
          const i6 = (() => {
            if ("undefined" == typeof window) return /* @__PURE__ */ new Map();
            if (!s8) {
              const o8 = window;
              o8.Ionicons = o8.Ionicons || {}, s8 = o8.Ionicons.map = o8.Ionicons.map || /* @__PURE__ */ new Map();
            }
            return s8;
          })().get(t11);
          if (i6) return i6;
          try {
            return G(`svg/${t11}.svg`);
          } catch (o8) {
            console.log("e", o8), console.warn(`[Ionicons Warning]: Could not load icon with name "${t11}". Ensure that the icon is registered using addIcons or that the icon SVG data is passed directly to the icon component.`, n9);
          }
        })(n8, t10);
        if (t10.icon) {
          if (n8 = l7(t10.icon), n8) return n8;
          if (n8 = l7(t10.icon[t10.mode]), n8) return n8;
        }
        return null;
      })(this);
      if (t9) {
        const o8 = v5(t9, this.sanitize);
        g3.has(o8) ? this.svgContent = g3.get(o8) : ((o9, t10) => {
          const n8 = v5(o9, t10);
          return b4.get(n8) || ("undefined" != typeof fetch && "undefined" != typeof document ? ((o10) => o10.startsWith("data:image/svg+xml"))(o9) && ((o10) => -1 !== o10.indexOf(";utf8,"))(o9) ? Promise.resolve((function(o10, t11) {
            w3 || (w3 = new DOMParser());
            const n9 = w3.parseFromString(o10, "text/html").querySelector("svg");
            if (n9) {
              const i6 = false !== t11 ? y4(o10, n9.outerHTML) : n9.outerHTML;
              return g3.set(v5(o10, t11), i6), i6;
            }
            throw new Error(`Could not parse svg from ${o10}`);
          })(o9, t10)) : (function(o10, t11) {
            const n9 = v5(o10, t11), i6 = fetch(o10).then(((i7) => i7.text().then(((i8) => {
              i8 && false !== t11 && (i8 = y4(o10, i8));
              const e5 = i8 || "";
              return g3.set(n9, e5), e5;
            })).catch((() => k2(n9))))).catch((() => k2(n9)));
            return b4.set(n9, i6), i6;
          })(o9, t10) : Promise.resolve(k2(n8)));
        })(t9, this.sanitize).then((() => this.svgContent = g3.get(o8))), this.didLoadIcon = true;
      }
    }
    this.iconName = c7(this.name, this.icon, this.mode, this.ios, this.md);
  }
  render() {
    const { flipRtl: o8, iconName: t9, inheritedAttributes: n8, el: r17 } = this, s11 = this.mode || "md", c11 = !!t9 && (t9.includes("arrow") || t9.includes("chevron")) && false !== o8, l11 = o8 || c11;
    return Rt(_t, Object.assign({ key: "d2d2ba17fc8933d6e411bb95a1dc89accb12b909", role: "img", class: Object.assign(Object.assign({ [s11]: true }, z3(this.color)), { [`icon-${this.size}`]: !!this.size, "flip-rtl": l11, "icon-rtl": l11 && (a7 = r17, a7 && "" !== a7.dir ? "rtl" === a7.dir.toLowerCase() : "rtl" === (null === document || void 0 === document ? void 0 : document.dir.toLowerCase())) }) }, n8), this.svgContent ? Rt("div", { class: "icon-inner", innerHTML: this.svgContent }) : Rt("div", { class: "icon-inner" }, Rt("slot", null)));
    var a7;
  }
  static get assetsDirs() {
    return ["svg"];
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { name: [{ loadIcon: 0 }], src: [{ loadIcon: 0 }], icon: [{ loadIcon: 0 }], ios: [{ loadIcon: 0 }], md: [{ loadIcon: 0 }] };
  }
  static get style() {
    return ":host{display:inline-block;width:1em;height:1em;font-size:1em;contain:layout style;fill:currentColor;-webkit-box-sizing:content-box !important;box-sizing:content-box !important}:host .ionicon{stroke:currentColor}.ionicon-fill-none{fill:none}.ionicon-stroke-width{stroke-width:var(--ionicon-stroke-width, 32px)}.icon-inner{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%}.ionicon,svg{display:block;height:100%;width:100%}::slotted(*){font-size:inherit !important}@supports (background: -webkit-named-image(i)){:host(.icon-rtl) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}}@supports not selector(:dir(rtl)) and selector(:host-context([dir='rtl'])){:host(.icon-rtl) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}}:host(.flip-rtl):host-context([dir='rtl']) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}@supports selector(:dir(rtl)){:host(.flip-rtl:dir(rtl)) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}:host(.flip-rtl:dir(ltr)) .icon-inner{-webkit-transform:scaleX(1);transform:scaleX(1)}}:host(.icon-small){font-size:1.125rem !important}:host(.icon-large){font-size:2rem !important}:host(.ion-color){color:var(--ion-color-base) !important}:host(.ion-color-primary){--ion-color-base:var(--ion-color-primary, #3880ff)}:host(.ion-color-secondary){--ion-color-base:var(--ion-color-secondary, #0cd1e8)}:host(.ion-color-tertiary){--ion-color-base:var(--ion-color-tertiary, #f4a942)}:host(.ion-color-success){--ion-color-base:var(--ion-color-success, #10dc60)}:host(.ion-color-warning){--ion-color-base:var(--ion-color-warning, #ffce00)}:host(.ion-color-danger){--ion-color-base:var(--ion-color-danger, #f14141)}:host(.ion-color-light){--ion-color-base:var(--ion-color-light, #f4f5f8)}:host(.ion-color-medium){--ion-color-base:var(--ion-color-medium, #989aa2)}:host(.ion-color-dark){--ion-color-base:var(--ion-color-dark, #222428)}";
  }
}, [257, "ion-icon", { mode: [1025], color: [1], ios: [1], md: [1], flipRtl: [4, "flip-rtl"], name: [513], src: [1], icon: [8], size: [1], lazy: [4], sanitize: [4], svgContent: [32], isVisible: [32] }, void 0, { name: [{ loadIcon: 0 }], src: [{ loadIcon: 0 }], icon: [{ loadIcon: 0 }], ios: [{ loadIcon: 0 }], md: [{ loadIcon: 0 }] }]);
var I2 = () => "undefined" != typeof document && document.documentElement.getAttribute("mode") || "md";
var z3 = (o8) => o8 ? { "ion-color": true, [`ion-color-${o8}`]: true } : null;
function X4() {
  "undefined" != typeof customElements && ["ion-icon"].forEach(((o8) => {
    "ion-icon" === o8 && (customElements.get(re(o8)) || customElements.define(re(o8), x2));
  }));
}

// node_modules/@ionic/core/components/p-B5YExYUd.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var m6 = Kn(class extends A {
  constructor(t9) {
    super(), false !== t9 && this.__registerHost(), this.__attachShadow(), this.type = "bounded";
  }
  async addRipple(t9, n8) {
    return new Promise(((e5) => {
      J((() => {
        const i6 = this.el.getBoundingClientRect(), o8 = i6.width, r17 = i6.height, s11 = Math.sqrt(o8 * o8 + r17 * r17), m12 = Math.max(r17, o8), u9 = this.unbounded ? m12 : s11 + f5, p8 = Math.floor(m12 * l8), d10 = u9 / p8;
        let b6 = t9 - i6.left, k5 = n8 - i6.top;
        this.unbounded && (b6 = 0.5 * o8, k5 = 0.5 * r17);
        const w7 = b6 - 0.5 * p8, y7 = k5 - 0.5 * p8, h7 = 0.5 * o8 - b6, g6 = 0.5 * r17 - k5;
        Y((() => {
          const t10 = document.createElement("div");
          t10.classList.add("ripple-effect");
          const n9 = t10.style;
          n9.top = y7 + "px", n9.left = w7 + "px", n9.width = n9.height = p8 + "px", n9.setProperty("--final-scale", `${d10}`), n9.setProperty("--translate-end", `${h7}px, ${g6}px`), (this.el.shadowRoot || this.el).appendChild(t10), setTimeout((() => {
            e5((() => {
              c8(t10);
            }));
          }), 325);
        }));
      }));
    }));
  }
  get unbounded() {
    return "unbounded" === this.type;
  }
  render() {
    const t9 = P(this);
    return Rt(_t, { key: "2302f087ab1c6755355736e4ca77309c5fdcf185", role: "presentation", class: { [t9]: true, unbounded: this.unbounded } });
  }
  get el() {
    return this;
  }
  static get style() {
    return ":host{left:0;right:0;top:0;bottom:0;position:absolute;contain:strict;pointer-events:none}:host(.unbounded){contain:layout size style}.ripple-effect{border-radius:50%;position:absolute;background-color:currentColor;color:inherit;contain:strict;opacity:0;-webkit-animation:225ms rippleAnimation forwards, 75ms fadeInAnimation forwards;animation:225ms rippleAnimation forwards, 75ms fadeInAnimation forwards;will-change:transform, opacity;pointer-events:none}.fade-out{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1));-webkit-animation:150ms fadeOutAnimation forwards;animation:150ms fadeOutAnimation forwards}@-webkit-keyframes rippleAnimation{from{-webkit-animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);-webkit-transform:scale(1);transform:scale(1)}to{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1))}}@keyframes rippleAnimation{from{-webkit-animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);-webkit-transform:scale(1);transform:scale(1)}to{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1))}}@-webkit-keyframes fadeInAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0}to{opacity:0.16}}@keyframes fadeInAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0}to{opacity:0.16}}@-webkit-keyframes fadeOutAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0.16}to{opacity:0}}@keyframes fadeOutAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0.16}to{opacity:0}}";
  }
}, [1, "ion-ripple-effect", { type: [1], addRipple: [64] }]);
var c8 = (t9) => {
  t9.classList.add("fade-out"), setTimeout((() => {
    t9.remove();
  }), 200);
};
var f5 = 10;
var l8 = 0.5;
function u6() {
  "undefined" != typeof customElements && ["ion-ripple-effect"].forEach(((t9) => {
    "ion-ripple-effect" === t9 && (customElements.get(re(t9)) || customElements.define(re(t9), m6));
  }));
}

// node_modules/@ionic/core/components/ion-toast.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var O2 = (t9, o8) => Math.floor(t9 / 2 - o8 / 2);
var P3 = (t9, o8) => {
  const e5 = r(), i6 = r(), { position: a7, top: s11, bottom: n8 } = o8, r17 = m(t9).querySelector(".toast-wrapper");
  switch (i6.addElement(r17), a7) {
    case "top":
      i6.fromTo("transform", "translateY(-100%)", `translateY(${s11})`);
      break;
    case "middle":
      const o9 = O2(t9.clientHeight, r17.clientHeight);
      r17.style.top = o9 + "px", i6.fromTo("opacity", 0.01, 1);
      break;
    default:
      i6.fromTo("transform", "translateY(100%)", `translateY(${n8})`);
  }
  return e5.easing("cubic-bezier(.155,1.105,.295,1.12)").duration(400).addAnimation(i6);
};
var A3 = (t9, o8) => {
  const e5 = r(), i6 = r(), { position: a7, top: s11, bottom: n8 } = o8, r17 = m(t9).querySelector(".toast-wrapper");
  switch (i6.addElement(r17), a7) {
    case "top":
      i6.fromTo("transform", `translateY(${s11})`, "translateY(-100%)");
      break;
    case "middle":
      i6.fromTo("opacity", 0.99, 0);
      break;
    default:
      i6.fromTo("transform", `translateY(${n8})`, "translateY(100%)");
  }
  return e5.easing("cubic-bezier(.36,.66,.04,1)").duration(300).addAnimation(i6);
};
var G4 = (t9, o8) => {
  const e5 = r(), i6 = r(), { position: a7, top: s11, bottom: n8 } = o8, r17 = m(t9).querySelector(".toast-wrapper");
  switch (i6.addElement(r17), a7) {
    case "top":
      r17.style.setProperty("transform", `translateY(${s11})`), i6.fromTo("opacity", 0.01, 1);
      break;
    case "middle":
      const o9 = O2(t9.clientHeight, r17.clientHeight);
      r17.style.top = o9 + "px", i6.fromTo("opacity", 0.01, 1);
      break;
    default:
      r17.style.setProperty("transform", `translateY(${n8})`), i6.fromTo("opacity", 0.01, 1);
  }
  return e5.easing("cubic-bezier(.36,.66,.04,1)").duration(400).addAnimation(i6);
};
var I3 = (t9) => {
  const o8 = r(), e5 = r(), i6 = m(t9).querySelector(".toast-wrapper");
  return e5.addElement(i6).fromTo("opacity", 0.99, 0), o8.easing("cubic-bezier(.36,.66,.04,1)").duration(300).addAnimation(e5);
};
var W2 = Kn(class extends A {
  constructor(t9) {
    super(), false !== t9 && this.__registerHost(), this.__attachShadow(), this.didPresent = nn(this, "ionToastDidPresent", 7), this.willPresent = nn(this, "ionToastWillPresent", 7), this.willDismiss = nn(this, "ionToastWillDismiss", 7), this.didDismiss = nn(this, "ionToastDidDismiss", 7), this.didPresentShorthand = nn(this, "didPresent", 7), this.willPresentShorthand = nn(this, "willPresent", 7), this.willDismissShorthand = nn(this, "willDismiss", 7), this.didDismissShorthand = nn(this, "didDismiss", 7), this.delegateController = rn(this), this.lockController = t5(), this.triggerController = cn(), this.customHTMLEnabled = e.get("innerHTMLTemplatesEnabled", s6), this.presented = false, this.revealContentToScreenReader = false, this.hasController = false, this.duration = e.getNumber("toastDuration", 0), this.layout = "baseline", this.keyboardClose = false, this.position = "bottom", this.translucent = false, this.animated = true, this.isOpen = false, this.dispatchCancelHandler = (t10) => {
      if (U(t10.detail.role)) {
        const t11 = this.getButtons().find(((t12) => "cancel" === t12.role));
        this.callButtonHandler(t11);
      }
    }, this.createSwipeGesture = (t10) => {
      const o8 = this.gesture = ((t11, o9, e5) => {
        const i6 = m(t11).querySelector(".toast-wrapper"), a7 = t11.clientHeight, s11 = i6.getBoundingClientRect();
        let n8 = 0;
        const r17 = "middle" === t11.position ? 0.5 : 0, d10 = "top" === t11.position ? -1 : 1, l11 = O2(a7, s11.height), c11 = [{ offset: 0, transform: `translateY(-${l11 + s11.height}px)` }, { offset: 0.5, transform: "translateY(0px)" }, { offset: 1, transform: `translateY(${l11 + s11.height}px)` }], h7 = r("toast-swipe-to-dismiss-animation").addElement(i6).duration(100);
        switch (t11.position) {
          case "middle":
            n8 = a7 + s11.height, h7.keyframes(c11), h7.progressStart(true, 0.5);
            break;
          case "top":
            n8 = s11.bottom, h7.keyframes([{ offset: 0, transform: `translateY(${o9.top})` }, { offset: 1, transform: "translateY(-100%)" }]), h7.progressStart(true, 0);
            break;
          default:
            n8 = a7 - s11.top, h7.keyframes([{ offset: 0, transform: `translateY(${o9.bottom})` }, { offset: 1, transform: "translateY(100%)" }]), h7.progressStart(true, 0);
        }
        const b6 = (t12) => t12 * d10 / n8, u9 = n2({ el: i6, gestureName: "toast-swipe-to-dismiss", gesturePriority: dn, direction: "y", onMove: (t12) => {
          const o10 = r17 + b6(t12.deltaY);
          h7.progressStep(o10);
        }, onEnd: (o10) => {
          const a8 = o10.velocityY, s12 = (o10.deltaY + 1e3 * a8) / n8 * d10;
          u9.enable(false);
          let r18 = true, p8 = 1, m12 = 0, g6 = 0;
          if ("middle" === t11.position) {
            r18 = s12 >= 0.25 || s12 <= -0.25, p8 = 1, m12 = 0;
            const t12 = i6.getBoundingClientRect(), e6 = t12.top - l11, a9 = (l11 + t12.height) * (o10.deltaY <= 0 ? -1 : 1);
            h7.keyframes([{ offset: 0, transform: `translateY(${e6 + "px"})` }, { offset: 1, transform: `translateY(${r18 ? a9 + "px" : "0px"})` }]), g6 = a9 - e6;
          } else r18 = s12 >= 0.5, p8 = r18 ? 1 : 0, m12 = b6(o10.deltaY), g6 = (r18 ? 1 - m12 : m12) * n8;
          const f7 = Math.min(Math.abs(g6) / Math.abs(a8), 200);
          h7.onFinish((() => {
            r18 ? (e5(), h7.destroy()) : ("middle" === t11.position ? h7.keyframes(c11).progressStart(true, 0.5) : h7.progressStart(true, 0), u9.enable(true));
          }), { oneTimeCallback: true }).progressEnd(p8, m12, f7);
        } });
        return u9;
      })(this.el, t10, (() => {
        this.dismiss(void 0, sn);
      }));
      o8.enable(true);
    }, this.destroySwipeGesture = () => {
      const { gesture: t10 } = this;
      void 0 !== t10 && (t10.destroy(), this.gesture = void 0);
    }, this.prefersSwipeGesture = () => {
      const { swipeGesture: t10 } = this;
      return "vertical" === t10;
    };
  }
  swipeGestureChanged() {
    this.destroySwipeGesture(), this.presented && this.prefersSwipeGesture() && this.createSwipeGesture(this.lastPresentedPosition);
  }
  onIsOpenChange(t9, o8) {
    true === t9 && false === o8 ? this.present() : false === t9 && true === o8 && this.dismiss();
  }
  triggerChanged() {
    const { trigger: t9, el: o8, triggerController: e5 } = this;
    t9 && e5.addClickListener(o8, t9);
  }
  connectedCallback() {
    I(this.el), this.triggerChanged();
  }
  disconnectedCallback() {
    this.triggerController.removeClickListener();
  }
  componentWillLoad() {
    this.htmlAttributes?.id || M3(this.el);
  }
  componentDidLoad() {
    true === this.isOpen && f((() => this.present())), this.triggerChanged();
  }
  async present() {
    const o8 = await this.lockController.lock();
    await this.delegateController.attachViewToDom();
    const { el: e5, position: i6 } = this, a7 = (function(o9, e6, i7, a8) {
      let s11;
      if (s11 = "md" === i7 ? "top" === o9 ? 8 : -8 : "top" === o9 ? 10 : -10, e6 && d2) {
        !(function(o10, e7) {
          null === o10.offsetParent && d("[ion-toast] - The positionAnchor element for ion-toast was found in the DOM, but appears to be hidden. This may lead to unexpected positioning of the toast.", e7);
        })(e6, a8);
        const i8 = e6.getBoundingClientRect();
        return "top" === o9 ? s11 += i8.bottom : "bottom" === o9 && (s11 -= d2.innerHeight - i8.top), { top: s11 + "px", bottom: s11 + "px" };
      }
      return { top: `calc(${s11}px + var(--ion-safe-area-top, 0px))`, bottom: `calc(${s11}px - var(--ion-safe-area-bottom, 0px))` };
    })(i6, this.getAnchorElement(), P(this), e5);
    this.lastPresentedPosition = a7, await J2(this, "toastEnter", P3, G4, { position: i6, top: a7.top, bottom: a7.bottom }), this.revealContentToScreenReader = true, this.duration > 0 && (this.durationTimeout = setTimeout((() => this.dismiss(void 0, "timeout")), this.duration)), this.prefersSwipeGesture() && this.createSwipeGesture(a7), o8();
  }
  async dismiss(t9, o8) {
    const e5 = await this.lockController.lock(), { durationTimeout: i6, position: a7, lastPresentedPosition: s11 } = this;
    i6 && clearTimeout(i6);
    const n8 = await W(this, t9, o8, "toastLeave", A3, I3, { position: a7, top: s11?.top ?? "", bottom: s11?.bottom ?? "" });
    return n8 && (this.delegateController.removeViewFromDom(), this.revealContentToScreenReader = false), this.lastPresentedPosition = void 0, this.destroySwipeGesture(), e5(), n8;
  }
  onDidDismiss() {
    return Q(this.el, "ionToastDidDismiss");
  }
  onWillDismiss() {
    return Q(this.el, "ionToastWillDismiss");
  }
  getButtons() {
    return this.buttons ? this.buttons.map(((t9) => "string" == typeof t9 ? { text: t9 } : t9)) : [];
  }
  getAnchorElement() {
    const { position: o8, positionAnchor: i6, el: a7 } = this;
    if (void 0 !== i6) if ("middle" !== o8 || void 0 === i6) {
      if ("string" == typeof i6) {
        const o9 = document.getElementById(i6);
        return null === o9 ? void d(`[ion-toast] - An anchor element with an ID of "${i6}" was not found in the DOM.`, a7) : o9;
      }
      if (i6 instanceof A) return i6;
      d("[ion-toast] - Invalid positionAnchor value:", i6, a7);
    } else d('[ion-toast] - The positionAnchor property is ignored when using position="middle".', this.el);
  }
  async buttonClick(t9) {
    const o8 = t9.role;
    return U(o8) || await this.callButtonHandler(t9) ? this.dismiss(void 0, o8) : Promise.resolve();
  }
  async callButtonHandler(t9) {
    if (t9?.handler) try {
      if (false === await nn2(t9.handler)) return false;
    } catch (t10) {
      h("[ion-toast] - Exception in callButtonHandler:", t10);
    }
    return true;
  }
  renderButtons(t9, o8) {
    if (0 === t9.length) return;
    const e5 = P(this);
    return Rt("div", { class: { "toast-button-group": true, ["toast-button-group-" + o8]: true } }, t9.map(((t10) => Rt("button", __spreadProps(__spreadValues({}, t10.htmlAttributes), { type: "button", class: H3(t10), tabIndex: 0, onClick: () => this.buttonClick(t10), part: L3(t10) }), Rt("div", { class: "toast-button-inner" }, t10.icon && Rt("ion-icon", { "aria-hidden": "true", icon: t10.icon, slot: void 0 === t10.text ? "icon-only" : void 0, class: "toast-button-icon" }), t10.text), "md" === e5 && Rt("ion-ripple-effect", { type: void 0 !== t10.icon && void 0 === t10.text ? "unbounded" : "bounded" })))));
  }
  renderToastMessage(t9, o8 = null) {
    const { customHTMLEnabled: e5, message: i6 } = this;
    return e5 ? Rt("div", { key: t9, "aria-hidden": o8, class: "toast-message", part: "message", innerHTML: o5(i6) }) : Rt("div", { key: t9, "aria-hidden": o8, class: "toast-message", part: "message" }, i6);
  }
  renderHeader(t9, o8 = null) {
    return Rt("div", { key: t9, class: "toast-header", "aria-hidden": o8, part: "header" }, this.header);
  }
  render() {
    const { layout: o8, el: e5, revealContentToScreenReader: i6, header: a7, message: s11 } = this, d10 = this.getButtons(), l11 = d10.filter(((t9) => "start" === t9.side)), p8 = d10.filter(((t9) => "start" !== t9.side)), c11 = P(this), h7 = { "toast-wrapper": true, ["toast-" + this.position]: true, ["toast-layout-" + o8]: true };
    return "stacked" === o8 && l11.length > 0 && p8.length > 0 && d("[ion-toast] - This toast is using start and end buttons with the stacked toast layout. We recommend following the best practice of using either start or end buttons with the stacked toast layout.", e5), Rt(_t, __spreadProps(__spreadValues({ key: "e1974e5ea2a134f5447f9b1efcc11a87a6aa744b", tabindex: "-1" }, this.htmlAttributes), { style: { zIndex: "" + (6e4 + this.overlayIndex) }, class: o6(this.color, __spreadProps(__spreadValues({ [c11]: true }, r6(this.cssClass)), { "overlay-hidden": true, "toast-translucent": this.translucent })), onIonToastWillDismiss: this.dispatchCancelHandler }), Rt("div", { key: "966d19ec901fa3cbea1bfc1ca3540bcc3263fd96", class: h7, part: "wrapper" }, Rt("div", { key: "d3449bab878af046678897bc4c35d3f779c7d5e9", class: "toast-container", part: "container" }, this.renderButtons(l11, "start"), void 0 !== this.icon && Rt("ion-icon", { key: "cf989fb1908f7a075745c567e504599a091ab5cd", class: "toast-icon", part: "icon", icon: this.icon, lazy: false, "aria-hidden": "true" }), Rt("div", { key: "33bb13417030085d9d19629e4df4a4492a7f36c9", class: "toast-content", part: "content", role: "status", "aria-atomic": "true", "aria-live": "polite" }, !i6 && void 0 !== a7 && this.renderHeader("oldHeader", "true"), !i6 && void 0 !== s11 && this.renderToastMessage("oldMessage", "true"), i6 && void 0 !== a7 && this.renderHeader("header"), i6 && void 0 !== s11 && this.renderToastMessage("header")), this.renderButtons(p8, "end"))));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { swipeGesture: [{ swipeGestureChanged: 0 }], isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }] };
  }
  static get style() {
    return { ios: ":host{--border-width:0;--border-style:none;--border-color:initial;--box-shadow:none;--min-width:auto;--width:auto;--min-height:auto;--height:auto;--max-height:auto;--white-space:normal;top:0;display:block;position:absolute;width:100%;height:100%;outline:none;color:var(--color);font-family:var(--ion-font-family, inherit);contain:strict;z-index:1001;pointer-events:none}:host{inset-inline-start:0}:host(.overlay-hidden){display:none}:host(.ion-color){--button-color:inherit;color:var(--ion-color-contrast)}:host(.ion-color) .toast-button-cancel{color:inherit}:host(.ion-color) .toast-wrapper{background:var(--ion-color-base)}.toast-wrapper{border-radius:var(--border-radius);width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);background:var(--background);-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);pointer-events:auto}.toast-wrapper{inset-inline-start:var(--start);inset-inline-end:var(--end)}.toast-wrapper.toast-top{-webkit-transform:translate3d(0,  -100%,  0);transform:translate3d(0,  -100%,  0);top:0}.toast-wrapper.toast-bottom{-webkit-transform:translate3d(0,  100%,  0);transform:translate3d(0,  100%,  0);bottom:0}.toast-container{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;height:inherit;min-height:inherit;max-height:inherit;contain:content}.toast-layout-stacked .toast-container{-ms-flex-wrap:wrap;flex-wrap:wrap}.toast-layout-baseline .toast-content{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center}.toast-icon{-webkit-margin-start:16px;margin-inline-start:16px}.toast-content{-ms-flex:1;flex:1;min-width:0}.toast-message{-ms-flex:1;flex:1;white-space:var(--white-space)}.toast-button-group{display:-ms-flexbox;display:flex}.toast-layout-stacked .toast-button-group{-ms-flex-pack:end;justify-content:end;width:100%}.toast-button{border:0;outline:none;color:var(--button-color);z-index:0}.toast-icon,.toast-button-icon{font-size:1.4em}.toast-button-inner{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}@media (any-hover: hover){.toast-button:hover{cursor:pointer}}:host{--background:var(--ion-color-step-50, var(--ion-background-color-step-50, #f2f2f2));--border-radius:14px;--button-color:var(--ion-color-primary, #0054e9);--color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626));--max-width:700px;--max-height:478px;--start:10px;--end:10px;font-size:clamp(14px, 0.875rem, 43.4px)}.toast-wrapper{-webkit-margin-start:auto;margin-inline-start:auto;-webkit-margin-end:auto;margin-inline-end:auto;margin-top:auto;margin-bottom:auto;display:block;position:absolute;z-index:10}@supports ((-webkit-backdrop-filter: blur(0)) or (backdrop-filter: blur(0))){:host(.toast-translucent) .toast-wrapper{background:rgba(var(--ion-background-color-rgb, 255, 255, 255), 0.8);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px)}:host(.ion-color.toast-translucent) .toast-wrapper{background:rgba(var(--ion-color-base-rgb), 0.8)}}.toast-wrapper.toast-middle{opacity:0.01}.toast-content{-webkit-padding-start:15px;padding-inline-start:15px;-webkit-padding-end:15px;padding-inline-end:15px;padding-top:15px;padding-bottom:15px}.toast-header{margin-bottom:2px;font-weight:500}.toast-button{-webkit-padding-start:15px;padding-inline-start:15px;-webkit-padding-end:15px;padding-inline-end:15px;padding-top:10px;padding-bottom:10px;min-height:44px;-webkit-transition:background-color, opacity 100ms linear;transition:background-color, opacity 100ms linear;border:0;background-color:transparent;font-family:var(--ion-font-family);font-size:clamp(17px, 1.0625rem, 21.998px);font-weight:500;overflow:hidden}.toast-button.ion-activated{opacity:0.4}@media (any-hover: hover){.toast-button:hover{opacity:0.6}}", md: ":host{--border-width:0;--border-style:none;--border-color:initial;--box-shadow:none;--min-width:auto;--width:auto;--min-height:auto;--height:auto;--max-height:auto;--white-space:normal;top:0;display:block;position:absolute;width:100%;height:100%;outline:none;color:var(--color);font-family:var(--ion-font-family, inherit);contain:strict;z-index:1001;pointer-events:none}:host{inset-inline-start:0}:host(.overlay-hidden){display:none}:host(.ion-color){--button-color:inherit;color:var(--ion-color-contrast)}:host(.ion-color) .toast-button-cancel{color:inherit}:host(.ion-color) .toast-wrapper{background:var(--ion-color-base)}.toast-wrapper{border-radius:var(--border-radius);width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);background:var(--background);-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);pointer-events:auto}.toast-wrapper{inset-inline-start:var(--start);inset-inline-end:var(--end)}.toast-wrapper.toast-top{-webkit-transform:translate3d(0,  -100%,  0);transform:translate3d(0,  -100%,  0);top:0}.toast-wrapper.toast-bottom{-webkit-transform:translate3d(0,  100%,  0);transform:translate3d(0,  100%,  0);bottom:0}.toast-container{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;height:inherit;min-height:inherit;max-height:inherit;contain:content}.toast-layout-stacked .toast-container{-ms-flex-wrap:wrap;flex-wrap:wrap}.toast-layout-baseline .toast-content{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center}.toast-icon{-webkit-margin-start:16px;margin-inline-start:16px}.toast-content{-ms-flex:1;flex:1;min-width:0}.toast-message{-ms-flex:1;flex:1;white-space:var(--white-space)}.toast-button-group{display:-ms-flexbox;display:flex}.toast-layout-stacked .toast-button-group{-ms-flex-pack:end;justify-content:end;width:100%}.toast-button{border:0;outline:none;color:var(--button-color);z-index:0}.toast-icon,.toast-button-icon{font-size:1.4em}.toast-button-inner{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}@media (any-hover: hover){.toast-button:hover{cursor:pointer}}:host{--background:var(--ion-color-step-800, var(--ion-background-color-step-800, #333333));--border-radius:4px;--box-shadow:0 3px 5px -1px rgba(0, 0, 0, 0.2), 0 6px 10px 0 rgba(0, 0, 0, 0.14), 0 1px 18px 0 rgba(0, 0, 0, 0.12);--button-color:var(--ion-color-primary, #0054e9);--color:var(--ion-color-step-50, var(--ion-text-color-step-950, #f2f2f2));--max-width:700px;--start:8px;--end:8px;font-size:0.875rem}.toast-wrapper{-webkit-margin-start:auto;margin-inline-start:auto;-webkit-margin-end:auto;margin-inline-end:auto;margin-top:auto;margin-bottom:auto;display:block;position:absolute;opacity:0.01;z-index:10}.toast-content{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:14px;padding-bottom:14px}.toast-header{margin-bottom:2px;font-weight:500;line-height:1.25rem}.toast-message{line-height:1.25rem}.toast-layout-baseline .toast-button-group-start{-webkit-margin-start:8px;margin-inline-start:8px}.toast-layout-stacked .toast-button-group-start{-webkit-margin-end:8px;margin-inline-end:8px;margin-top:8px}.toast-layout-baseline .toast-button-group-end{-webkit-margin-end:8px;margin-inline-end:8px}.toast-layout-stacked .toast-button-group-end{-webkit-margin-end:8px;margin-inline-end:8px;margin-bottom:8px}.toast-button{-webkit-padding-start:15px;padding-inline-start:15px;-webkit-padding-end:15px;padding-inline-end:15px;padding-top:10px;padding-bottom:10px;position:relative;background-color:transparent;font-family:var(--ion-font-family);font-size:0.875rem;font-weight:500;letter-spacing:0.84px;text-transform:uppercase;overflow:hidden}.toast-button-cancel{color:var(--ion-color-step-100, var(--ion-text-color-step-900, #e6e6e6))}.toast-button-icon-only{border-radius:50%;-webkit-padding-start:9px;padding-inline-start:9px;-webkit-padding-end:9px;padding-inline-end:9px;padding-top:9px;padding-bottom:9px;width:36px;height:36px}@media (any-hover: hover){.toast-button:hover{background-color:rgba(var(--ion-color-primary-rgb, 0, 84, 233), 0.08)}.toast-button-cancel:hover{background-color:rgba(var(--ion-background-color-rgb, 255, 255, 255), 0.08)}}" };
  }
}, [33, "ion-toast", { overlayIndex: [2, "overlay-index"], delegate: [16], hasController: [4, "has-controller"], color: [513], enterAnimation: [16], leaveAnimation: [16], cssClass: [1, "css-class"], duration: [2], header: [1], layout: [1], message: [1], keyboardClose: [4, "keyboard-close"], position: [1], positionAnchor: [1, "position-anchor"], buttons: [16], translucent: [4], animated: [4], icon: [1], htmlAttributes: [16], swipeGesture: [1, "swipe-gesture"], isOpen: [4, "is-open"], trigger: [1], revealContentToScreenReader: [32], present: [64], dismiss: [64], onDidDismiss: [64], onWillDismiss: [64] }, void 0, { swipeGesture: [{ swipeGestureChanged: 0 }], isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }] }]);
var H3 = (t9) => ({ "toast-button": true, "toast-button-icon-only": void 0 !== t9.icon && void 0 === t9.text, ["toast-button-" + t9.role]: void 0 !== t9.role, "ion-focusable": true, "ion-activatable": true });
var L3 = (t9) => U(t9.role) ? "button cancel" : "button";
var R3 = function() {
  "undefined" != typeof customElements && ["ion-toast", "ion-icon", "ion-ripple-effect"].forEach(((t9) => {
    switch (t9) {
      case "ion-toast":
        customElements.get(re(t9)) || customElements.define(re(t9), W2);
        break;
      case "ion-icon":
        customElements.get(re(t9)) || X4();
        break;
      case "ion-ripple-effect":
        customElements.get(re(t9)) || u6();
    }
  }));
};

// node_modules/@ionic/angular/dist/standalone/providers/toast-controller.js
var ToastController = class _ToastController extends OverlayBaseController {
  constructor() {
    super(S);
    R3();
  }
  /** @nocollapse */
  static \u0275fac = function ToastController_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToastController)();
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _ToastController,
    factory: _ToastController.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastController, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// node_modules/@ionic/angular/dist/standalone/directives/angular-component-lib/utils.js
var proxyInputs = (Cmp, inputs) => {
  const Prototype = Cmp.prototype;
  inputs.forEach((item) => {
    Object.defineProperty(Prototype, item, {
      get() {
        return this.el[item];
      },
      set(val) {
        this.z.runOutsideAngular(() => this.el[item] = val);
      },
      /**
       * In the event that proxyInputs is called
       * multiple times re-defining these inputs
       * will cause an error to be thrown. As a result
       * we set configurable: true to indicate these
       * properties can be changed.
       */
      configurable: true
    });
  });
};
var proxyMethods = (Cmp, methods) => {
  const Prototype = Cmp.prototype;
  methods.forEach((methodName) => {
    Prototype[methodName] = function() {
      const args = arguments;
      return this.z.runOutsideAngular(() => this.el[methodName].apply(this.el, args));
    };
  });
};
var proxyOutputs = (instance, el, events) => {
  events.forEach((eventName) => instance[eventName] = fromEvent(el, eventName));
};
function ProxyCmp(opts) {
  const decorator = function(cls) {
    const { defineCustomElementFn, inputs, methods } = opts;
    if (defineCustomElementFn !== void 0) {
      defineCustomElementFn();
    }
    if (inputs) {
      proxyInputs(cls, inputs);
    }
    if (methods) {
      proxyMethods(cls, methods);
    }
    return cls;
  };
  return decorator;
}

// node_modules/@ionic/core/components/p-IMqqjrpV.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var e3 = ["aria-label", "aria-description", "role"];
var r10 = (n8, r17, s11, i6 = [], c11, f7 = () => false) => {
  let a7, l11 = s2(n8, r17);
  const u9 = (o8, t9) => void 0 !== c11 && null != t9 && !c11(o8, t9), d10 = r17.filter(((o8) => !i6.includes(o8))), v9 = /* @__PURE__ */ new Set(), b6 = /* @__PURE__ */ new Set(), j4 = (o8, t9) => {
    null === t9 ? v9.delete(o8) : v9.add(o8);
  }, O3 = (o8) => {
    if (void 0 !== c11) for (const [t9, e5] of Object.entries(o8)) null == e5 || u9(t9, e5) || (n8.removeAttribute(t9), v9.delete(t9));
  }, p8 = (o8) => {
    const t9 = f7();
    for (const [r18, s12] of Object.entries(o8)) !t9 && null !== s12 && "" !== s12 && e3.includes(r18) ? (n8.setAttribute(r18, ""), b6.add(r18)) : b6.delete(r18);
    a7?.takeRecords();
  }, m12 = () => {
    for (const o8 of b6) n8.setAttribute(o8, l11[o8]);
    b6.clear(), a7?.takeRecords();
  };
  for (const [o8, t9] of Object.entries(l11)) u9(o8, t9) && (n8.setAttribute(o8, t9), v9.add(o8));
  const w7 = () => {
    const o8 = {}, t9 = {};
    for (const e5 of d10) {
      const r18 = n8.getAttribute(e5), s12 = v9.has(e5);
      j4(e5, r18), (null !== r18 || s12) && (o8[e5] = r18, r18 !== l11[e5] && (t9[e5] = r18));
    }
    O3(t9), p8(o8), Object.keys(t9).length > 0 && (l11 = __spreadValues(__spreadValues({}, l11), t9), s11());
  }, x6 = (o8) => {
    const t9 = {};
    for (const e5 of o8) {
      const o9 = e5.attributeName, r18 = n8.getAttribute(o9);
      j4(o9, r18), t9[o9] = r18;
    }
    O3(t9), l11 = __spreadValues(__spreadValues({}, l11), t9), p8(t9), s11();
  }, B3 = () => {
    void 0 === a7 && 0 !== d10.length && void 0 !== d2 && "MutationObserver" in d2 && (w7(), a7 = new MutationObserver(x6), a7.observe(n8, { attributeFilter: d10 }));
  }, M5 = () => {
    for (const [o8, t9] of Object.entries(l11)) {
      if (null == t9) continue;
      const e5 = n8.hasAttribute(o8);
      u9(o8, t9) && !e5 ? (n8.setAttribute(o8, t9), v9.add(o8)) : !u9(o8, t9) && e5 && (n8.removeAttribute(o8), v9.delete(o8));
    }
  };
  return B3(), { get attributes() {
    if (void 0 === c11) return l11;
    const o8 = {};
    for (const [t9, n9] of Object.entries(l11)) u9(t9, n9) || (o8[t9] = n9);
    return o8;
  }, init: B3, destroy: () => {
    if (void 0 === a7) return;
    const o8 = a7.takeRecords();
    o8.length > 0 && x6(o8), a7.disconnect(), a7 = void 0, m12();
  }, refresh: () => {
    if (void 0 === a7) return void (void 0 !== c11 && (w7(), M5()));
    const o8 = a7.takeRecords();
    if (o8.length > 0 && x6(o8), void 0 !== c11 && M5(), f7()) m12();
    else {
      const o9 = {};
      for (const t9 of v9) b6.has(t9) || (o9[t9] = n8.getAttribute(t9));
      p8(o9);
    }
    a7.takeRecords();
  } };
};
var s9 = (o8, t9, e5 = []) => r10(o8, l2, t9, e5);
var i4 = (o8, t9, n8 = () => true) => r10(o8, ["tabindex"], t9, [], ((o9, t10) => n8() && parseInt(t10, 10) >= 0));

// node_modules/@ionic/core/components/p-DbC2vOiv.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var m7 = Kn(class extends A {
  constructor(o8) {
    super(), false !== o8 && this.__registerHost(), this.__attachShadow(), this.ionFocus = nn(this, "ionFocus", 7), this.ionBlur = nn(this, "ionBlur", 7), this.inItem = false, this.inListHeader = false, this.inToolbar = false, this.formButtonEl = null, this.formEl = null, this.isCircle = false, this.buttonType = "button", this.disabled = false, this.routerDirection = "forward", this.strong = false, this.type = "button", this.handleClick = (o9) => {
      const { el: t9 } = this;
      "button" === this.type ? l6(this.href, o9, this.routerDirection, this.routerAnimation) : v(t9) && this.submitForm(o9);
    }, this.onFocus = () => {
      this.ionFocus.emit();
    }, this.onBlur = () => {
      this.ionBlur.emit();
    }, this.slotChanged = () => {
      this.isCircle = this.hasIconOnly;
    };
  }
  disabledChanged() {
    const { disabled: o8 } = this;
    this.formButtonEl && (this.formButtonEl.disabled = o8);
  }
  renderHiddenButton() {
    const o8 = this.formEl = this.findForm();
    if (o8) {
      const { formButtonEl: t9 } = this;
      if (null !== t9 && o8.contains(t9)) return t9.disabled = this.disabled, void (t9.type = this.type);
      const n8 = this.formButtonEl = document.createElement("button");
      n8.type = this.type, n8.style.display = "none", n8.disabled = this.disabled, o8.appendChild(n8);
    }
  }
  componentWillLoad() {
    this.inToolbar = !!this.el.closest("ion-buttons"), this.inListHeader = !!this.el.closest("ion-list-header"), this.inItem = !!this.el.closest("ion-item") || !!this.el.closest("ion-item-divider"), this.ariaController = s9(this.el, (() => Vn(this)), ["aria-disabled"]), this.tabindexController = i4(this.el, (() => Vn(this)));
  }
  connectedCallback() {
    this.ariaController?.init(), this.tabindexController?.init();
  }
  disconnectedCallback() {
    this.ariaController?.destroy(), this.tabindexController?.destroy();
  }
  get hasIconOnly() {
    return !!this.el.querySelector('[slot="icon-only"]');
  }
  get rippleType() {
    return (void 0 === this.fill || "clear" === this.fill) && this.hasIconOnly && this.inToolbar ? "unbounded" : "bounded";
  }
  findForm() {
    const { form: o8 } = this;
    if (o8 instanceof HTMLFormElement) return o8;
    if ("string" == typeof o8) {
      const t9 = document.getElementById(o8);
      return t9 ? t9 instanceof HTMLFormElement ? t9 : (d(`[ion-button] - Form with selector: "#${o8}" could not be found. Verify that the id is attached to a <form> element.`, this.el), null) : (d(`[ion-button] - Form with selector: "#${o8}" could not be found. Verify that the id is correct and the form is rendered in the DOM.`, this.el), null);
    }
    return void 0 !== o8 ? (d('[ion-button] - The provided "form" element is invalid. Verify that the form is a HTMLFormElement and rendered in the DOM.', this.el), null) : this.el.closest("form");
  }
  submitForm(o8) {
    this.formEl && this.formButtonEl && (o8.preventDefault(), this.formButtonEl.click());
  }
  render() {
    const o8 = P(this), { buttonType: t9, type: n8, disabled: r17, rel: e5, target: s11, size: d10, href: l11, color: c11, expand: b6, hasIconOnly: g6, shape: m12, strong: v9 } = this, f7 = __spreadValues(__spreadValues({}, this.ariaController?.attributes), this.tabindexController?.attributes), x6 = void 0 === d10 && this.inItem ? "small" : d10, k5 = void 0 === l11 ? "button" : "a", y7 = "button" === k5 ? { type: n8 } : { download: this.download, href: l11, rel: e5, target: s11 };
    let w7 = this.fill;
    return void 0 === w7 && (w7 = this.inToolbar || this.inListHeader ? "clear" : "solid"), "button" !== n8 && this.renderHiddenButton(), Rt(_t, { key: "8a7683c2c9f0edaa7637b30f38cceff097921558", onClick: this.handleClick, "aria-disabled": r17 ? "true" : null, class: o6(c11, { [o8]: true, [t9]: true, [`${t9}-${b6}`]: void 0 !== b6, [`${t9}-${x6}`]: void 0 !== x6, [`${t9}-${m12}`]: void 0 !== m12, [`${t9}-${w7}`]: true, [`${t9}-strong`]: v9, "in-toolbar": n5("ion-toolbar", this.el), "in-toolbar-color": n5("ion-toolbar[color]", this.el), "in-buttons": n5("ion-buttons", this.el), "button-has-icon-only": g6, "button-disabled": r17, "ion-activatable": true, "ion-focusable": true }) }, Rt(k5, __spreadValues(__spreadProps(__spreadValues({ key: "689eb791c15a6f174cd89308a4b06db49ee2f512" }, y7), { class: "button-native", part: "native", disabled: r17, onFocus: this.onFocus, onBlur: this.onBlur }), f7), Rt("span", { key: "a680ea5b8641f7da505ff6be1ea886f1c9987849", class: "button-inner" }, Rt("slot", { key: "dafa797da354c94ed46bbb56c6dc464ca6e66425", name: "icon-only", onSlotchange: this.slotChanged }), Rt("slot", { key: "3808a313b0815afe8a6f932a53857f7bd2c856d3", name: "start" }), Rt("slot", { key: "196c1a5bac65f8d4456d3cd020cd2d60989efed8" }), Rt("slot", { key: "27c08c748f9798c1502d39c825f9a2b9346665c5", name: "end" })), "md" === o8 && Rt("ion-ripple-effect", { key: "f41f1d06fcf6021b44d6e1d91ac1523039a1610b", type: this.rippleType })));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { disabled: [{ disabledChanged: 0 }] };
  }
  static get style() {
    return { ios: ':host{--overflow:hidden;--ripple-color:currentColor;--border-width:initial;--border-color:initial;--border-style:initial;--color-activated:var(--color);--color-focused:var(--color);--color-hover:var(--color);--box-shadow:none;display:inline-block;width:auto;color:var(--color);font-family:var(--ion-font-family, inherit);text-align:center;text-decoration:none;white-space:normal;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;vertical-align:top;vertical-align:-webkit-baseline-middle;-webkit-font-kerning:none;font-kerning:none}:host(.button-disabled){cursor:default;opacity:0.5;pointer-events:none}:host(.button-solid){--background:var(--ion-color-primary, #0054e9);--color:var(--ion-color-primary-contrast, #fff)}:host(.button-outline){--border-color:var(--ion-color-primary, #0054e9);--background:transparent;--color:var(--ion-color-primary, #0054e9)}:host(.button-clear){--border-width:0;--background:transparent;--color:var(--ion-color-primary, #0054e9)}:host(.button-block){display:block}:host(.button-block) .button-native{margin-left:0;margin-right:0;width:100%;clear:both;contain:content}:host(.button-block) .button-native::after{clear:both}:host(.button-full){display:block}:host(.button-full) .button-native{margin-left:0;margin-right:0;width:100%;contain:content}:host(.button-full:not(.button-round)) .button-native{border-radius:0;border-right-width:0;border-left-width:0}.button-native{border-radius:var(--border-radius);-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);font-family:inherit;font-size:inherit;font-style:inherit;font-weight:inherit;letter-spacing:inherit;text-decoration:inherit;text-indent:inherit;text-overflow:inherit;text-transform:inherit;text-align:inherit;white-space:inherit;color:inherit;display:-ms-flexbox;display:flex;position:relative;-ms-flex-align:center;align-items:center;width:100%;height:100%;min-height:inherit;-webkit-transition:var(--transition);transition:var(--transition);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);outline:none;background:var(--background);line-height:1;-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);contain:layout style;cursor:pointer;opacity:var(--opacity);overflow:var(--overflow);z-index:0;-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-appearance:none;-moz-appearance:none;appearance:none}.button-native::-moz-focus-inner{border:0}.button-inner{display:-ms-flexbox;display:flex;position:relative;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;z-index:1}::slotted([slot=start]),::slotted([slot=end]){-ms-flex-negative:0;flex-shrink:0}::slotted(ion-icon){font-size:1.35em;pointer-events:none}::slotted(ion-icon[slot=start]){-webkit-margin-start:-0.3em;margin-inline-start:-0.3em;-webkit-margin-end:0.3em;margin-inline-end:0.3em;margin-top:0;margin-bottom:0}::slotted(ion-icon[slot=end]){-webkit-margin-start:0.3em;margin-inline-start:0.3em;-webkit-margin-end:-0.2em;margin-inline-end:-0.2em;margin-top:0;margin-bottom:0}ion-ripple-effect{color:var(--ripple-color)}.button-native::after{left:0;right:0;top:0;bottom:0;position:absolute;content:"";opacity:0}:host(.ion-focused){color:var(--color-focused)}:host(.ion-focused) .button-native::after{background:var(--background-focused);opacity:var(--background-focused-opacity)}@media (any-hover: hover){:host(:hover){color:var(--color-hover)}:host(:hover) .button-native::after{background:var(--background-hover);opacity:var(--background-hover-opacity)}}:host(.ion-activated){color:var(--color-activated)}:host(.ion-activated) .button-native::after{background:var(--background-activated);opacity:var(--background-activated-opacity)}:host(.button-solid.ion-color) .button-native{background:var(--ion-color-base);color:var(--ion-color-contrast)}:host(.button-outline.ion-color) .button-native{border-color:var(--ion-color-base);background:transparent;color:var(--ion-color-base)}:host(.button-clear.ion-color) .button-native{background:transparent;color:var(--ion-color-base)}:host(.in-toolbar:not(.ion-color):not(.in-toolbar-color)) .button-native{color:var(--ion-toolbar-color, var(--color))}:host(.button-outline.in-toolbar:not(.ion-color):not(.in-toolbar-color)) .button-native{border-color:var(--ion-toolbar-color, var(--color, var(--border-color)))}:host(.button-solid.in-toolbar:not(.ion-color):not(.in-toolbar-color)) .button-native{background:var(--ion-toolbar-color, var(--background));color:var(--ion-toolbar-background, var(--color))}:host{--border-radius:14px;--padding-top:13px;--padding-bottom:13px;--padding-start:1em;--padding-end:1em;--transition:background-color, opacity 100ms linear;-webkit-margin-start:2px;margin-inline-start:2px;-webkit-margin-end:2px;margin-inline-end:2px;margin-top:4px;margin-bottom:4px;min-height:3.1em;font-size:min(1rem, 48px);font-weight:500;letter-spacing:0}:host(.button-solid){--background-activated:var(--ion-color-primary-shade, #004acd);--background-focused:var(--ion-color-primary-shade, #004acd);--background-hover:var(--ion-color-primary-tint, #1a65eb);--background-activated-opacity:1;--background-focused-opacity:1;--background-hover-opacity:1}:host(.button-outline){--border-radius:14px;--border-width:1px;--border-style:solid;--background-activated:var(--ion-color-primary, #0054e9);--background-focused:var(--ion-color-primary, #0054e9);--background-hover:transparent;--background-focused-opacity:.1;--color-activated:var(--ion-color-primary-contrast, #fff)}:host(.button-clear){--background-activated:transparent;--background-activated-opacity:0;--background-focused:var(--ion-color-primary, #0054e9);--background-hover:transparent;--background-focused-opacity:.1;font-size:min(1.0625rem, 51px);font-weight:normal}:host(.in-buttons){font-size:clamp(17px, 1.0625rem, 21.08px);font-weight:400}:host(.button-large){--border-radius:16px;--padding-top:17px;--padding-start:1em;--padding-end:1em;--padding-bottom:17px;min-height:3.1em;font-size:min(1.25rem, 60px)}:host(.button-small){--border-radius:6px;--padding-top:4px;--padding-start:0.9em;--padding-end:0.9em;--padding-bottom:4px;min-height:2.1em;font-size:min(0.8125rem, 39px)}:host(.button-round){--border-radius:999px;--padding-top:0;--padding-start:26px;--padding-end:26px;--padding-bottom:0}:host(.button-strong){font-weight:600}:host(.button-has-icon-only){--padding-top:0;--padding-bottom:var(--padding-top);--padding-end:var(--padding-top);--padding-start:var(--padding-end);min-width:clamp(30px, 2.125em, 60px);min-height:clamp(30px, 2.125em, 60px)}::slotted(ion-icon[slot=icon-only]){font-size:clamp(15.12px, 1.125em, 43.02px)}:host(.button-small.button-has-icon-only){min-width:clamp(23px, 2.16em, 54px);min-height:clamp(23px, 2.16em, 54px)}:host(.button-small) ::slotted(ion-icon[slot=icon-only]){font-size:clamp(12.1394px, 1.308125em, 40.1856px)}:host(.button-large.button-has-icon-only){min-width:clamp(46px, 2.5em, 78px);min-height:clamp(46px, 2.5em, 78px)}:host(.button-large) ::slotted(ion-icon[slot=icon-only]){font-size:clamp(15.12px, 0.9em, 43.056px)}:host(.button-outline.ion-focused.ion-color) .button-native,:host(.button-clear.ion-focused.ion-color) .button-native{color:var(--ion-color-base)}:host(.button-outline.ion-focused.ion-color) .button-native::after,:host(.button-clear.ion-focused.ion-color) .button-native::after{background:var(--ion-color-base)}:host(.button-solid.ion-color.ion-focused) .button-native::after{background:var(--ion-color-shade)}@media (any-hover: hover){:host(.button-clear:not(.ion-activated):hover),:host(.button-outline:not(.ion-activated):hover){opacity:0.6}:host(.button-clear.ion-color:hover) .button-native,:host(.button-outline.ion-color:hover) .button-native{color:var(--ion-color-base)}:host(.button-clear.ion-color:hover) .button-native::after,:host(.button-outline.ion-color:hover) .button-native::after{background:transparent}:host(.button-solid.ion-color:hover) .button-native::after{background:var(--ion-color-tint)}:host(:hover.button-solid.in-toolbar:not(.ion-color):not(.in-toolbar-color):not(.ion-activated)) .button-native::after{background:#fff;opacity:0.1}}:host(.button-clear.ion-activated){opacity:0.4}:host(.button-outline.ion-activated.ion-color) .button-native{color:var(--ion-color-contrast)}:host(.button-outline.ion-activated.ion-color) .button-native::after{background:var(--ion-color-base)}:host(.button-solid.ion-color.ion-activated) .button-native::after{background:var(--ion-color-shade)}:host(.button-outline.ion-activated.in-toolbar:not(.ion-color):not(.in-toolbar-color)) .button-native{background:var(--ion-toolbar-color, var(--color));color:var(--ion-toolbar-background, var(--background), var(--ion-color-primary-contrast, #fff))}', md: ':host{--overflow:hidden;--ripple-color:currentColor;--border-width:initial;--border-color:initial;--border-style:initial;--color-activated:var(--color);--color-focused:var(--color);--color-hover:var(--color);--box-shadow:none;display:inline-block;width:auto;color:var(--color);font-family:var(--ion-font-family, inherit);text-align:center;text-decoration:none;white-space:normal;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;vertical-align:top;vertical-align:-webkit-baseline-middle;-webkit-font-kerning:none;font-kerning:none}:host(.button-disabled){cursor:default;opacity:0.5;pointer-events:none}:host(.button-solid){--background:var(--ion-color-primary, #0054e9);--color:var(--ion-color-primary-contrast, #fff)}:host(.button-outline){--border-color:var(--ion-color-primary, #0054e9);--background:transparent;--color:var(--ion-color-primary, #0054e9)}:host(.button-clear){--border-width:0;--background:transparent;--color:var(--ion-color-primary, #0054e9)}:host(.button-block){display:block}:host(.button-block) .button-native{margin-left:0;margin-right:0;width:100%;clear:both;contain:content}:host(.button-block) .button-native::after{clear:both}:host(.button-full){display:block}:host(.button-full) .button-native{margin-left:0;margin-right:0;width:100%;contain:content}:host(.button-full:not(.button-round)) .button-native{border-radius:0;border-right-width:0;border-left-width:0}.button-native{border-radius:var(--border-radius);-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);font-family:inherit;font-size:inherit;font-style:inherit;font-weight:inherit;letter-spacing:inherit;text-decoration:inherit;text-indent:inherit;text-overflow:inherit;text-transform:inherit;text-align:inherit;white-space:inherit;color:inherit;display:-ms-flexbox;display:flex;position:relative;-ms-flex-align:center;align-items:center;width:100%;height:100%;min-height:inherit;-webkit-transition:var(--transition);transition:var(--transition);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);outline:none;background:var(--background);line-height:1;-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);contain:layout style;cursor:pointer;opacity:var(--opacity);overflow:var(--overflow);z-index:0;-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-appearance:none;-moz-appearance:none;appearance:none}.button-native::-moz-focus-inner{border:0}.button-inner{display:-ms-flexbox;display:flex;position:relative;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;z-index:1}::slotted([slot=start]),::slotted([slot=end]){-ms-flex-negative:0;flex-shrink:0}::slotted(ion-icon){font-size:1.35em;pointer-events:none}::slotted(ion-icon[slot=start]){-webkit-margin-start:-0.3em;margin-inline-start:-0.3em;-webkit-margin-end:0.3em;margin-inline-end:0.3em;margin-top:0;margin-bottom:0}::slotted(ion-icon[slot=end]){-webkit-margin-start:0.3em;margin-inline-start:0.3em;-webkit-margin-end:-0.2em;margin-inline-end:-0.2em;margin-top:0;margin-bottom:0}ion-ripple-effect{color:var(--ripple-color)}.button-native::after{left:0;right:0;top:0;bottom:0;position:absolute;content:"";opacity:0}:host(.ion-focused){color:var(--color-focused)}:host(.ion-focused) .button-native::after{background:var(--background-focused);opacity:var(--background-focused-opacity)}@media (any-hover: hover){:host(:hover){color:var(--color-hover)}:host(:hover) .button-native::after{background:var(--background-hover);opacity:var(--background-hover-opacity)}}:host(.ion-activated){color:var(--color-activated)}:host(.ion-activated) .button-native::after{background:var(--background-activated);opacity:var(--background-activated-opacity)}:host(.button-solid.ion-color) .button-native{background:var(--ion-color-base);color:var(--ion-color-contrast)}:host(.button-outline.ion-color) .button-native{border-color:var(--ion-color-base);background:transparent;color:var(--ion-color-base)}:host(.button-clear.ion-color) .button-native{background:transparent;color:var(--ion-color-base)}:host(.in-toolbar:not(.ion-color):not(.in-toolbar-color)) .button-native{color:var(--ion-toolbar-color, var(--color))}:host(.button-outline.in-toolbar:not(.ion-color):not(.in-toolbar-color)) .button-native{border-color:var(--ion-toolbar-color, var(--color, var(--border-color)))}:host(.button-solid.in-toolbar:not(.ion-color):not(.in-toolbar-color)) .button-native{background:var(--ion-toolbar-color, var(--background));color:var(--ion-toolbar-background, var(--color))}:host{--border-radius:4px;--padding-top:8px;--padding-bottom:8px;--padding-start:1.1em;--padding-end:1.1em;--transition:box-shadow 280ms cubic-bezier(.4, 0, .2, 1),                 background-color 15ms linear,                 color 15ms linear;-webkit-margin-start:2px;margin-inline-start:2px;-webkit-margin-end:2px;margin-inline-end:2px;margin-top:4px;margin-bottom:4px;min-height:36px;font-size:0.875rem;font-weight:500;letter-spacing:0.06em;text-transform:uppercase}:host(.button-solid){--background-activated:transparent;--background-hover:var(--ion-color-primary-contrast, #fff);--background-focused:var(--ion-color-primary-contrast, #fff);--background-activated-opacity:0;--background-focused-opacity:.24;--background-hover-opacity:.08;--box-shadow:0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12)}:host(.button-solid.ion-activated){--box-shadow:0 5px 5px -3px rgba(0, 0, 0, 0.2), 0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12)}:host(.button-outline){--border-width:2px;--border-style:solid;--box-shadow:none;--background-activated:transparent;--background-focused:var(--ion-color-primary, #0054e9);--background-hover:var(--ion-color-primary, #0054e9);--background-activated-opacity:0;--background-focused-opacity:.12;--background-hover-opacity:.04}:host(.button-outline.ion-activated.ion-color) .button-native{background:transparent}:host(.button-clear){--background-activated:transparent;--background-focused:var(--ion-color-primary, #0054e9);--background-hover:var(--ion-color-primary, #0054e9);--background-activated-opacity:0;--background-focused-opacity:.12;--background-hover-opacity:.04}:host(.button-round){--border-radius:999px;--padding-top:0;--padding-start:26px;--padding-end:26px;--padding-bottom:0}:host(.button-large){--padding-top:14px;--padding-start:1em;--padding-end:1em;--padding-bottom:14px;min-height:2.8em;font-size:1.25rem}:host(.button-small){--padding-top:4px;--padding-start:0.9em;--padding-end:0.9em;--padding-bottom:4px;min-height:2.1em;font-size:0.8125rem}:host(.button-strong){font-weight:bold}:host(.button-has-icon-only){--padding-top:0;--padding-bottom:var(--padding-top);--padding-end:var(--padding-top);--padding-start:var(--padding-end);min-width:clamp(30px, 2.86em, 60px);min-height:clamp(30px, 2.86em, 60px)}::slotted(ion-icon[slot=icon-only]){font-size:clamp(15.104px, 1.6em, 43.008px)}:host(.button-small.button-has-icon-only){min-width:clamp(23px, 2.16em, 54px);min-height:clamp(23px, 2.16em, 54px)}:host(.button-small) ::slotted(ion-icon[slot=icon-only]){font-size:clamp(13.002px, 1.23125em, 40.385px)}:host(.button-large.button-has-icon-only){min-width:clamp(46px, 2.5em, 78px);min-height:clamp(46px, 2.5em, 78px)}:host(.button-large) ::slotted(ion-icon[slot=icon-only]){font-size:clamp(15.008px, 1.4em, 43.008px)}:host(.button-solid.ion-color.ion-focused) .button-native::after{background:var(--ion-color-contrast)}:host(.button-clear.ion-color.ion-focused) .button-native::after,:host(.button-outline.ion-color.ion-focused) .button-native::after{background:var(--ion-color-base)}@media (any-hover: hover){:host(.button-solid.ion-color:hover) .button-native::after{background:var(--ion-color-contrast)}:host(.button-clear.ion-color:hover) .button-native::after,:host(.button-outline.ion-color:hover) .button-native::after{background:var(--ion-color-base)}}:host(.button-outline.ion-activated.in-toolbar:not(.ion-color):not(.in-toolbar-color)) .button-native{background:var(--ion-toolbar-background, var(--color));color:var(--ion-toolbar-color, var(--background), var(--ion-color-primary-contrast, #fff))}' };
  }
}, [289, "ion-button", { color: [513], buttonType: [1025, "button-type"], disabled: [516], expand: [513], fill: [1537], routerDirection: [1, "router-direction"], routerAnimation: [16], download: [1], href: [1], rel: [1], shape: [513], size: [513], strong: [4], target: [1], type: [1], form: [1], isCircle: [32] }, void 0, { disabled: [{ disabledChanged: 0 }] }]);
function v6() {
  "undefined" != typeof customElements && ["ion-button", "ion-ripple-effect"].forEach(((o8) => {
    switch (o8) {
      case "ion-button":
        customElements.get(re(o8)) || customElements.define(re(o8), m7);
        break;
      case "ion-ripple-effect":
        customElements.get(re(o8)) || u6();
    }
  }));
}

// node_modules/@ionic/core/components/ion-button.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var r11 = v6;

// node_modules/@ionic/angular/dist/standalone/directives/ion-button.js
var IonButton = class IonButton2 {
  z;
  el;
  ionFocus = new EventEmitter();
  ionBlur = new EventEmitter();
  constructor(c11, r17, z4) {
    this.z = z4;
    c11.detach();
    this.el = r17.nativeElement;
  }
  /** @nocollapse */
  static \u0275fac = function IonButton_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || IonButton2)(\u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(NgZone));
  };
  /** @nocollapse */
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: IonButton2,
      selectors: [["ion-button"]],
      inputs: {
        buttonType: "buttonType",
        color: "color",
        disabled: "disabled",
        download: "download",
        expand: "expand",
        fill: "fill",
        form: "form",
        href: "href",
        mode: "mode",
        rel: "rel",
        routerAnimation: "routerAnimation",
        routerDirection: "routerDirection",
        shape: "shape",
        size: "size",
        strong: "strong",
        target: "target",
        type: "type"
      },
      outputs: {
        ionFocus: "ionFocus",
        ionBlur: "ionBlur"
      },
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IonButton_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2
    });
  })();
};
IonButton = __decorate([
  ProxyCmp({
    defineCustomElementFn: r11,
    inputs: ["buttonType", "color", "disabled", "download", "expand", "fill", "form", "href", "mode", "rel", "routerAnimation", "routerDirection", "shape", "size", "strong", "target", "type"]
  })
], IonButton);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonButton, [{
    type: Component,
    args: [{
      selector: "ion-button",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: "<ng-content></ng-content>",
      // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
      inputs: ["buttonType", "color", "disabled", "download", "expand", "fill", "form", "href", "mode", "rel", "routerAnimation", "routerDirection", "shape", "size", "strong", "target", "type"],
      outputs: ["ionFocus", "ionBlur"]
    }]
  }], () => [{ type: ChangeDetectorRef }, { type: ElementRef }, { type: NgZone }], { ionFocus: [{
    type: Output
  }], ionBlur: [{
    type: Output
  }] });
})();

// node_modules/@ionic/core/components/p-dQRWGlyU.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var b5 = Kn(class extends A {
  constructor(t9) {
    super(), false !== t9 && this.__registerHost(), this.__attachShadow(), this.ionScrollStart = nn(this, "ionScrollStart", 7), this.ionScroll = nn(this, "ionScroll", 7), this.ionScrollEnd = nn(this, "ionScrollEnd", 7), this.watchDog = null, this.isScrolling = false, this.lastScroll = 0, this.queued = false, this.cTop = -1, this.cBottom = -1, this.isMainContent = true, this.resizeTimeout = null, this.inheritedAttributes = {}, this.tabsElement = null, this.detail = { scrollTop: 0, scrollLeft: 0, type: "scroll", event: void 0, startX: 0, startY: 0, startTime: 0, currentX: 0, currentY: 0, velocityX: 0, velocityY: 0, deltaX: 0, deltaY: 0, currentTime: 0, data: void 0, isScrolling: true }, this.sizeToContent = false, this.fullscreen = false, this.fixedSlotPlacement = "after", this.scrollX = false, this.scrollY = true, this.scrollEvents = false;
  }
  fullscreenChanged() {
    this.setupFullscreenResizeObserver();
  }
  componentWillLoad() {
    this.inheritedAttributes = u(this.el), this.sizeToContent = this.readSizeToContent();
  }
  connectedCallback() {
    if (this.isMainContent = null === this.el.closest("ion-menu, ion-popover, ion-modal"), o3(this.el)) {
      const t9 = this.tabsElement = this.el.closest("ion-tabs");
      null !== t9 && (this.tabsLoadCallback = () => this.resize(), t9.addEventListener("ionTabBarLoaded", this.tabsLoadCallback));
    }
    this.setupFullscreenResizeObserver(), this.updateSizeToContent();
  }
  componentDidLoad() {
    this.setupFullscreenResizeObserver();
  }
  disconnectedCallback() {
    if (this.onScrollEnd(), o3(this.el)) {
      const { tabsElement: t9, tabsLoadCallback: o8 } = this;
      null !== t9 && void 0 !== o8 && t9.removeEventListener("ionTabBarLoaded", o8), this.tabsElement = null, this.tabsLoadCallback = void 0;
    }
    this.resizeTimeout && (clearTimeout(this.resizeTimeout), this.resizeTimeout = null), this.destroyFullscreenResizeObserver();
  }
  setupFullscreenResizeObserver() {
    "undefined" != typeof ResizeObserver && (this.fullscreen && !n5("ion-popover", this.el) ? void 0 === this.fullscreenResizeObserver && (this.fullscreenResizeObserver = new ResizeObserver((() => {
      null !== this.el.offsetParent && this.resize();
    })), this.fullscreenResizeObserver.observe(this.el)) : this.destroyFullscreenResizeObserver());
  }
  updateSizeToContent() {
    J((() => {
      this.sizeToContent = this.readSizeToContent();
    }));
  }
  destroyFullscreenResizeObserver() {
    void 0 !== this.fullscreenResizeObserver && (this.fullscreenResizeObserver.disconnect(), this.fullscreenResizeObserver = void 0);
  }
  onResize() {
    this.resizeTimeout && (clearTimeout(this.resizeTimeout), this.resizeTimeout = null), this.resizeTimeout = setTimeout((() => {
      null !== this.el.offsetParent && this.resize();
    }), 100);
  }
  shouldForceOverscroll() {
    const { forceOverscroll: t9 } = this, o8 = P(this);
    return void 0 === t9 ? "ios" === o8 && d5("ios") : t9;
  }
  readSizeToContent() {
    if (n5("ion-popover", this.el)) return true;
    const t9 = this.el.closest("ion-modal");
    if (null === t9) return false;
    const o8 = getComputedStyle(t9).getPropertyValue("--height");
    return "content" === tn(o8);
  }
  resize() {
    this.updateSizeToContent(), this.fullscreen ? J((() => this.readDimensions())) : 0 === this.cTop && 0 === this.cBottom || (this.cTop = this.cBottom = 0, Vn(this));
  }
  async recalculateDimensions() {
    J((() => this.readDimensions())), this.updateSizeToContent();
  }
  readDimensions() {
    const t9 = g4(this.el), o8 = Math.max(this.el.offsetTop, 0), i6 = Math.max(t9.offsetHeight - o8 - this.el.offsetHeight, 0);
    (o8 !== this.cTop || i6 !== this.cBottom) && (this.cTop = o8, this.cBottom = i6, Vn(this));
  }
  onScroll(t9) {
    const o8 = Date.now(), i6 = !this.isScrolling;
    this.lastScroll = o8, i6 && this.onScrollStart(), !this.queued && this.scrollEvents && (this.queued = true, J(((o9) => {
      this.queued = false, this.detail.event = t9, x3(this.detail, this.scrollEl, o9, i6), this.ionScroll.emit(this.detail);
    })));
  }
  async getScrollElement() {
    return this.scrollEl || await new Promise(((t9) => n(this.el, t9))), Promise.resolve(this.scrollEl);
  }
  async getBackgroundElement() {
    return this.backgroundContentEl || await new Promise(((t9) => n(this.el, t9))), Promise.resolve(this.backgroundContentEl);
  }
  scrollToTop(t9 = 0) {
    return this.scrollToPoint(void 0, 0, t9);
  }
  async scrollToBottom(t9 = 0) {
    const o8 = await this.getScrollElement();
    return this.scrollToPoint(void 0, o8.scrollHeight - o8.clientHeight, t9);
  }
  async scrollByPoint(t9, o8, i6) {
    const s11 = await this.getScrollElement();
    return this.scrollToPoint(t9 + s11.scrollLeft, o8 + s11.scrollTop, i6);
  }
  async scrollToPoint(t9, o8, i6 = 0) {
    const s11 = await this.getScrollElement();
    if (i6 < 32) return null != o8 && (s11.scrollTop = o8), void (null != t9 && (s11.scrollLeft = t9));
    let e5, n8 = 0;
    const r17 = new Promise(((t10) => e5 = t10)), l11 = s11.scrollTop, a7 = s11.scrollLeft, c11 = null != o8 ? o8 - l11 : 0, h7 = null != t9 ? t9 - a7 : 0, d10 = (t10) => {
      const o9 = Math.min(1, (t10 - n8) / i6) - 1, r18 = Math.pow(o9, 3) + 1;
      0 !== c11 && (s11.scrollTop = Math.floor(r18 * c11 + l11)), 0 !== h7 && (s11.scrollLeft = Math.floor(r18 * h7 + a7)), r18 < 1 ? requestAnimationFrame(d10) : e5();
    };
    return requestAnimationFrame(((t10) => {
      n8 = t10, d10(t10);
    })), r17;
  }
  onScrollStart() {
    this.isScrolling = true, this.ionScrollStart.emit({ isScrolling: true }), this.watchDog && clearInterval(this.watchDog), this.watchDog = setInterval((() => {
      this.lastScroll < Date.now() - 120 && this.onScrollEnd();
    }), 100);
  }
  onScrollEnd() {
    this.watchDog && clearInterval(this.watchDog), this.watchDog = null, this.isScrolling && (this.isScrolling = false, this.ionScrollEnd.emit({ isScrolling: false }));
  }
  render() {
    const { fixedSlotPlacement: t9, inheritedAttributes: o8, isMainContent: i6, scrollX: s11, scrollY: e5, el: l11 } = this, a7 = r2(l11) ? "rtl" : "ltr", c11 = P(this), h7 = this.shouldForceOverscroll(), d10 = "ios" === c11;
    return this.resize(), Rt(_t, __spreadValues({ key: "e1013621096729354ef92915af52dd823e69fdff", role: i6 ? "main" : void 0, class: o6(this.color, { [c11]: true, "content-fullscreen": this.fullscreen, "content-sizing": this.sizeToContent, overscroll: h7, [`content-${a7}`]: true }), style: { "--offset-top": `${this.cTop}px`, "--offset-bottom": `${this.cBottom}px` } }, o8), Rt("div", { key: "3d8649b164d6324beaa1bc50e1d204ad06c2ec1a", ref: (t10) => this.backgroundContentEl = t10, id: "background-content", part: "background" }), "before" === t9 ? Rt("slot", { name: "fixed" }) : null, Rt("div", { key: "dd2d3bed8690b4f5027a43f5ec60e7e7df18106d", class: { "inner-scroll": true, "scroll-x": s11, "scroll-y": e5, overscroll: (s11 || e5) && h7 }, ref: (t10) => this.scrollEl = t10, onScroll: this.scrollEvents ? (t10) => this.onScroll(t10) : void 0, part: "scroll" }, Rt("slot", { key: "dc3d4584d9e9afd43699525a619b8e873078fbbf" })), d10 ? Rt("div", { class: "transition-effect" }, Rt("div", { class: "transition-cover" }), Rt("div", { class: "transition-shadow" })) : null, "after" === t9 ? Rt("slot", { name: "fixed" }) : null);
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { fullscreen: [{ fullscreenChanged: 0 }] };
  }
  static get style() {
    return ':host{--background:var(--ion-background-color, #fff);--color:var(--ion-text-color, #000);--padding-top:0px;--padding-bottom:0px;--padding-start:0px;--padding-end:0px;--keyboard-offset:0px;--offset-top:0px;--offset-bottom:0px;--overflow:auto;display:block;position:relative;-ms-flex:1;flex:1;width:100%;height:100%;margin:0 !important;padding:0 !important;font-family:var(--ion-font-family, inherit);contain:size style}:host(.ion-color) .inner-scroll{background:var(--ion-color-base);color:var(--ion-color-contrast)}#background-content{left:0px;right:0px;top:calc(var(--offset-top) * -1);bottom:calc(var(--offset-bottom) * -1);position:absolute;background:var(--background)}.inner-scroll{left:0px;right:0px;top:calc(var(--offset-top) * -1);bottom:calc(var(--offset-bottom) * -1);-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:calc(var(--padding-top) + var(--offset-top));padding-bottom:calc(var(--padding-bottom) + var(--keyboard-offset) + var(--offset-bottom) + var(--internal-content-safe-area-padding-bottom, 0px));position:absolute;color:var(--color);-webkit-box-sizing:border-box;box-sizing:border-box;overflow:hidden;-ms-touch-action:pan-x pan-y pinch-zoom;touch-action:pan-x pan-y pinch-zoom}.scroll-y,.scroll-x{-webkit-overflow-scrolling:touch;z-index:0;will-change:scroll-position}.scroll-y{overflow-y:var(--overflow);overscroll-behavior-y:contain}.scroll-x{overflow-x:var(--overflow);overscroll-behavior-x:contain}.overscroll::before,.overscroll::after{position:absolute;width:1px;height:1px;content:""}.overscroll::before{bottom:-1px}.overscroll::after{top:-1px}:host(.content-sizing){display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;min-height:0;contain:none}:host(.content-sizing) .inner-scroll{position:relative;top:0;bottom:0;margin-top:calc(var(--offset-top) * -1);margin-bottom:calc(var(--offset-bottom) * -1)}.transition-effect{display:none;position:absolute;width:100%;height:100vh;opacity:0;pointer-events:none}:host(.content-ltr) .transition-effect{left:-100%;}:host(.content-rtl) .transition-effect{right:-100%;}.transition-cover{position:absolute;right:0;width:100%;height:100%;background:black;opacity:0.1}.transition-shadow{display:block;position:absolute;width:100%;height:100%;-webkit-box-shadow:inset -9px 0 9px 0 rgba(0, 0, 100, 0.03);box-shadow:inset -9px 0 9px 0 rgba(0, 0, 100, 0.03)}:host(.content-ltr) .transition-shadow{right:0;}:host(.content-rtl) .transition-shadow{left:0;-webkit-transform:scaleX(-1);transform:scaleX(-1)}::slotted([slot=fixed]){position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0)}';
  }
}, [257, "ion-content", { color: [513], fullscreen: [4], fixedSlotPlacement: [1, "fixed-slot-placement"], forceOverscroll: [1028, "force-overscroll"], scrollX: [4, "scroll-x"], scrollY: [4, "scroll-y"], scrollEvents: [4, "scroll-events"], sizeToContent: [32], recalculateDimensions: [64], getScrollElement: [64], getBackgroundElement: [64], scrollToTop: [64], scrollToBottom: [64], scrollByPoint: [64], scrollToPoint: [64] }, [[9, "resize", "onResize"]], { fullscreen: [{ fullscreenChanged: 0 }] }]);
var g4 = (t9) => {
  const o8 = t9.closest("ion-tabs");
  if (o8) return o8;
  return t9.closest("ion-app, ion-page, .ion-page, page-inner, .popover-content") || ((t10) => t10.parentElement ? t10.parentElement : t10.parentNode?.host ? t10.parentNode.host : null)(t9);
};
var x3 = (t9, o8, i6, s11) => {
  const e5 = t9.currentX, n8 = t9.currentY, r17 = o8.scrollLeft, l11 = o8.scrollTop, a7 = i6 - t9.currentTime;
  if (s11 && (t9.startTime = i6, t9.startX = r17, t9.startY = l11, t9.velocityX = t9.velocityY = 0), t9.currentTime = i6, t9.currentX = t9.scrollLeft = r17, t9.currentY = t9.scrollTop = l11, t9.deltaX = r17 - t9.startX, t9.deltaY = l11 - t9.startY, a7 > 0 && a7 < 100) {
    const o9 = (l11 - n8) / a7;
    t9.velocityX = (r17 - e5) / a7 * 0.7 + 0.3 * t9.velocityX, t9.velocityY = 0.7 * o9 + 0.3 * t9.velocityY;
  }
};
function y5() {
  "undefined" != typeof customElements && ["ion-content"].forEach(((t9) => {
    "ion-content" === t9 && (customElements.get(re(t9)) || customElements.define(re(t9), b5));
  }));
}

// node_modules/@ionic/core/components/ion-content.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var r12 = y5;

// node_modules/@ionic/angular/dist/standalone/directives/ion-content.js
var IonContent = class IonContent2 {
  z;
  el;
  ionScrollStart = new EventEmitter();
  ionScroll = new EventEmitter();
  ionScrollEnd = new EventEmitter();
  constructor(c11, r17, z4) {
    this.z = z4;
    c11.detach();
    this.el = r17.nativeElement;
  }
  /** @nocollapse */
  static \u0275fac = function IonContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || IonContent2)(\u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(NgZone));
  };
  /** @nocollapse */
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: IonContent2,
      selectors: [["ion-content"]],
      inputs: {
        color: "color",
        fixedSlotPlacement: "fixedSlotPlacement",
        forceOverscroll: "forceOverscroll",
        fullscreen: "fullscreen",
        scrollEvents: "scrollEvents",
        scrollX: "scrollX",
        scrollY: "scrollY"
      },
      outputs: {
        ionScrollStart: "ionScrollStart",
        ionScroll: "ionScroll",
        ionScrollEnd: "ionScrollEnd"
      },
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IonContent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2
    });
  })();
};
IonContent = __decorate([
  ProxyCmp({
    defineCustomElementFn: r12,
    inputs: ["color", "fixedSlotPlacement", "forceOverscroll", "fullscreen", "scrollEvents", "scrollX", "scrollY"],
    methods: ["getScrollElement", "scrollToTop", "scrollToBottom", "scrollByPoint", "scrollToPoint"]
  })
], IonContent);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonContent, [{
    type: Component,
    args: [{
      selector: "ion-content",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: "<ng-content></ng-content>",
      // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
      inputs: ["color", "fixedSlotPlacement", "forceOverscroll", "fullscreen", "scrollEvents", "scrollX", "scrollY"],
      outputs: ["ionScrollStart", "ionScroll", "ionScrollEnd"]
    }]
  }], () => [{ type: ChangeDetectorRef }, { type: ElementRef }, { type: NgZone }], { ionScrollStart: [{
    type: Output
  }], ionScroll: [{
    type: Output
  }], ionScrollEnd: [{
    type: Output
  }] });
})();

// node_modules/@ionic/core/components/p-cdicesFz.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var w4 = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='m184 112 144 144-144 144' stroke-linecap='round' stroke-linejoin='round' stroke-width='48px' class='ionicon-fill-none'/></svg>";
var r13 = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M256 48C141.31 48 48 141.31 48 256s93.31 208 208 208 208-93.31 208-208S370.69 48 256 48m75.31 260.69a16 16 0 1 1-22.62 22.62L256 278.63l-52.69 52.68a16 16 0 0 1-22.62-22.62L233.37 256l-52.68-52.69a16 16 0 0 1 22.62-22.62L256 233.37l52.69-52.68a16 16 0 0 1 22.62 22.62L278.63 256Z'/></svg>";
var m8 = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' class='ionicon'><path d='M400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256z'/></svg>";

// node_modules/@ionic/core/components/ion-app.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var d7 = Kn(class extends A {
  constructor(t9) {
    super(), false !== t9 && this.__registerHost();
  }
  componentDidLoad() {
    this.rIC((async () => {
      const t9 = d5(window, "hybrid");
      if (e.getBoolean("_testing") || import("./p-C5zGntuD-TXCBZSLG.js").then(((t10) => t10.startTapClick(e))), e.getBoolean("statusTap", t9) && import("./p-C8n1kmjg-ZRW4FFEH.js").then(((t10) => t10.startStatusTap())), e.getBoolean("inputShims", m9())) {
        const t10 = d5(window, "ios") ? "ios" : "android";
        import("./p-CmDwAGfM-SZWXR6DH.js").then(((e6) => e6.startInputShims(e, t10)));
      }
      const e5 = await import("./p-CixYrL7E-H5X4FPAP.js"), i6 = t9 || n3();
      e.getBoolean("hardwareBackButton", i6) ? e5.startHardwareBackButton() : (n3() && d("[ion-app] - experimentalCloseWatcher was set to `true`, but hardwareBackButton was set to `false`. Both config options must be `true` for the Close Watcher API to be used."), e5.blockHardwareBackButton()), "undefined" != typeof window && import("./p-D7-vHX0A-XOJOJAAZ.js").then(((t10) => t10.startKeyboardAssist(window))), import("./p-BmVRXR1y-3ZJ4FD6L.js").then(((t10) => this.focusVisible = t10.startFocusVisible()));
    }));
  }
  disconnectedCallback() {
    this.loadTimeout && clearTimeout(this.loadTimeout);
  }
  async setFocus(t9) {
    this.focusVisible && this.focusVisible.setFocus(t9);
  }
  rIC(t9) {
    "requestIdleCallback" in window ? window.requestIdleCallback(t9) : this.loadTimeout = setTimeout(t9, 32);
  }
  render() {
    const t9 = P(this);
    return Rt(_t, { key: "77a7459d3e42b3715a5a7e1cf468e2ebc99e54bb", class: { [t9]: true, "ion-page": true, "force-statusbar-padding": e.getBoolean("_forceStatusbarPadding") } });
  }
  get el() {
    return this;
  }
  static get style() {
    return "html.plt-mobile ion-app{-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}html.plt-mobile ion-app [contenteditable]{-webkit-user-select:text;-moz-user-select:text;-ms-user-select:text;user-select:text}ion-app.force-statusbar-padding{--ion-safe-area-top:20px}";
  }
}, [0, "ion-app", { setFocus: [64] }]);
var m9 = () => !(!d5(window, "ios") || !d5(window, "mobile")) || !(!d5(window, "android") || !d5(window, "mobileweb"));
var l9 = function() {
  "undefined" != typeof customElements && ["ion-app"].forEach(((t9) => {
    "ion-app" === t9 && (customElements.get(re(t9)) || customElements.define(re(t9), d7));
  }));
};

// node_modules/@ionic/angular/dist/standalone/directives/ion-app.js
var IonApp = class IonApp2 {
  z;
  el;
  constructor(c11, r17, z4) {
    this.z = z4;
    c11.detach();
    this.el = r17.nativeElement;
  }
  /** @nocollapse */
  static \u0275fac = function IonApp_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || IonApp2)(\u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(NgZone));
  };
  /** @nocollapse */
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: IonApp2,
      selectors: [["ion-app"]],
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IonApp_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2
    });
  })();
};
IonApp = __decorate([
  ProxyCmp({
    defineCustomElementFn: l9,
    methods: ["setFocus"]
  })
], IonApp);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonApp, [{
    type: Component,
    args: [{
      selector: "ion-app",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: "<ng-content></ng-content>",
      // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
      inputs: []
    }]
  }], () => [{ type: ChangeDetectorRef }, { type: ElementRef }, { type: NgZone }], null);
})();

// node_modules/@ionic/core/components/p-CdtEBKAI.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var a5 = Kn(class extends A {
  constructor(o8) {
    super(), false !== o8 && this.__registerHost(), this.collapse = false;
  }
  render() {
    const o8 = P(this);
    return Rt(_t, { key: "58c1fc5eb867d0731c63549b1ccb3ec3bbbe6e1b", class: { [o8]: true, "buttons-collapse": this.collapse } }, Rt("slot", { key: "0c8f95b9840c8fa0c4e50be84c5159620a3eb5c8" }));
  }
  static get style() {
    return { ios: ".sc-ion-buttons-ios-h{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-webkit-transform:translateZ(0);transform:translateZ(0);z-index:99}.sc-ion-buttons-ios-s ion-button{--padding-top:0;--padding-bottom:0;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0}.sc-ion-buttons-ios-s ion-button{--padding-top:3px;--padding-bottom:3px;--padding-start:5px;--padding-end:5px;-webkit-margin-start:2px;margin-inline-start:2px;-webkit-margin-end:2px;margin-inline-end:2px;min-height:32px}.sc-ion-buttons-ios-s .button-has-icon-only{--padding-top:0;--padding-bottom:0}.sc-ion-buttons-ios-s ion-button:not(.button-round){--border-radius:4px}.sc-ion-buttons-ios-h.ion-color.sc-ion-buttons-ios-s .button,.ion-color .sc-ion-buttons-ios-h.sc-ion-buttons-ios-s .button{--color:initial;--border-color:initial;--background-focused:var(--ion-color-contrast)}.sc-ion-buttons-ios-h.ion-color.sc-ion-buttons-ios-s .button-solid,.ion-color .sc-ion-buttons-ios-h.sc-ion-buttons-ios-s .button-solid{--background:var(--ion-color-contrast);--background-focused:#000;--background-focused-opacity:.12;--background-activated:#000;--background-activated-opacity:.12;--background-hover:var(--ion-color-base);--background-hover-opacity:0.45;--color:var(--ion-color-base);--color-focused:var(--ion-color-base)}.sc-ion-buttons-ios-h.ion-color.sc-ion-buttons-ios-s .button-clear,.ion-color .sc-ion-buttons-ios-h.sc-ion-buttons-ios-s .button-clear{--color-activated:var(--ion-color-contrast);--color-focused:var(--ion-color-contrast)}.sc-ion-buttons-ios-h.ion-color.sc-ion-buttons-ios-s .button-outline,.ion-color .sc-ion-buttons-ios-h.sc-ion-buttons-ios-s .button-outline{--color-activated:var(--ion-color-base);--color-focused:var(--ion-color-contrast);--background-activated:var(--ion-color-contrast)}.sc-ion-buttons-ios-s .button-clear,.sc-ion-buttons-ios-s .button-outline{--background-activated:transparent;--background-focused:currentColor;--background-hover:transparent}.sc-ion-buttons-ios-s .button-solid:not(.ion-color){--background-focused:#000;--background-focused-opacity:.12;--background-activated:#000;--background-activated-opacity:.12}.sc-ion-buttons-ios-s ion-icon[slot=start]{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;-webkit-margin-end:0.3em;margin-inline-end:0.3em;font-size:1.41em;line-height:0.67}.sc-ion-buttons-ios-s ion-icon[slot=end]{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;-webkit-margin-start:0.4em;margin-inline-start:0.4em;font-size:1.41em;line-height:0.67}.sc-ion-buttons-ios-s ion-icon[slot=icon-only]{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;font-size:1.65em;line-height:0.67}", md: ".sc-ion-buttons-md-h{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-webkit-transform:translateZ(0);transform:translateZ(0);z-index:99}.sc-ion-buttons-md-s ion-button{--padding-top:0;--padding-bottom:0;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0}.sc-ion-buttons-md-s ion-button{--padding-top:3px;--padding-bottom:3px;--padding-start:8px;--padding-end:8px;--box-shadow:none;-webkit-margin-start:2px;margin-inline-start:2px;-webkit-margin-end:2px;margin-inline-end:2px;min-height:32px}.sc-ion-buttons-md-s .button-has-icon-only{--padding-top:0;--padding-bottom:0}.sc-ion-buttons-md-s ion-button:not(.button-round){--border-radius:2px}.sc-ion-buttons-md-h.ion-color.sc-ion-buttons-md-s .button,.ion-color .sc-ion-buttons-md-h.sc-ion-buttons-md-s .button{--color:initial;--color-focused:var(--ion-color-contrast);--color-hover:var(--ion-color-contrast);--background-activated:transparent;--background-focused:var(--ion-color-contrast);--background-hover:var(--ion-color-contrast)}.sc-ion-buttons-md-h.ion-color.sc-ion-buttons-md-s .button-solid,.ion-color .sc-ion-buttons-md-h.sc-ion-buttons-md-s .button-solid{--background:var(--ion-color-contrast);--background-activated:transparent;--background-focused:var(--ion-color-shade);--background-hover:var(--ion-color-base);--color:var(--ion-color-base);--color-focused:var(--ion-color-base);--color-hover:var(--ion-color-base)}.sc-ion-buttons-md-h.ion-color.sc-ion-buttons-md-s .button-outline,.ion-color .sc-ion-buttons-md-h.sc-ion-buttons-md-s .button-outline{--border-color:var(--ion-color-contrast)}.sc-ion-buttons-md-s .button-has-icon-only.button-clear{--padding-top:12px;--padding-end:12px;--padding-bottom:12px;--padding-start:12px;--border-radius:50%;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;width:3rem;height:3rem}.sc-ion-buttons-md-s .button{--background-hover:currentColor}.sc-ion-buttons-md-s .button-solid{--color:var(--ion-toolbar-background, var(--ion-background-color, #fff));--background:var(--ion-toolbar-color, var(--ion-text-color, #424242));--background-activated:transparent;--background-focused:currentColor}.sc-ion-buttons-md-s .button-outline{--color:initial;--background:transparent;--background-activated:transparent;--background-focused:currentColor;--background-hover:currentColor;--border-color:currentColor}.sc-ion-buttons-md-s .button-clear{--color:initial;--background:transparent;--background-activated:transparent;--background-focused:currentColor;--background-hover:currentColor}.sc-ion-buttons-md-s ion-icon[slot=start]{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;-webkit-margin-end:0.3em;margin-inline-end:0.3em;font-size:1.4em}.sc-ion-buttons-md-s ion-icon[slot=end]{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;-webkit-margin-start:0.4em;margin-inline-start:0.4em;font-size:1.4em}.sc-ion-buttons-md-s ion-icon[slot=icon-only]{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;font-size:1.8em}" };
  }
}, [294, "ion-buttons", { collapse: [4] }]);
function c9() {
  "undefined" != typeof customElements && ["ion-buttons"].forEach(((o8) => {
    "ion-buttons" === o8 && (customElements.get(re(o8)) || customElements.define(re(o8), a5));
  }));
}

// node_modules/@ionic/core/components/ion-buttons.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var p6 = c9;

// node_modules/@ionic/angular/dist/standalone/directives/ion-buttons.js
var IonButtons = class IonButtons2 {
  z;
  el;
  constructor(c11, r17, z4) {
    this.z = z4;
    c11.detach();
    this.el = r17.nativeElement;
  }
  /** @nocollapse */
  static \u0275fac = function IonButtons_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || IonButtons2)(\u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(NgZone));
  };
  /** @nocollapse */
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: IonButtons2,
      selectors: [["ion-buttons"]],
      inputs: {
        collapse: "collapse"
      },
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IonButtons_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2
    });
  })();
};
IonButtons = __decorate([
  ProxyCmp({
    defineCustomElementFn: p6,
    inputs: ["collapse"]
  })
], IonButtons);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonButtons, [{
    type: Component,
    args: [{
      selector: "ion-buttons",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: "<ng-content></ng-content>",
      // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
      inputs: ["collapse"]
    }]
  }], () => [{ type: ChangeDetectorRef }, { type: ElementRef }, { type: NgZone }], null);
})();

// node_modules/@ionic/core/components/p-BPmpUt4g.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var u7 = "none";
var f6 = "banner";
var m10 = (e5) => {
  const o8 = document.querySelector(`${e5}.ion-cloned-element`);
  if (null !== o8) return o8;
  const t9 = document.createElement(e5);
  return t9.classList.add("ion-cloned-element"), t9.style.setProperty("display", "none"), document.body.appendChild(t9), t9;
};
var y6 = (e5) => {
  if (!e5) return;
  const o8 = e5.querySelectorAll("ion-toolbar");
  return { el: e5, toolbars: Array.from(o8).map(((e6) => {
    const o9 = e6.querySelector("ion-title");
    return { el: e6, background: e6.shadowRoot.querySelector(".toolbar-background"), ionTitleEl: o9, innerTitleEl: o9 ? o9.shadowRoot.querySelector(".toolbar-title") : null, ionButtonsEl: Array.from(e6.querySelectorAll("ion-buttons")) };
  })) };
};
var x4 = (e5, o8) => {
  "fade" !== e5.collapse && (void 0 === o8 ? e5.style.removeProperty("--opacity-scale") : e5.style.setProperty("--opacity-scale", o8.toString()));
};
var g5 = (e5, o8 = true) => {
  const t9 = e5.el, n8 = e5.toolbars.map(((e6) => e6.ionTitleEl));
  o8 ? (t9.setAttribute("role", f6), t9.classList.remove("header-collapse-condense-inactive"), n8.forEach(((e6) => {
    e6 && e6.removeAttribute("aria-hidden");
  }))) : (t9.setAttribute("role", u7), t9.classList.add("header-collapse-condense-inactive"), n8.forEach(((e6) => {
    e6 && e6.setAttribute("aria-hidden", "true");
  })));
};
var k3 = (t9, n8, a7) => {
  J((() => {
    const e5 = t9.scrollTop, i6 = n8.clientHeight, s11 = a7 ? a7.clientHeight : 0;
    if (null !== a7 && e5 < s11) return n8.style.setProperty("--opacity-scale", "0"), void t9.style.setProperty("clip-path", `inset(${i6}px 0px 0px 0px)`);
    const r17 = h2(0, (e5 - s11) / 10, 1);
    Y((() => {
      t9.style.removeProperty("clip-path"), n8.style.setProperty("--opacity-scale", r17.toString());
    }));
  }));
};
var v7 = Kn(class extends A {
  constructor(e5) {
    super(), false !== e5 && this.__registerHost(), this.inheritedAttributes = {}, this.translucent = false, this.setupFadeHeader = async (e6, o8) => {
      const t9 = this.scrollEl = await a(e6);
      this.contentScrollCallback = () => {
        k3(this.scrollEl, this.el, o8);
      }, t9.addEventListener("scroll", this.contentScrollCallback), k3(this.scrollEl, this.el, o8);
    };
  }
  componentWillLoad() {
    this.inheritedAttributes = u(this.el);
  }
  componentDidLoad() {
    this.checkCollapsibleHeader();
  }
  componentDidUpdate() {
    this.checkCollapsibleHeader();
  }
  disconnectedCallback() {
    this.destroyCollapsibleHeader();
  }
  async checkCollapsibleHeader() {
    if ("ios" !== P(this)) return;
    const { collapse: e5 } = this, t9 = "condense" === e5, n8 = "fade" === e5;
    if (this.destroyCollapsibleHeader(), t9) {
      const e6 = this.el.closest("ion-app,ion-page,.ion-page,page-inner"), t10 = e6 ? i2(e6) : null;
      Y((() => {
        m10("ion-title").size = "large", m10("ion-back-button");
      })), await this.setupCondenseHeader(t10, e6);
    } else if (n8) {
      const e6 = this.el.closest("ion-app,ion-page,.ion-page,page-inner"), o8 = e6 ? i2(e6) : null;
      if (!o8) return void m2(this.el);
      const t10 = o8.querySelector('ion-header[collapse="condense"]');
      await this.setupFadeHeader(o8, t10);
    }
  }
  destroyCollapsibleHeader() {
    this.intersectionObserver && (this.intersectionObserver.disconnect(), this.intersectionObserver = void 0), this.scrollEl && this.contentScrollCallback && (this.scrollEl.removeEventListener("scroll", this.contentScrollCallback), this.contentScrollCallback = void 0), this.collapsibleMainHeader && (this.collapsibleMainHeader.classList.remove("header-collapse-main"), this.collapsibleMainHeader = void 0);
  }
  async setupCondenseHeader(t9, n8) {
    if (!t9 || !n8) return void m2(this.el);
    if ("undefined" == typeof IntersectionObserver) return;
    this.scrollEl = await a(t9);
    const a7 = n8.querySelectorAll("ion-header");
    if (this.collapsibleMainHeader = Array.from(a7).find(((e5) => "condense" !== e5.collapse)), !this.collapsibleMainHeader) return;
    const i6 = y6(this.collapsibleMainHeader), s11 = y6(this.el);
    i6 && s11 && (g5(i6, false), x4(i6.el, 0), this.intersectionObserver = new IntersectionObserver(((e5) => {
      ((e6, t10, n9, a8) => {
        Y((() => {
          const o8 = a8.scrollTop;
          ((e7, o9, t11) => {
            if (!e7[0].isIntersecting) return;
            const n10 = e7[0].intersectionRatio > 0.9 || t11 <= 0 ? 0 : 100 * (1 - e7[0].intersectionRatio) / 75;
            x4(o9.el, 1 === n10 ? void 0 : n10);
          })(e6, t10, o8);
          const i7 = e6[0], s12 = i7.intersectionRect, r17 = s12.width * s12.height, l11 = 0 === r17 && 0 == i7.rootBounds.width * i7.rootBounds.height, d10 = Math.abs(s12.left - i7.boundingClientRect.left), c11 = Math.abs(s12.right - i7.boundingClientRect.right);
          l11 || r17 > 0 && (d10 >= 5 || c11 >= 5) || (i7.isIntersecting ? (g5(t10, false), g5(n9)) : (0 === s12.x && 0 === s12.y || 0 !== s12.width && 0 !== s12.height) && o8 > 0 && (g5(t10), g5(n9, false), x4(t10.el)));
        }));
      })(e5, i6, s11, this.scrollEl);
    }), { root: t9, threshold: [0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] }), this.intersectionObserver.observe(s11.toolbars[s11.toolbars.length - 1].el), this.contentScrollCallback = () => {
      ((t10, n9, a8) => {
        J((() => {
          const e5 = h2(1, 1 + -t10.scrollTop / 500, 1.1);
          null === a8.querySelector("ion-refresher.refresher-native") && Y((() => {
            ((e6 = [], o8 = 1, t11 = false) => {
              e6.forEach(((e7) => {
                const n10 = e7.ionTitleEl, a9 = e7.innerTitleEl;
                n10 && "large" === n10.size && (a9.style.transition = t11 ? "all 0.2s ease-in-out" : "", a9.style.transform = `scale3d(${o8}, ${o8}, 1)`);
              }));
            })(n9.toolbars, e5);
          }));
        }));
      })(this.scrollEl, s11, t9);
    }, this.scrollEl.addEventListener("scroll", this.contentScrollCallback), Y((() => {
      void 0 !== this.collapsibleMainHeader && this.collapsibleMainHeader.classList.add("header-collapse-main");
    })));
  }
  render() {
    const { translucent: e5, inheritedAttributes: o8 } = this, t9 = P(this), n8 = this.collapse || "none", s11 = "condense" === n8, r17 = /* @__PURE__ */ ((e6, o9, t10) => e6 || o9 && "md" === t10 ? u7 : f6)(n5("ion-menu", this.el), s11, t9);
    return Rt(_t, __spreadValues({ key: "863c4568cd7b8c0ec55109f193bbbaed68a1346e", role: r17, class: { [t9]: true, [`header-${t9}`]: true, "header-translucent": this.translucent, [`header-collapse-${n8}`]: true, [`header-translucent-${t9}`]: this.translucent } }, o8), "ios" === t9 && e5 && Rt("div", { key: "25c3bdce328b0b35607d154c8b8374679313d881", class: "header-background" }), Rt("slot", { key: "b44fab0a9be7920b9650da26117c783e751e1702" }));
  }
  get el() {
    return this;
  }
  static get style() {
    return { ios: "ion-header{display:block;position:relative;-ms-flex-order:-1;order:-1;width:100%;z-index:10}ion-header ion-toolbar:first-of-type{padding-top:var(--ion-safe-area-top, 0)}.header-ios ion-toolbar:last-of-type{--border-width:0 0 0.55px}@supports ((-webkit-backdrop-filter: blur(0)) or (backdrop-filter: blur(0))){.header-background{left:0;right:0;top:0;bottom:0;position:absolute;-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px)}.header-translucent-ios ion-toolbar{--opacity:.8}.header-collapse-condense-inactive .header-background{-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}}.header-ios.ion-no-border ion-toolbar:last-of-type{--border-width:0}.header-collapse-fade ion-toolbar{--opacity-scale:inherit}.header-collapse-fade.header-transitioning ion-toolbar{--background:transparent;--border-style:none}.header-collapse-condense{z-index:9}.header-collapse-condense ion-toolbar{position:-webkit-sticky;position:sticky;top:0}.header-collapse-condense ion-toolbar:first-of-type{padding-top:0px;z-index:1}.header-collapse-condense ion-toolbar{z-index:0}.header-collapse-condense ion-toolbar:last-of-type{--border-width:0px}.header-collapse-condense ion-toolbar ion-searchbar{padding-top:0px;padding-bottom:13px}.header-collapse-main{--opacity-scale:1}.header-collapse-main ion-toolbar{--opacity-scale:inherit}.header-collapse-main ion-toolbar.in-toolbar ion-title,.header-collapse-main ion-toolbar.in-toolbar ion-buttons{-webkit-transition:all 0.2s ease-in-out;transition:all 0.2s ease-in-out}.header-collapse-condense ion-toolbar,.header-collapse-condense-inactive.header-transitioning:not(.header-collapse-condense) ion-toolbar{--background:var(--ion-background-color, #fff)}.header-collapse-condense-inactive.header-transitioning:not(.header-collapse-condense) ion-toolbar{--border-style:none;--opacity-scale:1}.header-collapse-condense-inactive:not(.header-collapse-condense) ion-toolbar.in-toolbar ion-title,.header-collapse-condense-inactive:not(.header-collapse-condense) ion-toolbar.in-toolbar ion-buttons.buttons-collapse{opacity:0;pointer-events:none}.header-collapse-condense-inactive.header-collapse-condense ion-toolbar.in-toolbar ion-title,.header-collapse-condense-inactive.header-collapse-condense ion-toolbar.in-toolbar ion-buttons.buttons-collapse{visibility:hidden}ion-header.header-ios:not(.header-collapse-main):has(~ion-content ion-header.header-ios[collapse=condense],~ion-content ion-header.header-ios.header-collapse-condense){opacity:0}", md: "ion-header{display:block;position:relative;-ms-flex-order:-1;order:-1;width:100%;z-index:10}ion-header ion-toolbar:first-of-type{padding-top:var(--ion-safe-area-top, 0)}.header-md{-webkit-box-shadow:0 2px 4px -1px rgba(0, 0, 0, 0.2), 0 4px 5px 0 rgba(0, 0, 0, 0.14), 0 1px 10px 0 rgba(0, 0, 0, 0.12);box-shadow:0 2px 4px -1px rgba(0, 0, 0, 0.2), 0 4px 5px 0 rgba(0, 0, 0, 0.14), 0 1px 10px 0 rgba(0, 0, 0, 0.12)}.header-md.header-collapse-condense{display:none}.header-md.ion-no-border{-webkit-box-shadow:none;box-shadow:none}" };
  }
}, [292, "ion-header", { collapse: [1], translucent: [4] }]);
function w5() {
  "undefined" != typeof customElements && ["ion-header"].forEach(((e5) => {
    "ion-header" === e5 && (customElements.get(re(e5)) || customElements.define(re(e5), v7));
  }));
}

// node_modules/@ionic/core/components/ion-header.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var t6 = w5;

// node_modules/@ionic/angular/dist/standalone/directives/ion-header.js
var IonHeader = class IonHeader2 {
  z;
  el;
  constructor(c11, r17, z4) {
    this.z = z4;
    c11.detach();
    this.el = r17.nativeElement;
  }
  /** @nocollapse */
  static \u0275fac = function IonHeader_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || IonHeader2)(\u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(NgZone));
  };
  /** @nocollapse */
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: IonHeader2,
      selectors: [["ion-header"]],
      inputs: {
        collapse: "collapse",
        mode: "mode",
        translucent: "translucent"
      },
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IonHeader_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2
    });
  })();
};
IonHeader = __decorate([
  ProxyCmp({
    defineCustomElementFn: t6,
    inputs: ["collapse", "mode", "translucent"]
  })
], IonHeader);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonHeader, [{
    type: Component,
    args: [{
      selector: "ion-header",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: "<ng-content></ng-content>",
      // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
      inputs: ["collapse", "mode", "translucent"]
    }]
  }], () => [{ type: ChangeDetectorRef }, { type: ElementRef }, { type: NgZone }], null);
})();

// node_modules/@ionic/core/components/p-zY1uGLy0.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var v8 = "ion-checkbox, ion-radio, ion-toggle";
var x5 = Kn(class extends A {
  constructor(t9) {
    super(), false !== t9 && this.__registerHost(), this.__attachShadow(), this.labelColorStyles = {}, this.itemStyles = /* @__PURE__ */ new Map(), this.didLoad = false, this.multipleInputs = false, this.focusable = true, this.isInteractive = false, this.hasSlottedIndicatorControl = false, this.button = false, this.detailIcon = w4, this.disabled = false, this.routerDirection = "forward", this.type = "button", this.updateInteractivityOnSlotChange = () => {
      this.setIsInteractive(), this.setMultipleInputs(), this.setHasSlottedIndicatorControl();
    };
  }
  buttonChanged() {
    this.focusable = this.isFocusable(), this.ariaController?.refresh(), this.tabindexController?.refresh();
  }
  hrefChanged() {
    this.ariaController?.refresh(), this.tabindexController?.refresh();
  }
  labelColorChanged(t9) {
    const { color: i6 } = this;
    void 0 === i6 && (this.labelColorStyles = t9.detail);
  }
  itemStyle(t9) {
    t9.stopPropagation();
    const i6 = t9.target.tagName, e5 = t9.detail, n8 = {}, r17 = this.itemStyles.get(i6) || {};
    let a7 = false;
    Object.keys(e5).forEach(((t10) => {
      if (e5[t10]) {
        const i7 = `item-${t10}`;
        r17[i7] || (a7 = true), n8[i7] = true;
      }
    })), a7 || Object.keys(n8).length === Object.keys(r17).length || (a7 = true), a7 && (this.itemStyles.set(i6, n8), Vn(this));
  }
  connectedCallback() {
    this.hasStartEl(), this.didLoad && (this.watchForIndicatorControls(), this.updateInteractivityOnSlotChange()), this.ariaController?.init(), this.tabindexController?.init();
  }
  componentWillLoad() {
    this.ariaController = r10(this.el, ["aria-label"], (() => Vn(this)), [], void 0, (() => !this.isClickable())), this.tabindexController = i4(this.el, (() => Vn(this)), (() => this.isClickable()));
  }
  componentDidLoad() {
    f((() => {
      this.setMultipleInputs(), this.setIsInteractive(), this.setHasSlottedIndicatorControl(), this.focusable = this.isFocusable();
    })), this.watchForIndicatorControls(), this.didLoad = true;
  }
  disconnectedCallback() {
    this.indicatorControlObserver && (this.indicatorControlObserver.disconnect(), this.indicatorControlObserver = void 0), this.ariaController?.destroy(), this.tabindexController?.destroy();
  }
  totalNestedInputs() {
    return { covers: this.el.querySelectorAll("ion-checkbox, ion-datetime, ion-select, ion-radio"), inputs: this.el.querySelectorAll("ion-input, ion-range, ion-searchbar, ion-segment, ion-textarea, ion-toggle"), clickables: this.el.querySelectorAll("ion-router-link, ion-button, a, button") };
  }
  setMultipleInputs() {
    const { covers: t9, inputs: i6, clickables: o8 } = this.totalNestedInputs();
    this.multipleInputs = t9.length + i6.length > 1 || t9.length + o8.length > 1 || t9.length > 0 && this.isClickable();
  }
  setIsInteractive() {
    const { covers: t9, inputs: i6, clickables: o8 } = this.totalNestedInputs();
    this.isInteractive = t9.length > 0 || i6.length > 0 || o8.length > 0;
  }
  watchForIndicatorControls() {
    "undefined" != typeof MutationObserver && (this.indicatorControlObserver?.disconnect(), this.indicatorControlObserver = new MutationObserver(((t9) => {
      t9.some(k4) && this.updateInteractivityOnSlotChange();
    })), this.indicatorControlObserver.observe(this.el, { childList: true, subtree: true }));
  }
  setHasSlottedIndicatorControl() {
    const t9 = this.el.querySelectorAll(v8);
    this.hasSlottedIndicatorControl = Array.from(t9).some(((t10) => {
      let i6 = t10;
      for (; null !== i6 && i6.parentElement !== this.el; ) i6 = i6.parentElement;
      return null !== i6 && !i6.getAttribute("slot");
    }));
  }
  hasCover() {
    return 1 === this.el.querySelectorAll("ion-checkbox, ion-datetime, ion-select, ion-radio").length && !this.multipleInputs;
  }
  isClickable() {
    return void 0 !== this.href || this.button;
  }
  canActivate() {
    return this.isClickable() || this.hasCover();
  }
  isFocusable() {
    const t9 = this.el.querySelector(".ion-focusable");
    return this.canActivate() || null !== t9;
  }
  hasStartEl() {
    null !== this.el.querySelector('[slot="start"]') && this.el.classList.add("item-has-start-slot");
  }
  getFirstInteractive() {
    return this.el.querySelectorAll("ion-toggle:not([disabled]), ion-checkbox:not([disabled]), ion-radio:not([disabled]), ion-select:not([disabled]), ion-input:not([disabled]), ion-textarea:not([disabled])")[0];
  }
  render() {
    const { detail: t9, detailIcon: i6, download: o8, labelColorStyles: r17, lines: a7, disabled: s11, href: d10, rel: b6, target: f7, routerAnimation: v9, routerDirection: x6, multipleInputs: u9, el: k5 } = this, w7 = this.ariaController?.attributes ?? {}, y7 = {}, z4 = P(this), C3 = this.isClickable(), j4 = this.canActivate(), I5 = C3 ? void 0 === d10 ? "button" : "a" : "div", S3 = this.tabindexController?.attributes ?? {}, E4 = "button" === I5 ? { type: this.type } : { download: o8, href: d10, rel: b6, target: f7 };
    let A4 = {};
    const O3 = this.getFirstInteractive();
    (C3 || void 0 !== O3 && !u9) && (A4 = { onClick: (t10) => {
      if (C3 && l6(d10, t10, x6, v9), void 0 !== O3 && !u9) {
        const i7 = t10.composedPath();
        t10.isTrusted && this.el.shadowRoot.contains(i7[0]) && ("ION-INPUT" !== O3.tagName && "ION-TEXTAREA" !== O3.tagName || O3.setFocus(), O3.click(), t10.stopImmediatePropagation());
      }
    } });
    const N2 = void 0 !== t9 ? t9 : "ios" === z4 && C3;
    this.itemStyles.forEach(((t10) => {
      Object.assign(y7, t10);
    }));
    const D2 = s11 || y7["item-interactive-disabled"] ? "true" : null, M5 = n5("ion-list", this.el) && !n5("ion-radio-group", this.el), T3 = void 0 !== O3 && !["ION-INPUT", "ION-TEXTAREA"].includes(O3.tagName), F3 = this.hasSlottedIndicatorControl && (u9 || this.isClickable());
    return Rt(_t, { key: "e8be61378dab8d820347ac4f219489cbf0bd7e5f", "aria-disabled": D2, class: __spreadValues(__spreadValues(__spreadValues({}, y7), r17), o6(this.color, { item: true, [z4]: true, "item-lines-default": void 0 === a7, [`item-lines-${a7}`]: void 0 !== a7, "item-control-needs-pointer-cursor": T3, "item-disabled": s11, "in-list": M5, "item-multiple-inputs": this.multipleInputs, "item-focus-indicator-room": F3, "ion-activatable": j4, "ion-focusable": this.focusable, "item-rtl": r2(k5) })), role: M5 ? "listitem" : null }, Rt(I5, __spreadValues(__spreadProps(__spreadValues(__spreadValues(__spreadValues({ key: "1b5005c47148c9f7ee3f4384d34d057910e85dae" }, E4), w7), S3), { class: "item-native", part: "native", disabled: s11 }), A4), Rt("slot", { key: "9917645d5f076e8c6d7dbdaf4193dc64d3873085", name: "start", onSlotchange: this.updateInteractivityOnSlotChange }), Rt("div", { key: "a21d0be749bc43ef5d6b50ee4b1e03ffbd2482ff", class: "item-inner", part: "inner" }, Rt("div", { key: "d19000c29155d55671ec5b6d454b9b34eaf6bc7e", class: "input-wrapper", part: "container" }, Rt("slot", { key: "2b85207ab5b96d5f19831f09e6e406c6b18a7ca9", onSlotchange: this.updateInteractivityOnSlotChange })), Rt("slot", { key: "f5520a2b5e5286547c0eb6a0e972fc63d4abb43e", name: "end", onSlotchange: this.updateInteractivityOnSlotChange }), N2 && Rt("ion-icon", { key: "b75c325f6c97b0fbaa3856c0ab29bc6c0688cf67", icon: i6, lazy: false, class: "item-detail-icon", part: "detail-icon", "aria-hidden": "true", "flip-rtl": i6 === w4 })), j4 && "md" === z4 && Rt("ion-ripple-effect", { key: "f289073ea1e162fa7403eaaf679ec7894f7b2ebd" })));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { button: [{ buttonChanged: 0 }], href: [{ hrefChanged: 0 }] };
  }
  static get style() {
    return { ios: ':host{--border-radius:0px;--border-width:0px;--border-style:solid;--padding-top:0px;--padding-bottom:0px;--padding-end:0px;--padding-start:0px;--inner-border-width:0px;--inner-padding-top:0px;--inner-padding-bottom:0px;--inner-padding-start:0px;--inner-padding-end:0px;--inner-box-shadow:none;--detail-icon-color:initial;--detail-icon-font-size:1.25em;--detail-icon-opacity:0.25;--color-activated:var(--color);--color-focused:var(--color);--color-hover:var(--color);--ripple-color:currentColor;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;display:block;position:relative;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;outline:none;color:var(--color);font-family:var(--ion-font-family, inherit);text-align:initial;text-decoration:none;overflow:hidden;-webkit-box-sizing:border-box;box-sizing:border-box}:host(.ion-color) .item-native{background:var(--ion-color-base);color:var(--ion-color-contrast)}:host(.ion-color) .item-native,:host(.ion-color) .item-inner{border-color:var(--ion-color-shade)}:host(.ion-activated) .item-native{color:var(--color-activated)}:host(.ion-activated) .item-native::after{background:var(--background-activated);opacity:var(--background-activated-opacity)}:host(.ion-color.ion-activated) .item-native{color:var(--ion-color-contrast)}:host(.ion-focused) .item-native{color:var(--color-focused)}:host(.ion-focused) .item-native::after{background:var(--background-focused);opacity:var(--background-focused-opacity)}:host(.ion-color.ion-focused) .item-native{color:var(--ion-color-contrast)}:host(.ion-color.ion-focused) .item-native::after{background:var(--ion-color-contrast)}@media (any-hover: hover){:host(.ion-activatable:not(.ion-focused):hover) .item-native{color:var(--color-hover)}:host(.ion-activatable:not(.ion-focused):hover) .item-native::after{background:var(--background-hover);opacity:var(--background-hover-opacity)}:host(.ion-color.ion-activatable:not(.ion-focused):hover) .item-native{color:var(--ion-color-contrast)}:host(.ion-color.ion-activatable:not(.ion-focused):hover) .item-native::after{background:var(--ion-color-contrast)}}:host(.item-control-needs-pointer-cursor){cursor:pointer}:host(.item-interactive-disabled:not(.item-multiple-inputs)){cursor:default;pointer-events:none}:host(.item-disabled){cursor:default;opacity:0.3;pointer-events:none}.item-native{border-radius:var(--border-radius);margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);font-family:inherit;font-size:inherit;font-style:inherit;font-weight:inherit;letter-spacing:inherit;text-decoration:inherit;text-indent:inherit;text-overflow:inherit;text-transform:inherit;text-align:inherit;white-space:inherit;color:inherit;padding-right:var(--padding-end);padding-left:calc(var(--padding-start) + var(--ion-safe-area-left, 0px));display:-ms-flexbox;display:flex;position:relative;-ms-flex-align:inherit;align-items:inherit;-ms-flex-pack:inherit;justify-content:inherit;width:100%;min-height:var(--min-height);-webkit-transition:var(--transition);transition:var(--transition);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);outline:none;background:var(--background);overflow:inherit;z-index:1;-webkit-box-sizing:border-box;box-sizing:border-box}@supports not selector(:dir(rtl)){:host-context([dir=rtl]) .item-native{padding-right:calc(var(--padding-start) + var(--ion-safe-area-right, 0px));padding-left:var(--padding-end)}}[dir=rtl] .item-native{padding-right:calc(var(--padding-start) + var(--ion-safe-area-right, 0px));padding-left:var(--padding-end)}@supports selector(:dir(rtl)){.item-native:dir(rtl){padding-right:calc(var(--padding-start) + var(--ion-safe-area-right, 0px));padding-left:var(--padding-end)}}.item-native::-moz-focus-inner{border:0}.item-native::after{left:0;right:0;top:0;bottom:0;position:absolute;content:"";opacity:0;-webkit-transition:var(--transition);transition:var(--transition);z-index:-1}button,a{cursor:pointer;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;-webkit-user-drag:none}.item-inner{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-top:var(--inner-padding-top);padding-bottom:var(--inner-padding-bottom);padding-right:calc(var(--ion-safe-area-right, 0px) + var(--inner-padding-end));padding-left:var(--inner-padding-start);display:-ms-flexbox;display:flex;position:relative;-ms-flex:1;flex:1;-ms-flex-direction:inherit;flex-direction:inherit;-ms-flex-align:inherit;align-items:inherit;-ms-flex-item-align:stretch;align-self:stretch;min-height:inherit;border-width:var(--inner-border-width);border-style:var(--border-style);border-color:var(--border-color);-webkit-box-shadow:var(--inner-box-shadow);box-shadow:var(--inner-box-shadow);overflow:inherit;-webkit-box-sizing:border-box;box-sizing:border-box}@supports not selector(:dir(rtl)){:host-context([dir=rtl]) .item-inner{padding-right:var(--inner-padding-start);padding-left:calc(var(--ion-safe-area-left, 0px) + var(--inner-padding-end))}}[dir=rtl] .item-inner{padding-right:var(--inner-padding-start);padding-left:calc(var(--ion-safe-area-left, 0px) + var(--inner-padding-end))}@supports selector(:dir(rtl)){.item-inner:dir(rtl){padding-right:var(--inner-padding-start);padding-left:calc(var(--ion-safe-area-left, 0px) + var(--inner-padding-end))}}.item-detail-icon{-webkit-margin-start:calc(var(--inner-padding-end) / 2);margin-inline-start:calc(var(--inner-padding-end) / 2);-webkit-margin-end:-6px;margin-inline-end:-6px;color:var(--detail-icon-color);font-size:var(--detail-icon-font-size);opacity:var(--detail-icon-opacity)}::slotted(ion-icon){font-size:1.6em}::slotted(ion-button){--margin-top:0;--margin-bottom:0;--margin-start:0;--margin-end:0;z-index:1}::slotted(ion-label:not([slot=end])){-ms-flex:1;flex:1;width:-webkit-min-content;width:-moz-min-content;width:min-content;max-width:100%}:host(.item-input){-ms-flex-align:center;align-items:center}.input-wrapper{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:inherit;flex-direction:inherit;-ms-flex-align:inherit;align-items:inherit;-ms-flex-item-align:stretch;align-self:stretch;text-overflow:ellipsis;overflow:inherit;-webkit-box-sizing:border-box;box-sizing:border-box}:host(.item-label-stacked),:host(.item-label-floating){-ms-flex-align:start;align-items:start}:host(.item-label-stacked) .input-wrapper,:host(.item-label-floating) .input-wrapper{-ms-flex:1;flex:1;-ms-flex-direction:column;flex-direction:column}:host(.item-focus-indicator-room) .input-wrapper{-webkit-margin-start:-12px;margin-inline-start:-12px;-webkit-margin-end:-12px;margin-inline-end:-12px;-webkit-padding-start:12px;padding-inline-start:12px;-webkit-padding-end:12px;padding-inline-end:12px}:host(.item-multiple-inputs) ::slotted(ion-checkbox),:host(.item-multiple-inputs) ::slotted(ion-datetime),:host(.item-multiple-inputs) ::slotted(ion-radio){position:relative}:host(.item-textarea){-ms-flex-align:stretch;align-items:stretch}::slotted(ion-reorder[slot]){margin-top:0;margin-bottom:0}ion-ripple-effect{color:var(--ripple-color)}:host{--min-height:44px;--transition:background-color 200ms linear, opacity 200ms linear;--padding-start:16px;--inner-padding-end:16px;--inner-border-width:0px 0px 0.55px 0px;--background:var(--ion-item-background, var(--ion-background-color, #fff));--background-activated:var(--ion-text-color, #000);--background-focused:var(--ion-text-color, #000);--background-hover:currentColor;--background-activated-opacity:.12;--background-focused-opacity:.15;--background-hover-opacity:.04;--border-color:var(--ion-item-border-color, var(--ion-border-color, var(--ion-color-step-250, var(--ion-background-color-step-250, #c8c7cc))));--color:var(--ion-item-color, var(--ion-text-color, #000));font-size:1rem}:host(.ion-activated){--transition:none}:host(.ion-color.ion-focused) .item-native::after{background:#000;opacity:0.15}:host(.ion-color.ion-activated) .item-native::after{background:#000;opacity:0.12}:host(.item-lines-full){--border-width:0px 0px 0.55px 0px}:host(.item-lines-inset){--inner-border-width:0px 0px 0.55px 0px}:host(.item-lines-inset),:host(.item-lines-none){--border-width:0px}:host(.item-lines-full),:host(.item-lines-none){--inner-border-width:0px}::slotted([slot=start]){-webkit-margin-start:0;margin-inline-start:0;-webkit-margin-end:16px;margin-inline-end:16px;margin-top:2px;margin-bottom:2px}::slotted(ion-icon[slot=start]),::slotted(ion-icon[slot=end]){margin-top:7px;margin-bottom:7px}::slotted(ion-toggle[slot=start]),::slotted(ion-toggle[slot=end]){margin-left:0;margin-right:0;margin-top:0;margin-bottom:0}:host(.item-label-stacked) ::slotted([slot=end]),:host(.item-label-floating) ::slotted([slot=end]){margin-top:7px;margin-bottom:7px}::slotted(.button-small){--padding-top:1px;--padding-bottom:1px;--padding-start:.5em;--padding-end:.5em;min-height:24px;font-size:0.8125rem}::slotted(ion-avatar){width:36px;height:36px}::slotted(ion-thumbnail){--size:56px}::slotted(ion-avatar[slot=end]),::slotted(ion-thumbnail[slot=end]){-webkit-margin-start:8px;margin-inline-start:8px;-webkit-margin-end:8px;margin-inline-end:8px;margin-top:8px;margin-bottom:8px}:host(.item-radio) ::slotted(ion-label),:host(.item-toggle) ::slotted(ion-label){-webkit-margin-start:0px;margin-inline-start:0px}::slotted(ion-label){-webkit-margin-start:0;margin-inline-start:0;-webkit-margin-end:8px;margin-inline-end:8px;margin-top:10px;margin-bottom:10px}:host(.item-label-floating),:host(.item-label-stacked){--min-height:68px}', md: ':host{--border-radius:0px;--border-width:0px;--border-style:solid;--padding-top:0px;--padding-bottom:0px;--padding-end:0px;--padding-start:0px;--inner-border-width:0px;--inner-padding-top:0px;--inner-padding-bottom:0px;--inner-padding-start:0px;--inner-padding-end:0px;--inner-box-shadow:none;--detail-icon-color:initial;--detail-icon-font-size:1.25em;--detail-icon-opacity:0.25;--color-activated:var(--color);--color-focused:var(--color);--color-hover:var(--color);--ripple-color:currentColor;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;display:block;position:relative;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;outline:none;color:var(--color);font-family:var(--ion-font-family, inherit);text-align:initial;text-decoration:none;overflow:hidden;-webkit-box-sizing:border-box;box-sizing:border-box}:host(.ion-color) .item-native{background:var(--ion-color-base);color:var(--ion-color-contrast)}:host(.ion-color) .item-native,:host(.ion-color) .item-inner{border-color:var(--ion-color-shade)}:host(.ion-activated) .item-native{color:var(--color-activated)}:host(.ion-activated) .item-native::after{background:var(--background-activated);opacity:var(--background-activated-opacity)}:host(.ion-color.ion-activated) .item-native{color:var(--ion-color-contrast)}:host(.ion-focused) .item-native{color:var(--color-focused)}:host(.ion-focused) .item-native::after{background:var(--background-focused);opacity:var(--background-focused-opacity)}:host(.ion-color.ion-focused) .item-native{color:var(--ion-color-contrast)}:host(.ion-color.ion-focused) .item-native::after{background:var(--ion-color-contrast)}@media (any-hover: hover){:host(.ion-activatable:not(.ion-focused):hover) .item-native{color:var(--color-hover)}:host(.ion-activatable:not(.ion-focused):hover) .item-native::after{background:var(--background-hover);opacity:var(--background-hover-opacity)}:host(.ion-color.ion-activatable:not(.ion-focused):hover) .item-native{color:var(--ion-color-contrast)}:host(.ion-color.ion-activatable:not(.ion-focused):hover) .item-native::after{background:var(--ion-color-contrast)}}:host(.item-control-needs-pointer-cursor){cursor:pointer}:host(.item-interactive-disabled:not(.item-multiple-inputs)){cursor:default;pointer-events:none}:host(.item-disabled){cursor:default;opacity:0.3;pointer-events:none}.item-native{border-radius:var(--border-radius);margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);font-family:inherit;font-size:inherit;font-style:inherit;font-weight:inherit;letter-spacing:inherit;text-decoration:inherit;text-indent:inherit;text-overflow:inherit;text-transform:inherit;text-align:inherit;white-space:inherit;color:inherit;padding-right:var(--padding-end);padding-left:calc(var(--padding-start) + var(--ion-safe-area-left, 0px));display:-ms-flexbox;display:flex;position:relative;-ms-flex-align:inherit;align-items:inherit;-ms-flex-pack:inherit;justify-content:inherit;width:100%;min-height:var(--min-height);-webkit-transition:var(--transition);transition:var(--transition);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);outline:none;background:var(--background);overflow:inherit;z-index:1;-webkit-box-sizing:border-box;box-sizing:border-box}@supports not selector(:dir(rtl)){:host-context([dir=rtl]) .item-native{padding-right:calc(var(--padding-start) + var(--ion-safe-area-right, 0px));padding-left:var(--padding-end)}}[dir=rtl] .item-native{padding-right:calc(var(--padding-start) + var(--ion-safe-area-right, 0px));padding-left:var(--padding-end)}@supports selector(:dir(rtl)){.item-native:dir(rtl){padding-right:calc(var(--padding-start) + var(--ion-safe-area-right, 0px));padding-left:var(--padding-end)}}.item-native::-moz-focus-inner{border:0}.item-native::after{left:0;right:0;top:0;bottom:0;position:absolute;content:"";opacity:0;-webkit-transition:var(--transition);transition:var(--transition);z-index:-1}button,a{cursor:pointer;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;-webkit-user-drag:none}.item-inner{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-top:var(--inner-padding-top);padding-bottom:var(--inner-padding-bottom);padding-right:calc(var(--ion-safe-area-right, 0px) + var(--inner-padding-end));padding-left:var(--inner-padding-start);display:-ms-flexbox;display:flex;position:relative;-ms-flex:1;flex:1;-ms-flex-direction:inherit;flex-direction:inherit;-ms-flex-align:inherit;align-items:inherit;-ms-flex-item-align:stretch;align-self:stretch;min-height:inherit;border-width:var(--inner-border-width);border-style:var(--border-style);border-color:var(--border-color);-webkit-box-shadow:var(--inner-box-shadow);box-shadow:var(--inner-box-shadow);overflow:inherit;-webkit-box-sizing:border-box;box-sizing:border-box}@supports not selector(:dir(rtl)){:host-context([dir=rtl]) .item-inner{padding-right:var(--inner-padding-start);padding-left:calc(var(--ion-safe-area-left, 0px) + var(--inner-padding-end))}}[dir=rtl] .item-inner{padding-right:var(--inner-padding-start);padding-left:calc(var(--ion-safe-area-left, 0px) + var(--inner-padding-end))}@supports selector(:dir(rtl)){.item-inner:dir(rtl){padding-right:var(--inner-padding-start);padding-left:calc(var(--ion-safe-area-left, 0px) + var(--inner-padding-end))}}.item-detail-icon{-webkit-margin-start:calc(var(--inner-padding-end) / 2);margin-inline-start:calc(var(--inner-padding-end) / 2);-webkit-margin-end:-6px;margin-inline-end:-6px;color:var(--detail-icon-color);font-size:var(--detail-icon-font-size);opacity:var(--detail-icon-opacity)}::slotted(ion-icon){font-size:1.6em}::slotted(ion-button){--margin-top:0;--margin-bottom:0;--margin-start:0;--margin-end:0;z-index:1}::slotted(ion-label:not([slot=end])){-ms-flex:1;flex:1;width:-webkit-min-content;width:-moz-min-content;width:min-content;max-width:100%}:host(.item-input){-ms-flex-align:center;align-items:center}.input-wrapper{display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-direction:inherit;flex-direction:inherit;-ms-flex-align:inherit;align-items:inherit;-ms-flex-item-align:stretch;align-self:stretch;text-overflow:ellipsis;overflow:inherit;-webkit-box-sizing:border-box;box-sizing:border-box}:host(.item-label-stacked),:host(.item-label-floating){-ms-flex-align:start;align-items:start}:host(.item-label-stacked) .input-wrapper,:host(.item-label-floating) .input-wrapper{-ms-flex:1;flex:1;-ms-flex-direction:column;flex-direction:column}:host(.item-focus-indicator-room) .input-wrapper{-webkit-margin-start:-12px;margin-inline-start:-12px;-webkit-margin-end:-12px;margin-inline-end:-12px;-webkit-padding-start:12px;padding-inline-start:12px;-webkit-padding-end:12px;padding-inline-end:12px}:host(.item-multiple-inputs) ::slotted(ion-checkbox),:host(.item-multiple-inputs) ::slotted(ion-datetime),:host(.item-multiple-inputs) ::slotted(ion-radio){position:relative}:host(.item-textarea){-ms-flex-align:stretch;align-items:stretch}::slotted(ion-reorder[slot]){margin-top:0;margin-bottom:0}ion-ripple-effect{color:var(--ripple-color)}:host{--min-height:48px;--background:var(--ion-item-background, var(--ion-background-color, #fff));--background-activated:transparent;--background-focused:currentColor;--background-hover:currentColor;--background-activated-opacity:0;--background-focused-opacity:.12;--background-hover-opacity:.04;--border-color:var(--ion-item-border-color, var(--ion-border-color, var(--ion-color-step-150, var(--ion-background-color-step-150, rgba(0, 0, 0, 0.13)))));--color:var(--ion-item-color, var(--ion-text-color, #000));--transition:opacity 15ms linear, background-color 15ms linear;--padding-start:16px;--inner-padding-end:16px;--inner-border-width:0 0 1px 0;font-size:1rem;font-weight:normal;text-transform:none}:host(.ion-color.ion-activated) .item-native::after{background:transparent}:host(.item-interactive){--border-width:0 0 1px 0;--inner-border-width:0}:host(.item-lines-full){--border-width:0 0 1px 0}:host(.item-lines-inset){--inner-border-width:0 0 1px 0}:host(.item-lines-inset),:host(.item-lines-none){--border-width:0}:host(.item-lines-full),:host(.item-lines-none){--inner-border-width:0}:host(.item-multi-line) ::slotted([slot=start]),:host(.item-multi-line) ::slotted([slot=end]){margin-top:16px;margin-bottom:16px;-ms-flex-item-align:start;align-self:flex-start}::slotted([slot=start]){-webkit-margin-end:16px;margin-inline-end:16px}::slotted([slot=end]){-webkit-margin-start:16px;margin-inline-start:16px}::slotted(ion-icon){color:rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.54);font-size:1.5em}:host(.ion-color) ::slotted(ion-icon){color:var(--ion-color-contrast)}::slotted(ion-icon[slot]){margin-top:12px;margin-bottom:12px}::slotted(ion-icon[slot=start]){-webkit-margin-end:32px;margin-inline-end:32px}::slotted(ion-icon[slot=end]){-webkit-margin-start:16px;margin-inline-start:16px}::slotted(ion-toggle[slot=start]),::slotted(ion-toggle[slot=end]){margin-left:0;margin-right:0;margin-top:0;margin-bottom:0}::slotted(ion-note){margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;-ms-flex-item-align:start;align-self:flex-start;font-size:0.6875rem}::slotted(ion-note[slot]){padding-left:0;padding-right:0;padding-top:18px;padding-bottom:10px}::slotted(ion-avatar){width:40px;height:40px}::slotted(ion-thumbnail){--size:56px}::slotted(ion-avatar),::slotted(ion-thumbnail){margin-top:8px;margin-bottom:8px}::slotted(ion-avatar[slot=start]),::slotted(ion-thumbnail[slot=start]){-webkit-margin-end:16px;margin-inline-end:16px}::slotted(ion-avatar[slot=end]),::slotted(ion-thumbnail[slot=end]){-webkit-margin-start:16px;margin-inline-start:16px}::slotted(ion-label){margin-left:0;margin-right:0;margin-top:10px;margin-bottom:10px}:host(.item-label-stacked) ::slotted([slot=end]),:host(.item-label-floating) ::slotted([slot=end]){margin-top:7px;margin-bottom:7px}:host(.item-toggle) ::slotted(ion-label),:host(.item-radio) ::slotted(ion-label){-webkit-margin-start:0;margin-inline-start:0}::slotted(.button-small){--padding-top:2px;--padding-bottom:2px;--padding-start:.6em;--padding-end:.6em;min-height:25px;font-size:0.75rem}:host(.item-label-floating),:host(.item-label-stacked){--min-height:55px}:host(.ion-focused:not(.ion-color)) ::slotted(.label-stacked),:host(.ion-focused:not(.ion-color)) ::slotted(.label-floating),:host(.item-has-focus:not(.ion-color)) ::slotted(.label-stacked),:host(.item-has-focus:not(.ion-color)) ::slotted(.label-floating){color:var(--ion-color-primary, #0054e9)}' };
  }
}, [289, "ion-item", { color: [513], button: [4], detail: [4], detailIcon: [1, "detail-icon"], disabled: [516], download: [1], href: [1], rel: [1], lines: [1], routerAnimation: [16], routerDirection: [1, "router-direction"], target: [1], type: [1], multipleInputs: [32], focusable: [32], isInteractive: [32], hasSlottedIndicatorControl: [32] }, [[0, "ionColor", "labelColorChanged"], [0, "ionStyle", "itemStyle"]], { button: [{ buttonChanged: 0 }], href: [{ hrefChanged: 0 }] }]);
var u8 = (t9) => {
  if (t9.nodeType !== Node.ELEMENT_NODE) return false;
  const i6 = t9;
  return i6.matches(v8) || null !== i6.querySelector(v8);
};
var k4 = (t9) => Array.from(t9.addedNodes).some(u8) || Array.from(t9.removedNodes).some(u8);
function w6() {
  "undefined" != typeof customElements && ["ion-item", "ion-icon", "ion-ripple-effect"].forEach(((t9) => {
    switch (t9) {
      case "ion-item":
        customElements.get(re(t9)) || customElements.define(re(t9), x5);
        break;
      case "ion-icon":
        customElements.get(re(t9)) || X4();
        break;
      case "ion-ripple-effect":
        customElements.get(re(t9)) || u6();
    }
  }));
}

// node_modules/@ionic/core/components/ion-item.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var r14 = w6;

// node_modules/@ionic/angular/dist/standalone/directives/ion-item.js
var IonItem = class IonItem2 {
  z;
  el;
  constructor(c11, r17, z4) {
    this.z = z4;
    c11.detach();
    this.el = r17.nativeElement;
  }
  /** @nocollapse */
  static \u0275fac = function IonItem_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || IonItem2)(\u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(NgZone));
  };
  /** @nocollapse */
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: IonItem2,
      selectors: [["ion-item"]],
      inputs: {
        button: "button",
        color: "color",
        detail: "detail",
        detailIcon: "detailIcon",
        disabled: "disabled",
        download: "download",
        href: "href",
        lines: "lines",
        mode: "mode",
        rel: "rel",
        routerAnimation: "routerAnimation",
        routerDirection: "routerDirection",
        target: "target",
        type: "type"
      },
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IonItem_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2
    });
  })();
};
IonItem = __decorate([
  ProxyCmp({
    defineCustomElementFn: r14,
    inputs: ["button", "color", "detail", "detailIcon", "disabled", "download", "href", "lines", "mode", "rel", "routerAnimation", "routerDirection", "target", "type"]
  })
], IonItem);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonItem, [{
    type: Component,
    args: [{
      selector: "ion-item",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: "<ng-content></ng-content>",
      // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
      inputs: ["button", "color", "detail", "detailIcon", "disabled", "download", "href", "lines", "mode", "rel", "routerAnimation", "routerDirection", "target", "type"]
    }]
  }], () => [{ type: ChangeDetectorRef }, { type: ElementRef }, { type: NgZone }], null);
})();

// node_modules/@ionic/core/components/p-DJztqcrH.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var n6 = (n8) => {
  const o8 = n8.classList.contains("ion-touched"), t9 = n8.classList.contains("ion-invalid");
  return o8 && t9;
};

// node_modules/@ionic/core/components/p-QFF8S5ej.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var d8 = Kn(class extends A {
  constructor(t9) {
    super(), false !== t9 && this.__registerHost(), this.__attachShadow(), this.ionStyle = nn(this, "ionStyle", 7);
  }
  sizeChanged() {
    this.emitStyle();
  }
  connectedCallback() {
    this.emitStyle();
  }
  emitStyle() {
    const t9 = this.getSize();
    this.ionStyle.emit({ [`title-${t9}`]: true });
  }
  getSize() {
    return void 0 !== this.size ? this.size : "default";
  }
  render() {
    const t9 = P(this), i6 = this.getSize();
    return Rt(_t, { key: "6cf9ee05e06ee7d455ea6ac862b3ad1585b972d7", class: o6(this.color, { [t9]: true, [`title-${i6}`]: true, "title-rtl": r2(this.el) }) }, Rt("div", { key: "82c876274616c3466c18bff2a6bf4303285146a8", class: "toolbar-title" }, Rt("slot", { key: "1006ef94f2694ff5d16f049ddaacd8e69ba4de12" })));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { size: [{ sizeChanged: 0 }] };
  }
  static get style() {
    return { ios: ":host{--color:initial;display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-align:center;align-items:center;-webkit-transform:translateZ(0);transform:translateZ(0);color:var(--color)}:host(.ion-color){color:var(--ion-color-base)}.toolbar-title{display:block;width:100%;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;pointer-events:auto}:host(.title-small) .toolbar-title{white-space:normal}:host{top:0;-webkit-padding-start:90px;padding-inline-start:90px;-webkit-padding-end:90px;padding-inline-end:90px;padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);position:absolute;width:100%;height:100%;-webkit-transform:translateZ(0);transform:translateZ(0);font-size:min(1.0625rem, 20.4px);font-weight:600;text-align:center;-webkit-box-sizing:border-box;box-sizing:border-box;pointer-events:none}:host{inset-inline-start:0}:host(.title-small){-webkit-padding-start:9px;padding-inline-start:9px;-webkit-padding-end:9px;padding-inline-end:9px;padding-top:6px;padding-bottom:16px;position:relative;font-size:min(0.8125rem, 23.4px);font-weight:normal}:host(.title-large){-webkit-padding-start:12px;padding-inline-start:12px;-webkit-padding-end:12px;padding-inline-end:12px;padding-top:2px;padding-bottom:4px;-webkit-transform-origin:left center;transform-origin:left center;position:static;-ms-flex-align:end;align-items:flex-end;min-width:100%;font-size:min(2.125rem, 61.2px);font-weight:700;text-align:start}:host(.title-large.title-rtl){-webkit-transform-origin:right center;transform-origin:right center}:host(.title-large.ion-cloned-element){--color:var(--ion-text-color, #000);font-family:var(--ion-font-family)}:host(.title-large) .toolbar-title{-webkit-transform-origin:inherit;transform-origin:inherit;width:auto}@supports not selector(:dir(rtl)){:host-context([dir=rtl]):host(.title-large) .toolbar-title,:host-context([dir=rtl]).title-large .toolbar-title{-webkit-transform-origin:calc(100% - inherit);transform-origin:calc(100% - inherit)}}@supports selector(:dir(rtl)){:host(.title-large:dir(rtl)) .toolbar-title{-webkit-transform-origin:calc(100% - inherit);transform-origin:calc(100% - inherit)}}", md: ":host{--color:initial;display:-ms-flexbox;display:flex;-ms-flex:1;flex:1;-ms-flex-align:center;align-items:center;-webkit-transform:translateZ(0);transform:translateZ(0);color:var(--color)}:host(.ion-color){color:var(--ion-color-base)}.toolbar-title{display:block;width:100%;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;pointer-events:auto}:host(.title-small) .toolbar-title{white-space:normal}:host{-webkit-padding-start:20px;padding-inline-start:20px;-webkit-padding-end:20px;padding-inline-end:20px;padding-top:0;padding-bottom:0;font-size:1.25rem;font-weight:500;letter-spacing:0.0125em}:host(.title-small){width:100%;height:100%;font-size:0.9375rem;font-weight:normal}" };
  }
}, [289, "ion-title", { color: [513], size: [1] }, void 0, { size: [{ sizeChanged: 0 }] }]);
function p7() {
  "undefined" != typeof customElements && ["ion-title"].forEach(((t9) => {
    "ion-title" === t9 && (customElements.get(re(t9)) || customElements.define(re(t9), d8));
  }));
}

// node_modules/@ionic/core/components/p-CqmHpRNu.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var l10 = Kn(class extends A {
  constructor(o8) {
    super(), false !== o8 && this.__registerHost(), this.__attachShadow(), this.childrenStyles = /* @__PURE__ */ new Map();
  }
  componentWillLoad() {
    const o8 = Array.from(this.el.querySelectorAll("ion-buttons")), t9 = o8.find(((o9) => "start" === o9.slot));
    t9 && t9.classList.add("buttons-first-slot");
    const r17 = o8.reverse(), e5 = r17.find(((o9) => "end" === o9.slot)) || r17.find(((o9) => "primary" === o9.slot)) || r17.find(((o9) => "secondary" === o9.slot));
    e5 && e5.classList.add("buttons-last-slot");
  }
  childrenStyle(o8) {
    o8.stopPropagation();
    const t9 = o8.target.tagName, e5 = o8.detail, a7 = {}, n8 = this.childrenStyles.get(t9) || {};
    let i6 = false;
    Object.keys(e5).forEach(((o9) => {
      const t10 = `toolbar-${o9}`, r17 = e5[o9];
      r17 !== n8[t10] && (i6 = true), r17 && (a7[t10] = true);
    })), i6 && (this.childrenStyles.set(t9, a7), Vn(this));
  }
  render() {
    const o8 = P(this), t9 = {};
    return this.childrenStyles.forEach(((o9) => {
      Object.assign(t9, o9);
    })), Rt(_t, { key: "e4d089de5c5b16f34fda10f3fe00054aa38bbc7f", class: __spreadValues(__spreadValues({}, t9), o6(this.color, { [o8]: true, "in-toolbar": n5("ion-toolbar", this.el) })) }, Rt("div", { key: "6463fdec00f2c50fa8691ceed3213157b275f398", class: "toolbar-background", part: "background" }), Rt("div", { key: "ffcd3cf5ba187dfff98cb01101cb1dae93d0e057", class: "toolbar-container", part: "container" }, Rt("slot", { key: "899f1b18a87a1c873f0e4c3d7b9b3dfe20fdb1e5", name: "start" }), Rt("slot", { key: "bf2fc384b24742e5f441f9193d173635d5d45dc7", name: "secondary" }), Rt("div", { key: "21cebe9074ad0858567edaa106571aab5895ef1d", class: "toolbar-content", part: "content" }, Rt("slot", { key: "ac05301746a1e6bfb3f6c533d2fe1c770d066419" })), Rt("slot", { key: "1dbd07d1c7d31b16a612c05672c2d559d85e83bb", name: "primary" }), Rt("slot", { key: "617e1daa50d7f168d290f751005d79ce777f0793", name: "end" })));
  }
  get el() {
    return this;
  }
  static get style() {
    return { ios: ":host{--border-width:0;--border-style:solid;--opacity:1;--opacity-scale:1;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;display:block;position:relative;width:100%;padding-right:var(--ion-safe-area-right);padding-left:var(--ion-safe-area-left);color:var(--color);font-family:var(--ion-font-family, inherit);contain:content;z-index:10;-webkit-box-sizing:border-box;box-sizing:border-box}:host(.ion-color){color:var(--ion-color-contrast)}:host(.ion-color) .toolbar-background{background:var(--ion-color-base)}.toolbar-container{-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);display:-ms-flexbox;display:flex;position:relative;-ms-flex-direction:row;flex-direction:row;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;width:100%;min-height:var(--min-height);contain:content;overflow:hidden;z-index:10;-webkit-box-sizing:border-box;box-sizing:border-box}.toolbar-background{left:0;right:0;top:0;bottom:0;position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);background:var(--background);contain:strict;opacity:calc(var(--opacity) * var(--opacity-scale));z-index:-1;pointer-events:none}::slotted(ion-progress-bar){left:0;right:0;bottom:0;position:absolute}:host{--background:var(--ion-toolbar-background, var(--ion-color-step-50, var(--ion-background-color-step-50, #f7f7f7)));--color:var(--ion-toolbar-color, var(--ion-text-color, #000));--border-color:var(--ion-toolbar-border-color, var(--ion-border-color, var(--ion-color-step-150, var(--ion-background-color-step-150, rgba(0, 0, 0, 0.2)))));--padding-top:3px;--padding-bottom:3px;--padding-start:4px;--padding-end:4px;--min-height:44px}.toolbar-content{-ms-flex:1;flex:1;-ms-flex-order:4;order:4;min-width:0}:host(.toolbar-segment) .toolbar-content{display:-ms-inline-flexbox;display:inline-flex}:host(.toolbar-searchbar) .toolbar-container{padding-top:0;padding-bottom:0}:host(.toolbar-searchbar) ::slotted(*){-ms-flex-item-align:start;align-self:start}:host(.toolbar-searchbar) ::slotted(ion-chip){margin-top:3px}::slotted(ion-buttons){min-height:38px}::slotted([slot=start]){-ms-flex-order:2;order:2}::slotted([slot=secondary]){-ms-flex-order:3;order:3}::slotted([slot=primary]){-ms-flex-order:5;order:5;text-align:end}::slotted([slot=end]){-ms-flex-order:6;order:6;text-align:end}:host(.toolbar-title-large) .toolbar-container{-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:start;align-items:flex-start}:host(.toolbar-title-large) .toolbar-content ion-title{-ms-flex:1;flex:1;-ms-flex-order:8;order:8;min-width:100%}", md: ":host{--border-width:0;--border-style:solid;--opacity:1;--opacity-scale:1;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;display:block;position:relative;width:100%;padding-right:var(--ion-safe-area-right);padding-left:var(--ion-safe-area-left);color:var(--color);font-family:var(--ion-font-family, inherit);contain:content;z-index:10;-webkit-box-sizing:border-box;box-sizing:border-box}:host(.ion-color){color:var(--ion-color-contrast)}:host(.ion-color) .toolbar-background{background:var(--ion-color-base)}.toolbar-container{-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);display:-ms-flexbox;display:flex;position:relative;-ms-flex-direction:row;flex-direction:row;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;width:100%;min-height:var(--min-height);contain:content;overflow:hidden;z-index:10;-webkit-box-sizing:border-box;box-sizing:border-box}.toolbar-background{left:0;right:0;top:0;bottom:0;position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);background:var(--background);contain:strict;opacity:calc(var(--opacity) * var(--opacity-scale));z-index:-1;pointer-events:none}::slotted(ion-progress-bar){left:0;right:0;bottom:0;position:absolute}:host{--background:var(--ion-toolbar-background, var(--ion-background-color, #fff));--color:var(--ion-toolbar-color, var(--ion-text-color, #424242));--border-color:var(--ion-toolbar-border-color, var(--ion-border-color, var(--ion-color-step-150, var(--ion-background-color-step-150, #c1c4cd))));--padding-top:0;--padding-bottom:0;--padding-start:0;--padding-end:0;--min-height:56px}.toolbar-content{-ms-flex:1;flex:1;-ms-flex-order:3;order:3;min-width:0;max-width:100%}::slotted(.buttons-first-slot){-webkit-margin-start:4px;margin-inline-start:4px}::slotted(.buttons-last-slot){-webkit-margin-end:4px;margin-inline-end:4px}::slotted([slot=start]){-ms-flex-order:2;order:2}::slotted([slot=secondary]){-ms-flex-order:4;order:4}::slotted([slot=primary]){-ms-flex-order:5;order:5;text-align:end}::slotted([slot=end]){-ms-flex-order:6;order:6;text-align:end}" };
  }
}, [289, "ion-toolbar", { color: [513] }, [[0, "ionStyle", "childrenStyle"]]]);
function c10() {
  "undefined" != typeof customElements && ["ion-toolbar"].forEach(((o8) => {
    "ion-toolbar" === o8 && (customElements.get(re(o8)) || customElements.define(re(o8), l10));
  }));
}

// node_modules/@ionic/core/components/ion-title.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var r15 = p7;

// node_modules/@ionic/angular/dist/standalone/directives/ion-title.js
var IonTitle = class IonTitle2 {
  z;
  el;
  constructor(c11, r17, z4) {
    this.z = z4;
    c11.detach();
    this.el = r17.nativeElement;
  }
  /** @nocollapse */
  static \u0275fac = function IonTitle_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || IonTitle2)(\u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(NgZone));
  };
  /** @nocollapse */
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: IonTitle2,
      selectors: [["ion-title"]],
      inputs: {
        color: "color",
        size: "size"
      },
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IonTitle_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2
    });
  })();
};
IonTitle = __decorate([
  ProxyCmp({
    defineCustomElementFn: r15,
    inputs: ["color", "size"]
  })
], IonTitle);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonTitle, [{
    type: Component,
    args: [{
      selector: "ion-title",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: "<ng-content></ng-content>",
      // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
      inputs: ["color", "size"]
    }]
  }], () => [{ type: ChangeDetectorRef }, { type: ElementRef }, { type: NgZone }], null);
})();

// node_modules/@ionic/core/components/ion-toolbar.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var m11 = c10;

// node_modules/@ionic/angular/dist/standalone/directives/ion-toolbar.js
var IonToolbar = class IonToolbar2 {
  z;
  el;
  constructor(c11, r17, z4) {
    this.z = z4;
    c11.detach();
    this.el = r17.nativeElement;
  }
  /** @nocollapse */
  static \u0275fac = function IonToolbar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || IonToolbar2)(\u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(NgZone));
  };
  /** @nocollapse */
  static \u0275cmp = /* @__PURE__ */ (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: IonToolbar2,
      selectors: [["ion-toolbar"]],
      inputs: {
        color: "color",
        mode: "mode"
      },
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IonToolbar_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2
    });
  })();
};
IonToolbar = __decorate([
  ProxyCmp({
    defineCustomElementFn: m11,
    inputs: ["color", "mode"]
  })
], IonToolbar);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonToolbar, [{
    type: Component,
    args: [{
      selector: "ion-toolbar",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: "<ng-content></ng-content>",
      // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
      inputs: ["color", "mode"]
    }]
  }], () => [{ type: ChangeDetectorRef }, { type: ElementRef }, { type: NgZone }], null);
})();

// node_modules/@ionic/core/components/p-TBYlx2pQ.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var e4 = (n8, e5, i6) => {
  let r17;
  const s11 = () => void 0 !== e5() && void 0 === n8.label && null !== i6(), d10 = () => {
    const o8 = e5();
    if (void 0 === o8) return;
    if (!s11()) return void o8.style.removeProperty("width");
    const a7 = i6().scrollWidth;
    if (0 === a7 && null === o8.offsetParent && void 0 !== d2 && "IntersectionObserver" in d2) {
      if (void 0 !== r17) return;
      const t9 = r17 = new IntersectionObserver(((o9) => {
        1 === o9[0].intersectionRatio && (d10(), t9.disconnect(), r17 = void 0);
      }), { threshold: 0.01, root: n8 });
      t9.observe(o8);
    } else o8.style.setProperty("width", 0.75 * a7 + "px");
  };
  return { calculateNotchWidth: () => {
    s11() && f((() => {
      d10();
    }));
  }, destroy: () => {
    r17 && (r17.disconnect(), r17 = void 0);
  } };
};
var i5 = "skip-label-transition";
var r16 = (t9, e5, r17, s11) => {
  let d10, a7, c11, v9, l11, u9, f7;
  const m12 = (t10) => Math.round(10 * t10) / 10, h7 = () => {
    void 0 === v9 && (v9 = f((() => {
      v9 = void 0;
      const { adjustment: d11, startEndWidth: a8 } = (() => {
        const o8 = e5();
        if (!o8 || !s11()) return { adjustment: "", startEndWidth: "" };
        const i6 = m12(o8.getBoundingClientRect().width), d12 = m12(r17()?.getBoundingClientRect().width ?? 0), a9 = r2(t9) ? "" : "-";
        return { adjustment: i6 ? `${a9}${i6}px` : "0px", startEndWidth: `${m12(i6 + d12)}px` };
      })();
      a8 !== f7 && (t9.style.setProperty("--internal-start-end-container-width", a8), f7 = a8), d11 !== u9 && (void 0 !== l11 && cancelAnimationFrame(l11), t9.classList.add(i5), t9.style.setProperty("--internal-start-container-adjustment", d11), u9 = d11, l11 = f((() => {
        l11 = void 0, t9.classList.remove(i5);
      }))), b6();
    })));
  }, p8 = () => {
    d10 && (d10.disconnect(), d10 = void 0, a7 = void 0, c11 = void 0);
  }, b6 = () => {
    const t10 = e5(), o8 = r17();
    t10 && s11() ? "function" != typeof ResizeObserver || d10 && a7 === t10 && c11 === o8 || (p8(), d10 = new ResizeObserver((() => {
      h7();
    })), a7 = t10, d10.observe(t10), o8 && (c11 = o8, d10.observe(o8))) : p8();
  };
  return { calculateContainerWidths: () => {
    h7();
  }, destroy: () => {
    p8(), void 0 !== v9 && (cancelAnimationFrame(v9), v9 = void 0), void 0 !== l11 && (cancelAnimationFrame(l11), l11 = void 0, t9.classList.remove(i5)), u9 = void 0, f7 = void 0;
  } };
};
var s10 = (t9, o8) => {
  const n8 = t9.target.closest('[slot="start"], [slot="end"]');
  return null !== n8 && n8 !== o8 && o8.contains(n8) ? n8 : null;
};
var d9 = (t9, n8) => {
  let e5 = false;
  return { handleClickCapture: (i6) => {
    if (((t10, o8) => null !== s10(t10, o8))(i6, t9)) return e5 = true, void f((() => e5 = false));
    if (void 0 === n8) return void (e5 && (i6.stopPropagation(), e5 = false));
    const r17 = n8();
    void 0 !== r17 && i6.target === r17 && (i6.stopPropagation(), e5 || t9.click(), e5 = false);
  } };
};
var a6 = (n8, e5, i6) => {
  let r17, s11;
  if (void 0 !== d2 && "MutationObserver" in d2) {
    const t9 = Array.isArray(e5) ? e5 : [e5];
    r17 = new MutationObserver(((n9) => {
      for (const e6 of n9) for (const n10 of e6.addedNodes) if (n10.nodeType === Node.ELEMENT_NODE && t9.includes(n10.slot)) return i6(), void f((() => d10(n10)));
    })), r17.observe(n8, { childList: true, subtree: true });
  }
  const d10 = (t9) => {
    s11 && (s11.disconnect(), s11 = void 0), s11 = new MutationObserver(((t10) => {
      i6();
      for (const o8 of t10) for (const t11 of o8.removedNodes) t11.nodeType === Node.ELEMENT_NODE && t11.slot === e5 && a7();
    })), s11.observe(t9.parentElement ?? t9, { subtree: true, childList: true });
  }, a7 = () => {
    s11 && (s11.disconnect(), s11 = void 0);
  };
  return { destroy: () => {
    r17 && (r17.disconnect(), r17 = void 0), a7();
  } };
};

// node_modules/@ionic/core/components/p-DUlkq28L.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var t7 = (t9, o8, r17, a7) => {
  if (!t9.persisted || !o8) return;
  const e5 = Date.now(), n8 = () => {
    const t10 = r17();
    o8.value === t10 ? Date.now() - e5 < 500 && f(n8) : "password" === o8.type ? a7(o8.value) : o8.value = t10;
  };
  f(n8);
};

// node_modules/@ionic/core/components/p-CNTVG4yE.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var t8 = (t9, o8, e5) => {
  const i6 = null == t9 ? 0 : t9.toString().length, c11 = n7(i6, o8);
  if (void 0 === e5) return c11;
  try {
    return e5(i6, o8);
  } catch (t10) {
    return h("[ion-input] - Exception in provided `counterFormatter`:", t10), c11;
  }
};
var n7 = (r17, t9) => `${r17} / ${t9}`;

// node_modules/@ionic/core/components/ion-input.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var C2 = Kn(class extends A {
  constructor(i6) {
    super(), false !== i6 && this.__registerHost(), this.ionInput = nn(this, "ionInput", 7), this.ionChange = nn(this, "ionChange", 7), this.ionBlur = nn(this, "ionBlur", 7), this.ionFocus = nn(this, "ionFocus", 7), this.inputId = "ion-input-" + I4++, this.helperTextId = this.inputId + "-helper-text", this.errorTextId = this.inputId + "-error-text", this.labelTextId = this.inputId + "-label", this.inheritedAttributes = {}, this.isComposing = false, this.didInputClearOnEdit = false, this.hasFocus = false, this.isInvalid = false, this.autocapitalize = "off", this.autocomplete = "off", this.autocorrect = false, this.autofocus = false, this.clearInput = false, this.counter = false, this.disabled = false, this.labelPlacement = "start", this.name = this.inputId, this.readonly = false, this.required = false, this.spellcheck = false, this.type = "text", this.value = "", this.onInput = (i7) => {
      const t9 = i7.target;
      t9 && (this.value = t9.value || ""), this.emitInputChange(i7);
    }, this.onChange = (i7) => {
      this.emitValueChange(i7);
    }, this.onBlur = (i7) => {
      this.hasFocus = false, this.focusedValue !== this.value && this.emitValueChange(i7), this.didInputClearOnEdit = false, this.ionBlur.emit(i7);
    }, this.onFocus = (i7) => {
      this.hasFocus = true, this.focusedValue = this.value, this.ionFocus.emit(i7);
    }, this.onKeydown = (i7) => {
      this.checkClearOnEdit(i7);
    }, this.onCompositionStart = () => {
      this.isComposing = true;
    }, this.onCompositionEnd = () => {
      this.isComposing = false;
    }, this.clearTextInput = (i7) => {
      this.clearInput && !this.readonly && !this.disabled && i7 && (i7.preventDefault(), i7.stopPropagation(), this.setFocus()), this.value = "", this.emitInputChange(i7);
    }, this.onLabelClick = (i7) => {
      const t9 = i7.target.closest('[slot="start"], [slot="end"]');
      null !== t9 && t9 !== this.el && this.el.contains(t9) || i7.stopPropagation();
    };
  }
  debounceChanged() {
    const { ionInput: i6, debounce: t9, originalIonInput: n8 } = this;
    this.ionInput = void 0 === t9 ? n8 ?? i6 : j(i6, t9);
  }
  onTypeChange() {
    const i6 = this.el.querySelector("ion-input-password-toggle");
    i6 && (i6.type = this.type);
  }
  valueChanged() {
    const i6 = this.nativeInput, t9 = this.getValue();
    i6 && i6.value !== t9 && !this.isComposing && (i6.value = t9);
  }
  onDirChanged(i6) {
    this.inheritedAttributes = __spreadProps(__spreadValues({}, this.inheritedAttributes), { dir: i6 }), Vn(this);
  }
  onClickCapture(i6) {
    this.clickController?.handleClickCapture(i6);
  }
  onPageShow(i6) {
    t7(i6, this.nativeInput, (() => this.getValue()), ((i7) => {
      this.value = i7, this.emitInputChange();
    }));
  }
  componentWillLoad() {
    this.inheritedAttributes = __spreadValues(__spreadValues({}, u(this.el)), s2(this.el, ["tabindex", "title", "data-form-type", "dir"]));
  }
  connectedCallback() {
    const { el: i6 } = this;
    this.slotMutationController = a6(i6, ["label", "start", "end"], (() => {
      this.startEndContainerController?.calculateContainerWidths(), this.setSlottedLabelId(), Vn(this);
    })), this.setSlottedLabelId(), this.notchController = e4(i6, (() => this.notchSpacerEl), (() => this.labelSlot)), this.startEndContainerController = r16(i6, (() => this.startContainerEl), (() => this.endContainerEl), (() => "md" === P(this) && "outline" === this.fill)), this.startEndContainerController.calculateContainerWidths(), this.clickController = d9(i6, (() => this.nativeInput)), "undefined" != typeof MutationObserver && (this.validationObserver = new MutationObserver((() => {
      const t9 = n6(i6);
      this.isInvalid !== t9 && (this.isInvalid = t9, Vn(this));
    })), this.validationObserver.observe(i6, { attributes: true, attributeFilter: ["class"] })), this.isInvalid = n6(i6), this.debounceChanged(), document.dispatchEvent(new CustomEvent("ionInputDidLoad", { detail: this.el }));
  }
  componentDidLoad() {
    this.originalIonInput = this.ionInput, this.onTypeChange(), this.debounceChanged();
  }
  componentDidRender() {
    this.notchController?.calculateNotchWidth(), this.startEndContainerController?.calculateContainerWidths();
  }
  disconnectedCallback() {
    document.dispatchEvent(new CustomEvent("ionInputDidUnload", { detail: this.el })), this.slotMutationController && (this.slotMutationController.destroy(), this.slotMutationController = void 0), this.notchController && (this.notchController.destroy(), this.notchController = void 0), this.startEndContainerController && (this.startEndContainerController.destroy(), this.startEndContainerController = void 0), this.validationObserver && (this.validationObserver.disconnect(), this.validationObserver = void 0);
  }
  async setFocus() {
    this.nativeInput && this.nativeInput.focus();
  }
  async getInputElement() {
    return this.nativeInput || await new Promise(((i6) => n(this.el, i6))), Promise.resolve(this.nativeInput);
  }
  emitValueChange(i6) {
    const { value: t9 } = this, n8 = null == t9 ? t9 : "" + t9;
    this.focusedValue = n8, this.ionChange.emit({ value: n8, event: i6 });
  }
  emitInputChange(i6) {
    const { value: t9 } = this;
    this.ionInput.emit({ value: null == t9 ? t9 : "" + t9, event: i6 });
  }
  shouldClearOnEdit() {
    const { type: i6, clearOnEdit: t9 } = this;
    return void 0 === t9 ? "password" === i6 : t9;
  }
  getValue() {
    return "number" == typeof this.value ? "" + this.value : "" + (this.value || "");
  }
  checkClearOnEdit(i6) {
    if (!this.shouldClearOnEdit()) return;
    const t9 = ["Enter", "Tab", "Shift", "Meta", "Alt", "Control"].includes(i6.key);
    this.didInputClearOnEdit || !this.hasValue() || t9 || (this.value = "", this.emitInputChange(i6)), t9 || (this.didInputClearOnEdit = true);
  }
  hasValue() {
    return this.getValue().length > 0;
  }
  renderHintText() {
    const { helperText: i6, errorText: t9, helperTextId: n8, errorTextId: o8, isInvalid: r17 } = this;
    return [Rt("div", { id: n8, class: "helper-text", "aria-live": "polite" }, r17 ? null : i6), Rt("div", { id: o8, class: "error-text", role: "alert" }, r17 ? t9 : null)];
  }
  getHintTextID() {
    const { isInvalid: i6, helperText: t9, errorText: n8, helperTextId: o8, errorTextId: e5 } = this;
    return i6 && n8 ? e5 : t9 ? o8 : void 0;
  }
  renderCounter() {
    const { counter: i6, maxlength: t9, counterFormatter: n8, value: o8 } = this;
    if (true === i6 && void 0 !== t9) return Rt("div", { class: "counter" }, t8(o8, t9, n8));
  }
  renderBottomContent() {
    const { counter: i6, helperText: t9, errorText: n8, maxlength: o8 } = this;
    if (t9 || n8 || true === i6 && void 0 !== o8) return Rt("div", { class: "input-bottom" }, this.renderHintText(), this.renderCounter());
  }
  renderLabel() {
    const { label: i6, labelTextId: t9 } = this;
    return Rt("div", { class: { "label-text-wrapper": true, "label-text-wrapper-hidden": !this.hasLabel }, "aria-hidden": this.hasLabel ? "true" : null }, void 0 === i6 ? Rt("slot", { name: "label" }) : Rt("div", { class: "label-text", id: t9 }, i6));
  }
  get labelSlot() {
    return this.el.querySelector('[slot="label"]');
  }
  setSlottedLabelId() {
    const i6 = this.labelSlot;
    i6 && !i6.id && (i6.id = this.labelTextId);
  }
  getLabelledById() {
    if (!this.inheritedAttributes["aria-label"]) return void 0 !== this.label ? this.labelTextId : this.labelSlot?.id || void 0;
  }
  get hasLabel() {
    return void 0 !== this.label || null !== this.labelSlot;
  }
  renderOutlineContainer() {
    return Rt("div", { class: "input-outline-container" }, Rt("div", { class: "input-outline-start" }), Rt("div", { class: { "input-outline-notch": true, "input-outline-notch-hidden": !this.hasLabel } }, Rt("div", { class: "notch-spacer", "aria-hidden": "true", ref: (i6) => this.notchSpacerEl = i6 }, this.label)), Rt("div", { class: "input-outline-end" }));
  }
  render() {
    const { disabled: i6, fill: t9, readonly: n8, shape: o8, inputId: a7, labelPlacement: s11, hasFocus: l11, clearInputIcon: p8 } = this, d10 = P(this), c11 = this.getValue(), u9 = n5("ion-item", this.el), h7 = "md" === d10 && "outline" !== t9 && !u9, m12 = p8 ?? ("ios" === d10 ? r13 : m8), b6 = this.hasValue(), g6 = "md" === d10 && "outline" === t9, k5 = "stacked" === s11 || "floating" === s11 && (b6 || l11);
    return Rt(_t, { key: "58ba66ab5b3ba19aa39e0146c1f8c87899537cd7", class: o6(this.color, { [d10]: true, "has-value": b6, "has-focus": l11, "label-floating": k5, ["input-fill-" + t9]: void 0 !== t9, ["input-shape-" + o8]: void 0 !== o8, ["input-label-placement-" + s11]: true, "in-item": u9, "in-item-color": n5("ion-item.ion-color", this.el), "input-disabled": i6 }) }, Rt("label", { key: "502a1a3a0118f8c8e392f990935caf10bb19151a", class: "input-wrapper", htmlFor: a7, onClick: this.onLabelClick }, g6 && this.renderOutlineContainer(), Rt("div", { key: "36b96e5cfdab998b4f394d2a8a8e94d9647585b9", class: "input-start", ref: (i7) => this.startContainerEl = i7 }, Rt("slot", { key: "a9fe3858bf55ff9478269c30a6b1f462569d16b9", name: "start" })), Rt("div", { key: "ad1c701819e2e356707a6a0af9e74d14816db986", class: "input-control" }, this.renderLabel(), Rt("div", { key: "490710eb47264fa6e06deb19fd3307cc95754dd9", class: "native-wrapper", onClick: this.onLabelClick }, Rt("input", __spreadValues({ key: "2c2e40b080d1d597fd1367c8958f5e7439cf3f8e", class: "native-input", ref: (i7) => this.nativeInput = i7, id: a7, disabled: i6, autoCapitalize: this.autocapitalize, autoComplete: this.autocomplete, autoCorrect: this.autocorrect ? "on" : "off", autoFocus: this.autofocus, enterKeyHint: this.enterkeyhint, inputMode: this.inputmode, min: this.min, max: this.max, minLength: this.minlength, maxLength: this.maxlength, multiple: this.multiple, name: this.name, pattern: this.pattern, placeholder: this.placeholder || "", readOnly: n8, required: this.required, spellcheck: this.spellcheck, step: this.step, type: this.type, value: c11, onInput: this.onInput, onChange: this.onChange, onBlur: this.onBlur, onFocus: this.onFocus, onKeyDown: this.onKeydown, onCompositionstart: this.onCompositionStart, onCompositionend: this.onCompositionEnd, "aria-describedby": this.getHintTextID(), "aria-invalid": this.isInvalid ? "true" : void 0, "aria-labelledby": this.getLabelledById() }, this.inheritedAttributes)))), Rt("div", { key: "0d5e8268990ee80b3c3b2cb85af90189ddd37f02", class: "input-end", ref: (i7) => this.endContainerEl = i7 }, this.clearInput && !n8 && !i6 && Rt("button", { key: "6996efaee213860fd9616737dc0e4e2b0d9bbeb1", "aria-label": "reset", type: "button", class: "input-clear-icon", onPointerDown: (i7) => {
      i7.preventDefault();
    }, onClick: this.clearTextInput }, Rt("ion-icon", { key: "b6951c5be30b344c48ed7d664bf6b9623882e0a1", "aria-hidden": "true", icon: m12 })), Rt("slot", { key: "47715231ec21b078bdaf6ebfe2d7e6603febd368", name: "end" })), h7 && Rt("div", { key: "99a596344d049cfd6299e4b91a6d3867ce3fa33d", class: "input-highlight" })), this.renderBottomContent());
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { debounce: [{ debounceChanged: 0 }], type: [{ onTypeChange: 0 }], value: [{ valueChanged: 0 }], dir: [{ onDirChanged: 0 }] };
  }
  static get style() {
    return { ios: ".sc-ion-input-ios-h{--placeholder-color:initial;--placeholder-font-style:initial;--placeholder-font-weight:initial;--placeholder-opacity:var(--ion-placeholder-opacity, 0.6);--padding-top:0px;--padding-end:0px;--padding-bottom:0px;--padding-start:0px;--background:transparent;--color:initial;--border-style:solid;--highlight-color-focused:var(--ion-color-primary, #0054e9);--highlight-color-valid:var(--ion-color-success, #2dd55b);--highlight-color-invalid:var(--ion-color-danger, #c5000f);--highlight-color:var(--highlight-color-focused);display:block;position:relative;width:100%;min-height:44px;padding:0 !important;color:var(--color);font-family:var(--ion-font-family, inherit);z-index:2}ion-item[slot=start].sc-ion-input-ios-h,ion-item [slot=start].sc-ion-input-ios-h,ion-item[slot=end].sc-ion-input-ios-h,ion-item [slot=end].sc-ion-input-ios-h{width:auto}.ion-color.sc-ion-input-ios-h{--highlight-color-focused:var(--ion-color-base)}.input-label-placement-floating.sc-ion-input-ios-h,.input-label-placement-stacked.sc-ion-input-ios-h{min-height:56px}.native-input.sc-ion-input-ios{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;font-family:inherit;font-size:inherit;font-style:inherit;font-weight:inherit;letter-spacing:inherit;text-decoration:inherit;text-indent:inherit;text-overflow:inherit;text-transform:inherit;text-align:inherit;white-space:inherit;color:inherit;display:inline-block;position:relative;-ms-flex:1;flex:1;width:100%;min-width:2ch;max-width:100%;height:100%;max-height:100%;border:0;outline:none;background:transparent;-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-appearance:none;-moz-appearance:none;appearance:none;z-index:1}.native-input.sc-ion-input-ios::-webkit-input-placeholder{color:var(--placeholder-color);font-family:inherit;font-style:var(--placeholder-font-style);font-weight:var(--placeholder-font-weight);opacity:var(--placeholder-opacity)}.native-input.sc-ion-input-ios::-moz-placeholder{color:var(--placeholder-color);font-family:inherit;font-style:var(--placeholder-font-style);font-weight:var(--placeholder-font-weight);opacity:var(--placeholder-opacity)}.native-input.sc-ion-input-ios:-ms-input-placeholder{color:var(--placeholder-color);font-family:inherit;font-style:var(--placeholder-font-style);font-weight:var(--placeholder-font-weight);opacity:var(--placeholder-opacity)}.native-input.sc-ion-input-ios::-ms-input-placeholder{color:var(--placeholder-color);font-family:inherit;font-style:var(--placeholder-font-style);font-weight:var(--placeholder-font-weight);opacity:var(--placeholder-opacity)}.native-input.sc-ion-input-ios::placeholder{color:var(--placeholder-color);font-family:inherit;font-style:var(--placeholder-font-style);font-weight:var(--placeholder-font-weight);opacity:var(--placeholder-opacity)}.native-input.sc-ion-input-ios:-webkit-autofill{background-color:transparent}.native-input.sc-ion-input-ios:invalid{-webkit-box-shadow:none;box-shadow:none}.native-input.sc-ion-input-ios::-ms-clear{display:none}.cloned-input.sc-ion-input-ios{position:absolute;top:0;bottom:0;height:auto;max-height:none;pointer-events:none}.cloned-input.sc-ion-input-ios:disabled{opacity:1}.input-clear-icon.sc-ion-input-ios{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;background-position:center;display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:30px;height:30px;border:0;outline:none;background-color:transparent;background-repeat:no-repeat;color:var(--ion-color-step-600, var(--ion-text-color-step-400, #666666));visibility:hidden;-webkit-appearance:none;-moz-appearance:none;appearance:none}.in-item-color.sc-ion-input-ios-h .input-clear-icon.sc-ion-input-ios{color:inherit}.input-clear-icon.sc-ion-input-ios:focus{opacity:0.5}.has-value.sc-ion-input-ios-h .input-clear-icon.sc-ion-input-ios{visibility:visible}.input-wrapper.sc-ion-input-ios{-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);border-radius:var(--border-radius);display:-ms-flexbox;display:flex;position:relative;-ms-flex-positive:1;flex-grow:1;-ms-flex-align:stretch;align-items:stretch;height:inherit;min-height:inherit;-webkit-transition:background-color 15ms linear;transition:background-color 15ms linear;background:var(--background);line-height:normal}.input-control.sc-ion-input-ios{display:-ms-flexbox;display:flex;-ms-flex-positive:1;flex-grow:1;width:100%;min-width:0}.native-wrapper.sc-ion-input-ios{display:-ms-flexbox;display:flex;position:relative;-ms-flex-positive:1;flex-grow:1;width:100%}.input-label-placement-start.sc-ion-input-ios-h .native-wrapper.sc-ion-input-ios,.input-label-placement-end.sc-ion-input-ios-h .native-wrapper.sc-ion-input-ios,.input-label-placement-fixed.sc-ion-input-ios-h .native-wrapper.sc-ion-input-ios{-ms-flex:1 1 0px;flex:1 1 0}.input-start.sc-ion-input-ios,.input-end.sc-ion-input-ios{display:-ms-flexbox;display:flex;position:relative;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center}.ion-touched.ion-invalid.sc-ion-input-ios-h{--highlight-color:var(--highlight-color-invalid)}.ion-valid.sc-ion-input-ios-h{--highlight-color:var(--highlight-color-valid)}.input-bottom.sc-ion-input-ios{-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:5px;padding-bottom:0;display:-ms-flexbox;display:flex;-ms-flex-pack:justify;justify-content:space-between;border-top:var(--border-width) var(--border-style) var(--border-color);font-size:0.75rem;white-space:normal}.has-focus.ion-valid.sc-ion-input-ios-h,.ion-touched.ion-invalid.sc-ion-input-ios-h{--border-color:var(--highlight-color)}.input-bottom.sc-ion-input-ios .error-text.sc-ion-input-ios{display:none;color:var(--highlight-color-invalid)}.input-bottom.sc-ion-input-ios .helper-text.sc-ion-input-ios{display:block;color:var(--ion-color-step-700, var(--ion-text-color-step-300, #4d4d4d))}.ion-touched.ion-invalid.sc-ion-input-ios-h .input-bottom.sc-ion-input-ios .error-text.sc-ion-input-ios{display:block}.ion-touched.ion-invalid.sc-ion-input-ios-h .input-bottom.sc-ion-input-ios .helper-text.sc-ion-input-ios{display:none}.input-bottom.sc-ion-input-ios .counter.sc-ion-input-ios{-webkit-margin-start:auto;margin-inline-start:auto;color:var(--ion-color-step-700, var(--ion-text-color-step-300, #4d4d4d));white-space:nowrap;-webkit-padding-start:16px;padding-inline-start:16px}.has-focus.sc-ion-input-ios-h input.sc-ion-input-ios{caret-color:var(--highlight-color)}.label-text-wrapper.sc-ion-input-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;min-width:0;max-width:200px;-webkit-transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1), max-width 150ms cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 150ms cubic-bezier(0.4, 0, 0.2, 1);transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1), max-width 150ms cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 150ms cubic-bezier(0.4, 0, 0.2, 1);transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1), transform 150ms cubic-bezier(0.4, 0, 0.2, 1), max-width 150ms cubic-bezier(0.4, 0, 0.2, 1);transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1), transform 150ms cubic-bezier(0.4, 0, 0.2, 1), max-width 150ms cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 150ms cubic-bezier(0.4, 0, 0.2, 1);pointer-events:none}.skip-label-transition.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios{-webkit-transition:none;transition:none}.label-text.sc-ion-input-ios,.sc-ion-input-ios-s>[slot=label]{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.label-text-wrapper-hidden.sc-ion-input-ios,.input-outline-notch-hidden.sc-ion-input-ios{display:none}.input-wrapper.sc-ion-input-ios input.sc-ion-input-ios{-webkit-transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1)}.input-label-placement-start.sc-ion-input-ios-h .input-control.sc-ion-input-ios{-ms-flex-direction:row;flex-direction:row}.input-label-placement-start.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios{-webkit-margin-start:0;margin-inline-start:0;-webkit-margin-end:16px;margin-inline-end:16px;margin-top:0;margin-bottom:0}.input-label-placement-end.sc-ion-input-ios-h .input-control.sc-ion-input-ios{-ms-flex-direction:row-reverse;flex-direction:row-reverse}.input-label-placement-end.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios{-webkit-margin-start:16px;margin-inline-start:16px;-webkit-margin-end:0;margin-inline-end:0;margin-top:0;margin-bottom:0}.input-label-placement-fixed.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios{-webkit-margin-start:0;margin-inline-start:0;-webkit-margin-end:16px;margin-inline-end:16px;margin-top:0;margin-bottom:0}.input-label-placement-fixed.sc-ion-input-ios-h .label-text.sc-ion-input-ios{-ms-flex:0 0 100px;flex:0 0 100px;width:100px;min-width:100px;max-width:200px}.input-label-placement-stacked.sc-ion-input-ios-h .input-control.sc-ion-input-ios,.input-label-placement-floating.sc-ion-input-ios-h .input-control.sc-ion-input-ios{-ms-flex-direction:column;flex-direction:column;-ms-flex-align:start;align-items:start}.input-label-placement-stacked.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios,.input-label-placement-floating.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios{-webkit-transform-origin:left top;transform-origin:left top;max-width:100%;z-index:2}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-input-ios-h -no-combinator.input-label-placement-stacked.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios,[dir=rtl] .sc-ion-input-ios-h -no-combinator.input-label-placement-stacked.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios,[dir=rtl].input-label-placement-stacked.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios,[dir=rtl] .input-label-placement-stacked.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios,[dir=rtl].sc-ion-input-ios-h -no-combinator.input-label-placement-floating.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios,[dir=rtl] .sc-ion-input-ios-h -no-combinator.input-label-placement-floating.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios,[dir=rtl].input-label-placement-floating.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios,[dir=rtl] .input-label-placement-floating.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios{-webkit-transform-origin:right top;transform-origin:right top}}@supports selector(:dir(rtl)){.input-label-placement-stacked.sc-ion-input-ios-h:dir(rtl) .label-text-wrapper.sc-ion-input-ios,.input-label-placement-floating.sc-ion-input-ios-h:dir(rtl) .label-text-wrapper.sc-ion-input-ios{-webkit-transform-origin:right top;transform-origin:right top}}.input-label-placement-floating.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios{-webkit-transform:translateY(100%) scale(1);transform:translateY(100%) scale(1)}.input-label-placement-floating.sc-ion-input-ios-h input.sc-ion-input-ios{opacity:0}.has-focus.input-label-placement-floating.sc-ion-input-ios-h input.sc-ion-input-ios,.has-value.input-label-placement-floating.sc-ion-input-ios-h input.sc-ion-input-ios{opacity:1}.label-floating.sc-ion-input-ios-h .label-text-wrapper.sc-ion-input-ios{-webkit-transform:translateY(50%) scale(0.75);transform:translateY(50%) scale(0.75);max-width:calc(100% / 0.75)}.sc-ion-input-ios-s>[slot=start]:last-of-type{-webkit-margin-end:16px;margin-inline-end:16px;-webkit-margin-start:0;margin-inline-start:0}.sc-ion-input-ios-s>[slot=end]:first-of-type{-webkit-margin-start:16px;margin-inline-start:16px;-webkit-margin-end:0;margin-inline-end:0}.sc-ion-input-ios-h[disabled].sc-ion-input-ios-s>ion-input-password-toggle,.sc-ion-input-ios-h[disabled] .sc-ion-input-ios-s>ion-input-password-toggle,.sc-ion-input-ios-h[readonly].sc-ion-input-ios-s>ion-input-password-toggle,.sc-ion-input-ios-h[readonly] .sc-ion-input-ios-s>ion-input-password-toggle{visibility:hidden}.sc-ion-input-ios-h{--border-width:0.55px;--border-color:var(--ion-item-border-color, var(--ion-border-color, var(--ion-color-step-250, var(--ion-background-color-step-250, #c8c7cc))));--highlight-height:0px;font-size:inherit}.input-clear-icon.sc-ion-input-ios ion-icon.sc-ion-input-ios{font-size:18px}.input-disabled.sc-ion-input-ios-h{opacity:0.3}.sc-ion-input-ios-s>ion-button[slot=start].button-has-icon-only,.sc-ion-input-ios-s>ion-button[slot=end].button-has-icon-only{--border-radius:50%;--padding-start:0;--padding-end:0;--padding-top:0;--padding-bottom:0;aspect-ratio:1}", md: ".sc-ion-input-md-h{--placeholder-color:initial;--placeholder-font-style:initial;--placeholder-font-weight:initial;--placeholder-opacity:var(--ion-placeholder-opacity, 0.6);--padding-top:0px;--padding-end:0px;--padding-bottom:0px;--padding-start:0px;--background:transparent;--color:initial;--border-style:solid;--highlight-color-focused:var(--ion-color-primary, #0054e9);--highlight-color-valid:var(--ion-color-success, #2dd55b);--highlight-color-invalid:var(--ion-color-danger, #c5000f);--highlight-color:var(--highlight-color-focused);display:block;position:relative;width:100%;min-height:44px;padding:0 !important;color:var(--color);font-family:var(--ion-font-family, inherit);z-index:2}ion-item[slot=start].sc-ion-input-md-h,ion-item [slot=start].sc-ion-input-md-h,ion-item[slot=end].sc-ion-input-md-h,ion-item [slot=end].sc-ion-input-md-h{width:auto}.ion-color.sc-ion-input-md-h{--highlight-color-focused:var(--ion-color-base)}.input-label-placement-floating.sc-ion-input-md-h,.input-label-placement-stacked.sc-ion-input-md-h{min-height:56px}.native-input.sc-ion-input-md{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;font-family:inherit;font-size:inherit;font-style:inherit;font-weight:inherit;letter-spacing:inherit;text-decoration:inherit;text-indent:inherit;text-overflow:inherit;text-transform:inherit;text-align:inherit;white-space:inherit;color:inherit;display:inline-block;position:relative;-ms-flex:1;flex:1;width:100%;min-width:2ch;max-width:100%;height:100%;max-height:100%;border:0;outline:none;background:transparent;-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-appearance:none;-moz-appearance:none;appearance:none;z-index:1}.native-input.sc-ion-input-md::-webkit-input-placeholder{color:var(--placeholder-color);font-family:inherit;font-style:var(--placeholder-font-style);font-weight:var(--placeholder-font-weight);opacity:var(--placeholder-opacity)}.native-input.sc-ion-input-md::-moz-placeholder{color:var(--placeholder-color);font-family:inherit;font-style:var(--placeholder-font-style);font-weight:var(--placeholder-font-weight);opacity:var(--placeholder-opacity)}.native-input.sc-ion-input-md:-ms-input-placeholder{color:var(--placeholder-color);font-family:inherit;font-style:var(--placeholder-font-style);font-weight:var(--placeholder-font-weight);opacity:var(--placeholder-opacity)}.native-input.sc-ion-input-md::-ms-input-placeholder{color:var(--placeholder-color);font-family:inherit;font-style:var(--placeholder-font-style);font-weight:var(--placeholder-font-weight);opacity:var(--placeholder-opacity)}.native-input.sc-ion-input-md::placeholder{color:var(--placeholder-color);font-family:inherit;font-style:var(--placeholder-font-style);font-weight:var(--placeholder-font-weight);opacity:var(--placeholder-opacity)}.native-input.sc-ion-input-md:-webkit-autofill{background-color:transparent}.native-input.sc-ion-input-md:invalid{-webkit-box-shadow:none;box-shadow:none}.native-input.sc-ion-input-md::-ms-clear{display:none}.cloned-input.sc-ion-input-md{position:absolute;top:0;bottom:0;height:auto;max-height:none;pointer-events:none}.cloned-input.sc-ion-input-md:disabled{opacity:1}.input-clear-icon.sc-ion-input-md{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;background-position:center;display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:30px;height:30px;border:0;outline:none;background-color:transparent;background-repeat:no-repeat;color:var(--ion-color-step-600, var(--ion-text-color-step-400, #666666));visibility:hidden;-webkit-appearance:none;-moz-appearance:none;appearance:none}.in-item-color.sc-ion-input-md-h .input-clear-icon.sc-ion-input-md{color:inherit}.input-clear-icon.sc-ion-input-md:focus{opacity:0.5}.has-value.sc-ion-input-md-h .input-clear-icon.sc-ion-input-md{visibility:visible}.input-wrapper.sc-ion-input-md{-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:var(--padding-top);padding-bottom:var(--padding-bottom);border-radius:var(--border-radius);display:-ms-flexbox;display:flex;position:relative;-ms-flex-positive:1;flex-grow:1;-ms-flex-align:stretch;align-items:stretch;height:inherit;min-height:inherit;-webkit-transition:background-color 15ms linear;transition:background-color 15ms linear;background:var(--background);line-height:normal}.input-control.sc-ion-input-md{display:-ms-flexbox;display:flex;-ms-flex-positive:1;flex-grow:1;width:100%;min-width:0}.native-wrapper.sc-ion-input-md{display:-ms-flexbox;display:flex;position:relative;-ms-flex-positive:1;flex-grow:1;width:100%}.input-label-placement-start.sc-ion-input-md-h .native-wrapper.sc-ion-input-md,.input-label-placement-end.sc-ion-input-md-h .native-wrapper.sc-ion-input-md,.input-label-placement-fixed.sc-ion-input-md-h .native-wrapper.sc-ion-input-md{-ms-flex:1 1 0px;flex:1 1 0}.input-start.sc-ion-input-md,.input-end.sc-ion-input-md{display:-ms-flexbox;display:flex;position:relative;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center}.ion-touched.ion-invalid.sc-ion-input-md-h{--highlight-color:var(--highlight-color-invalid)}.ion-valid.sc-ion-input-md-h{--highlight-color:var(--highlight-color-valid)}.input-bottom.sc-ion-input-md{-webkit-padding-start:var(--padding-start);padding-inline-start:var(--padding-start);-webkit-padding-end:var(--padding-end);padding-inline-end:var(--padding-end);padding-top:5px;padding-bottom:0;display:-ms-flexbox;display:flex;-ms-flex-pack:justify;justify-content:space-between;border-top:var(--border-width) var(--border-style) var(--border-color);font-size:0.75rem;white-space:normal}.has-focus.ion-valid.sc-ion-input-md-h,.ion-touched.ion-invalid.sc-ion-input-md-h{--border-color:var(--highlight-color)}.input-bottom.sc-ion-input-md .error-text.sc-ion-input-md{display:none;color:var(--highlight-color-invalid)}.input-bottom.sc-ion-input-md .helper-text.sc-ion-input-md{display:block;color:var(--ion-color-step-700, var(--ion-text-color-step-300, #4d4d4d))}.ion-touched.ion-invalid.sc-ion-input-md-h .input-bottom.sc-ion-input-md .error-text.sc-ion-input-md{display:block}.ion-touched.ion-invalid.sc-ion-input-md-h .input-bottom.sc-ion-input-md .helper-text.sc-ion-input-md{display:none}.input-bottom.sc-ion-input-md .counter.sc-ion-input-md{-webkit-margin-start:auto;margin-inline-start:auto;color:var(--ion-color-step-700, var(--ion-text-color-step-300, #4d4d4d));white-space:nowrap;-webkit-padding-start:16px;padding-inline-start:16px}.has-focus.sc-ion-input-md-h input.sc-ion-input-md{caret-color:var(--highlight-color)}.label-text-wrapper.sc-ion-input-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;min-width:0;max-width:200px;-webkit-transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1), max-width 150ms cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 150ms cubic-bezier(0.4, 0, 0.2, 1);transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1), max-width 150ms cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 150ms cubic-bezier(0.4, 0, 0.2, 1);transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1), transform 150ms cubic-bezier(0.4, 0, 0.2, 1), max-width 150ms cubic-bezier(0.4, 0, 0.2, 1);transition:color 150ms cubic-bezier(0.4, 0, 0.2, 1), transform 150ms cubic-bezier(0.4, 0, 0.2, 1), max-width 150ms cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 150ms cubic-bezier(0.4, 0, 0.2, 1);pointer-events:none}.skip-label-transition.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-transition:none;transition:none}.label-text.sc-ion-input-md,.sc-ion-input-md-s>[slot=label]{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.label-text-wrapper-hidden.sc-ion-input-md,.input-outline-notch-hidden.sc-ion-input-md{display:none}.input-wrapper.sc-ion-input-md input.sc-ion-input-md{-webkit-transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);transition:opacity 150ms cubic-bezier(0.4, 0, 0.2, 1)}.input-label-placement-start.sc-ion-input-md-h .input-control.sc-ion-input-md{-ms-flex-direction:row;flex-direction:row}.input-label-placement-start.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-margin-start:0;margin-inline-start:0;-webkit-margin-end:16px;margin-inline-end:16px;margin-top:0;margin-bottom:0}.input-label-placement-end.sc-ion-input-md-h .input-control.sc-ion-input-md{-ms-flex-direction:row-reverse;flex-direction:row-reverse}.input-label-placement-end.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-margin-start:16px;margin-inline-start:16px;-webkit-margin-end:0;margin-inline-end:0;margin-top:0;margin-bottom:0}.input-label-placement-fixed.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-margin-start:0;margin-inline-start:0;-webkit-margin-end:16px;margin-inline-end:16px;margin-top:0;margin-bottom:0}.input-label-placement-fixed.sc-ion-input-md-h .label-text.sc-ion-input-md{-ms-flex:0 0 100px;flex:0 0 100px;width:100px;min-width:100px;max-width:200px}.input-label-placement-stacked.sc-ion-input-md-h .input-control.sc-ion-input-md,.input-label-placement-floating.sc-ion-input-md-h .input-control.sc-ion-input-md{-ms-flex-direction:column;flex-direction:column;-ms-flex-align:start;align-items:start}.input-label-placement-stacked.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,.input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-transform-origin:left top;transform-origin:left top;max-width:100%;z-index:2}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-input-md-h -no-combinator.input-label-placement-stacked.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl] .sc-ion-input-md-h -no-combinator.input-label-placement-stacked.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl].input-label-placement-stacked.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl] .input-label-placement-stacked.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl].sc-ion-input-md-h -no-combinator.input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl] .sc-ion-input-md-h -no-combinator.input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl].input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl] .input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-transform-origin:right top;transform-origin:right top}}@supports selector(:dir(rtl)){.input-label-placement-stacked.sc-ion-input-md-h:dir(rtl) .label-text-wrapper.sc-ion-input-md,.input-label-placement-floating.sc-ion-input-md-h:dir(rtl) .label-text-wrapper.sc-ion-input-md{-webkit-transform-origin:right top;transform-origin:right top}}.input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-transform:translateY(100%) scale(1);transform:translateY(100%) scale(1)}.input-label-placement-floating.sc-ion-input-md-h input.sc-ion-input-md{opacity:0}.has-focus.input-label-placement-floating.sc-ion-input-md-h input.sc-ion-input-md,.has-value.input-label-placement-floating.sc-ion-input-md-h input.sc-ion-input-md{opacity:1}.label-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-transform:translateY(50%) scale(0.75);transform:translateY(50%) scale(0.75);max-width:calc(100% / 0.75)}.sc-ion-input-md-s>[slot=start]:last-of-type{-webkit-margin-end:16px;margin-inline-end:16px;-webkit-margin-start:0;margin-inline-start:0}.sc-ion-input-md-s>[slot=end]:first-of-type{-webkit-margin-start:16px;margin-inline-start:16px;-webkit-margin-end:0;margin-inline-end:0}.sc-ion-input-md-h[disabled].sc-ion-input-md-s>ion-input-password-toggle,.sc-ion-input-md-h[disabled] .sc-ion-input-md-s>ion-input-password-toggle,.sc-ion-input-md-h[readonly].sc-ion-input-md-s>ion-input-password-toggle,.sc-ion-input-md-h[readonly] .sc-ion-input-md-s>ion-input-password-toggle{visibility:hidden}.input-fill-solid.sc-ion-input-md-h{--background:var(--ion-color-step-50, var(--ion-background-color-step-50, #f2f2f2));--border-color:var(--ion-color-step-500, var(--ion-background-color-step-500, gray));--border-radius:4px;--padding-start:16px;--padding-end:16px;min-height:56px}.input-fill-solid.sc-ion-input-md-h .input-wrapper.sc-ion-input-md{border-bottom:var(--border-width) var(--border-style) var(--border-color)}.has-focus.input-fill-solid.ion-valid.sc-ion-input-md-h,.input-fill-solid.ion-touched.ion-invalid.sc-ion-input-md-h{--border-color:var(--highlight-color)}.input-fill-solid.sc-ion-input-md-h .input-bottom.sc-ion-input-md{border-top:none}@media (any-hover: hover){.input-fill-solid.sc-ion-input-md-h:hover{--background:var(--ion-color-step-100, var(--ion-background-color-step-100, #e6e6e6));--border-color:var(--ion-color-step-750, var(--ion-background-color-step-750, #404040))}}.input-fill-solid.has-focus.sc-ion-input-md-h{--background:var(--ion-color-step-150, var(--ion-background-color-step-150, #d9d9d9));--border-color:var(--ion-color-step-750, var(--ion-background-color-step-750, #404040))}.input-fill-solid.sc-ion-input-md-h .input-wrapper.sc-ion-input-md{border-start-start-radius:var(--border-radius);border-start-end-radius:var(--border-radius);border-end-end-radius:0px;border-end-start-radius:0px}.label-floating.input-fill-solid.input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{max-width:calc(100% / 0.75)}.input-fill-outline.sc-ion-input-md-h{--border-color:var(--ion-color-step-300, var(--ion-background-color-step-300, #b3b3b3));--border-radius:4px;--padding-start:16px;--padding-end:16px;--internal-start-container-adjustment:0px;--internal-start-end-container-width:0px;min-height:56px}.input-fill-outline.input-shape-round.sc-ion-input-md-h{--border-radius:28px;--padding-start:32px;--padding-end:32px}.has-focus.input-fill-outline.ion-valid.sc-ion-input-md-h,.input-fill-outline.ion-touched.ion-invalid.sc-ion-input-md-h{--border-color:var(--highlight-color)}@media (any-hover: hover){.input-fill-outline.sc-ion-input-md-h:hover{--border-color:var(--ion-color-step-750, var(--ion-background-color-step-750, #404040))}}.input-fill-outline.has-focus.sc-ion-input-md-h{--border-width:var(--highlight-height);--border-color:var(--highlight-color)}.input-fill-outline.sc-ion-input-md-h .input-bottom.sc-ion-input-md{border-top:none}.input-fill-outline.sc-ion-input-md-h .input-wrapper.sc-ion-input-md{border-bottom:none}.input-fill-outline.sc-ion-input-md-h .input-control.sc-ion-input-md{position:relative}.input-fill-outline.input-label-placement-stacked.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,.input-fill-outline.input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-transform-origin:left top;transform-origin:left top;position:absolute;max-width:100%}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-input-md-h -no-combinator.input-fill-outline.input-label-placement-stacked.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl] .sc-ion-input-md-h -no-combinator.input-fill-outline.input-label-placement-stacked.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl].input-fill-outline.input-label-placement-stacked.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl] .input-fill-outline.input-label-placement-stacked.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl].sc-ion-input-md-h -no-combinator.input-fill-outline.input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl] .sc-ion-input-md-h -no-combinator.input-fill-outline.input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl].input-fill-outline.input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,[dir=rtl] .input-fill-outline.input-label-placement-floating.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-transform-origin:right top;transform-origin:right top}}@supports selector(:dir(rtl)){.input-fill-outline.input-label-placement-stacked.sc-ion-input-md-h:dir(rtl) .label-text-wrapper.sc-ion-input-md,.input-fill-outline.input-label-placement-floating.sc-ion-input-md-h:dir(rtl) .label-text-wrapper.sc-ion-input-md{-webkit-transform-origin:right top;transform-origin:right top}}.input-fill-outline.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{position:relative}.label-floating.input-fill-outline.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{-webkit-transform:translate(var(--internal-start-container-adjustment, 0px), -32%) scale(0.75);transform:translate(var(--internal-start-container-adjustment, 0px), -32%) scale(0.75);margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;max-width:calc((100% + var(--internal-start-end-container-width) - 8px) / 0.75)}.input-fill-outline.sc-ion-input-md-h .input-outline-container.sc-ion-input-md{left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:absolute;width:100%;height:100%}.input-fill-outline.sc-ion-input-md-h .input-outline-start.sc-ion-input-md,.input-fill-outline.sc-ion-input-md-h .input-outline-end.sc-ion-input-md{pointer-events:none}.input-fill-outline.sc-ion-input-md-h .input-outline-start.sc-ion-input-md,.input-fill-outline.sc-ion-input-md-h .input-outline-notch.sc-ion-input-md,.input-fill-outline.sc-ion-input-md-h .input-outline-end.sc-ion-input-md{border-top:var(--border-width) var(--border-style) var(--border-color);border-bottom:var(--border-width) var(--border-style) var(--border-color)}.input-fill-outline.sc-ion-input-md-h .input-outline-notch.sc-ion-input-md{max-width:calc(100% - var(--padding-start) - var(--padding-end))}.input-fill-outline.sc-ion-input-md-h .notch-spacer.sc-ion-input-md{-webkit-padding-end:8px;padding-inline-end:8px;font-size:calc(1em * 0.75);opacity:0;pointer-events:none;-webkit-box-sizing:content-box;box-sizing:content-box}.input-fill-outline.sc-ion-input-md-h .input-outline-start.sc-ion-input-md{border-start-start-radius:var(--border-radius);border-start-end-radius:0px;border-end-end-radius:0px;border-end-start-radius:var(--border-radius);-webkit-border-start:var(--border-width) var(--border-style) var(--border-color);border-inline-start:var(--border-width) var(--border-style) var(--border-color);width:calc(var(--padding-start) - 4px)}.input-fill-outline.sc-ion-input-md-h .input-outline-end.sc-ion-input-md{-webkit-border-end:var(--border-width) var(--border-style) var(--border-color);border-inline-end:var(--border-width) var(--border-style) var(--border-color);border-start-start-radius:0px;border-start-end-radius:var(--border-radius);border-end-end-radius:var(--border-radius);border-end-start-radius:0px;-ms-flex-positive:1;flex-grow:1}.label-floating.input-fill-outline.sc-ion-input-md-h .input-outline-notch.sc-ion-input-md{border-top:none}.sc-ion-input-md-h{--border-width:1px;--border-color:var(--ion-item-border-color, var(--ion-border-color, var(--ion-color-step-150, var(--ion-background-color-step-150, rgba(0, 0, 0, 0.13)))));--highlight-height:2px;font-size:inherit}.input-clear-icon.sc-ion-input-md ion-icon.sc-ion-input-md{font-size:22px}.input-disabled.sc-ion-input-md-h{opacity:0.38}.has-focus.ion-valid.sc-ion-input-md-h,.ion-touched.ion-invalid.sc-ion-input-md-h{--border-color:var(--highlight-color)}.input-bottom.sc-ion-input-md .counter.sc-ion-input-md{letter-spacing:0.0333333333em}.input-label-placement-floating.has-focus.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,.input-label-placement-stacked.has-focus.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{color:var(--highlight-color)}.has-focus.input-label-placement-floating.ion-valid.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,.input-label-placement-floating.ion-touched.ion-invalid.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,.has-focus.input-label-placement-stacked.ion-valid.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md,.input-label-placement-stacked.ion-touched.ion-invalid.sc-ion-input-md-h .label-text-wrapper.sc-ion-input-md{color:var(--highlight-color)}.input-highlight.sc-ion-input-md{bottom:-1px;position:absolute;width:100%;height:var(--highlight-height);-webkit-transform:scale(0);transform:scale(0);-webkit-transition:-webkit-transform 200ms;transition:-webkit-transform 200ms;transition:transform 200ms;transition:transform 200ms, -webkit-transform 200ms;background:var(--highlight-color)}.input-highlight.sc-ion-input-md{inset-inline-start:0}.has-focus.sc-ion-input-md-h .input-highlight.sc-ion-input-md{-webkit-transform:scale(1);transform:scale(1)}.in-item.sc-ion-input-md-h .input-highlight.sc-ion-input-md{bottom:0}.in-item.sc-ion-input-md-h .input-highlight.sc-ion-input-md{inset-inline-start:0}.input-shape-round.sc-ion-input-md-h{--border-radius:16px}.sc-ion-input-md-s>ion-button[slot=start].button-has-icon-only,.sc-ion-input-md-s>ion-button[slot=end].button-has-icon-only{--border-radius:50%;--padding-start:8px;--padding-end:8px;--padding-top:8px;--padding-bottom:8px;aspect-ratio:1;min-height:40px}" };
  }
}, [294, "ion-input", { color: [513], autocapitalize: [1], autocomplete: [1], autocorrect: [4], autofocus: [4], clearInput: [4, "clear-input"], clearInputIcon: [1, "clear-input-icon"], clearOnEdit: [4, "clear-on-edit"], counter: [4], counterFormatter: [16], debounce: [2], disabled: [516], enterkeyhint: [1], errorText: [1, "error-text"], fill: [1], inputmode: [1], helperText: [1, "helper-text"], label: [1], labelPlacement: [1, "label-placement"], max: [8], maxlength: [2], min: [8], minlength: [2], multiple: [4], name: [1], pattern: [1], placeholder: [1], readonly: [516], required: [4], shape: [1], spellcheck: [4], step: [1], type: [1], value: [1032], hasFocus: [32], isInvalid: [32], setFocus: [64], getInputElement: [64] }, [[2, "click", "onClickCapture"], [8, "pageshow", "onPageShow"]], { debounce: [{ debounceChanged: 0 }], type: [{ onTypeChange: 0 }], value: [{ valueChanged: 0 }], dir: [{ onDirChanged: 0 }] }]);
var I4 = 0;
var T2 = function() {
  "undefined" != typeof customElements && ["ion-input", "ion-icon"].forEach(((i6) => {
    switch (i6) {
      case "ion-input":
        customElements.get(re(i6)) || customElements.define(re(i6), C2);
        break;
      case "ion-icon":
        customElements.get(re(i6)) || X4();
    }
  }));
};

// node_modules/@ionic/angular/dist/standalone/directives/input.js
var INPUT_INPUTS = [
  "accept",
  "autocapitalize",
  "autocomplete",
  "autocorrect",
  "autofocus",
  "clearInput",
  "clearOnEdit",
  "color",
  "counter",
  "counterFormatter",
  "debounce",
  "disabled",
  "enterkeyhint",
  "errorText",
  "fill",
  "helperText",
  "inputmode",
  "label",
  "labelPlacement",
  "max",
  "maxlength",
  "min",
  "minlength",
  "mode",
  "multiple",
  "name",
  "pattern",
  "placeholder",
  "readonly",
  "required",
  "shape",
  "size",
  "spellcheck",
  "step",
  "type",
  "value"
];
var IonInput = class IonInput2 extends ValueAccessor {
  z;
  el;
  constructor(c11, r17, z4, injector) {
    super(injector, r17);
    this.z = z4;
    c11.detach();
    this.el = r17.nativeElement;
    proxyOutputs(this, this.el, ["ionInput", "ionChange", "ionBlur", "ionFocus"]);
  }
  handleIonInput(el) {
    this.handleValueChange(el, el.value);
  }
  registerOnChange(fn) {
    super.registerOnChange((value) => {
      if (this.type === "number") {
        fn(value === "" ? null : parseFloat(value));
      } else {
        fn(value);
      }
    });
  }
  /** @nocollapse */
  static \u0275fac = function IonInput_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || IonInput2)(\u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(NgZone), \u0275\u0275directiveInject(Injector));
  };
  /** @nocollapse */
  static \u0275cmp = (function() {
    const _c0 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: IonInput2,
      selectors: [["ion-input"]],
      hostBindings: function IonInput_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("ionInput", function IonInput_ionInput_HostBindingHandler($event) {
            return ctx.handleIonInput($event.target);
          });
        }
      },
      inputs: {
        accept: "accept",
        autocapitalize: "autocapitalize",
        autocomplete: "autocomplete",
        autocorrect: "autocorrect",
        autofocus: "autofocus",
        clearInput: "clearInput",
        clearOnEdit: "clearOnEdit",
        color: "color",
        counter: "counter",
        counterFormatter: "counterFormatter",
        debounce: "debounce",
        disabled: "disabled",
        enterkeyhint: "enterkeyhint",
        errorText: "errorText",
        fill: "fill",
        helperText: "helperText",
        inputmode: "inputmode",
        label: "label",
        labelPlacement: "labelPlacement",
        max: "max",
        maxlength: "maxlength",
        min: "min",
        minlength: "minlength",
        mode: "mode",
        multiple: "multiple",
        name: "name",
        pattern: "pattern",
        placeholder: "placeholder",
        readonly: "readonly",
        required: "required",
        shape: "shape",
        size: "size",
        spellcheck: "spellcheck",
        step: "step",
        type: "type",
        value: "value"
      },
      features: [\u0275\u0275ProvidersFeature([
        {
          provide: NG_VALUE_ACCESSOR,
          useExisting: forwardRef((() => IonInput2)),
          multi: true
        }
      ]), \u0275\u0275InheritDefinitionFeature],
      ngContentSelectors: _c0,
      decls: 1,
      vars: 0,
      template: function IonInput_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2
    });
  })();
};
IonInput = __decorate([
  ProxyCmp({
    defineCustomElementFn: T2,
    inputs: INPUT_INPUTS,
    methods: ["setFocus", "getInputElement"]
  })
], IonInput);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonInput, [{
    type: Component,
    args: [{
      selector: "ion-input",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: "<ng-content></ng-content>",
      // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
      inputs: INPUT_INPUTS,
      providers: [
        {
          provide: NG_VALUE_ACCESSOR,
          useExisting: forwardRef((() => IonInput)),
          multi: true
        }
      ],
      standalone: true
    }]
  }], () => [{ type: ChangeDetectorRef }, { type: ElementRef }, { type: NgZone }, { type: Injector }], { handleIonInput: [{
    type: HostListener,
    args: ["ionInput", ["$event.target"]]
  }] });
})();

export {
  NgControlStatus,
  NgModel,
  FormsModule,
  IonicRouteStrategy,
  ModalController,
  provideIonicAngular,
  ToastController,
  IonInput,
  IonApp,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonTitle,
  IonToolbar
};
//# debugId=1faf845e-c82f-5af7-937d-01cea0bd07ce
//# sourceMappingURL=chunk-RHNZGRI5.js.map
