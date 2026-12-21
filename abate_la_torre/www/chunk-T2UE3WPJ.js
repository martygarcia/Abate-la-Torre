import {
  f
} from "./chunk-P64JEH6T.js";
import {
  h
} from "./chunk-T5G66Q2B.js";
import {
  d
} from "./chunk-DI3VEDFV.js";

// node_modules/@ionic/core/components/p-B2T8YxDT.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var t;
var i = (e, o, i2) => {
  const n2 = o.startsWith("animation") ? (r3 = e, void 0 === t && (t = void 0 === r3.style.animationName && void 0 !== r3.style.webkitAnimationName ? "-webkit-" : ""), t) : "";
  var r3;
  e.style.setProperty(n2 + o, i2);
};
var n = (e = [], o) => {
  if (void 0 !== o) {
    const t3 = Array.isArray(o) ? o : [o];
    return [...e, ...t3];
  }
  return e;
};
var r = (t3) => {
  let r3, a, s2, d2, f2, l2, c2, v, m, u, y, p = [], g = [], A = [], b = false, C = {}, E2 = [], h2 = [], S = {}, k = 0, w = false, R = false, j = true, T = false, D = true, F = false;
  const K = t3, P = [], W = [], I = [], M = [], Z = [], x = [], q = [], z = [], B = [], G = [], H = [], J = "function" == typeof AnimationEffect || void 0 !== d && "function" == typeof d.AnimationEffect, L2 = "function" == typeof Element && "function" == typeof Element.prototype.animate && J, N = () => H, O = (e, o) => {
    const t4 = o.findIndex(((o2) => o2.c === e));
    t4 > -1 && o.splice(t4, 1);
  }, Q = (e, o) => ((o?.oneTimeCallback ? W : P).push({ c: e, o }), y), U2 = () => {
    L2 && (H.forEach(((e) => {
      e.cancel();
    })), H.length = 0);
  }, V = () => {
    x.forEach(((e) => {
      e?.parentNode && e.parentNode.removeChild(e);
    })), x.length = 0;
  }, X = () => void 0 !== f2 ? f2 : c2 ? c2.getFill() : "both", Y = () => void 0 !== v ? v : void 0 !== l2 ? l2 : c2 ? c2.getDirection() : "normal", $ = () => w ? "linear" : void 0 !== s2 ? s2 : c2 ? c2.getEasing() : "linear", _ = () => R ? 0 : void 0 !== m ? m : void 0 !== a ? a : c2 ? c2.getDuration() : 0, ee = () => void 0 !== d2 ? d2 : c2 ? c2.getIterations() : 1, oe = () => void 0 !== u ? u : void 0 !== r3 ? r3 : c2 ? c2.getDelay() : 0, te = () => {
    0 !== k && (k--, 0 === k && ((() => {
      B.forEach(((e2) => e2())), G.forEach(((e2) => e2()));
      const e = j ? 1 : 0, o = E2, t4 = h2, n2 = S;
      M.forEach(((e2) => {
        const r4 = e2.classList;
        o.forEach(((e3) => r4.add(e3))), t4.forEach(((e3) => r4.remove(e3)));
        for (const o2 in n2) n2.hasOwnProperty(o2) && i(e2, o2, n2[o2]);
      })), m = void 0, v = void 0, u = void 0, P.forEach(((o2) => o2.c(e, y))), W.forEach(((o2) => o2.c(e, y))), W.length = 0, D = true, j && (T = true), j = true;
    })(), c2 && c2.animationFinish()));
  }, ie = () => {
    (() => {
      q.forEach(((e2) => e2())), z.forEach(((e2) => e2()));
      const e = g, o = A, t4 = C;
      M.forEach(((n2) => {
        const r4 = n2.classList;
        e.forEach(((e2) => r4.add(e2))), o.forEach(((e2) => r4.remove(e2)));
        for (const e2 in t4) t4.hasOwnProperty(e2) && i(n2, e2, t4[e2]);
      }));
    })(), p.length > 0 && L2 && (M.forEach(((e) => {
      const o = e.animate(p, { id: K, delay: oe(), duration: _(), easing: $(), iterations: ee(), fill: X(), direction: Y() });
      o.pause(), H.push(o);
    })), H.length > 0 && (H[0].onfinish = () => {
      te();
    })), b = true;
  }, ne = (e) => {
    e = Math.min(Math.max(e, 0), 0.9999), L2 && H.forEach(((o) => {
      o.currentTime = o.effect.getComputedTiming().delay + _() * e, o.pause();
    }));
  }, re = (e) => {
    H.forEach(((e2) => {
      e2.effect.updateTiming({ delay: oe(), duration: _(), easing: $(), iterations: ee(), fill: X(), direction: Y() });
    })), void 0 !== e && ne(e);
  }, ae = (e = false, o = true, t4) => (e && Z.forEach(((i2) => {
    i2.update(e, o, t4);
  })), L2 && re(t4), y), se = () => {
    b && (L2 ? H.forEach(((e) => {
      e.pause();
    })) : M.forEach(((e) => {
      i(e, "animation-play-state", "paused");
    })), F = true);
  }, de = (e) => new Promise(((o) => {
    e?.sync && (R = true, Q((() => R = false), { oneTimeCallback: true })), b || ie(), T && (L2 && (ne(0), re()), T = false), D && (k = Z.length + 1, D = false);
    const t4 = () => {
      O(i2, W), o();
    }, i2 = () => {
      O(t4, I), o();
    };
    Q(i2, { oneTimeCallback: true }), I.push({ c: t4, o: { oneTimeCallback: true } }), Z.forEach(((e2) => {
      e2.play();
    })), L2 ? (H.forEach(((e2) => {
      e2.play();
    })), 0 !== p.length && 0 !== M.length || te()) : te(), F = false;
  })), fe = (e, o) => {
    const t4 = p[0];
    return void 0 === t4 || void 0 !== t4.offset && 0 !== t4.offset ? p = [{ offset: 0, [e]: o }, ...p] : t4[e] = o, y;
  };
  return y = { parentAnimation: c2, elements: M, childAnimations: Z, id: K, animationFinish: te, from: fe, to: (e, o) => {
    const t4 = p[p.length - 1];
    return void 0 === t4 || void 0 !== t4.offset && 1 !== t4.offset ? p = [...p, { offset: 1, [e]: o }] : t4[e] = o, y;
  }, fromTo: (e, o, t4) => fe(e, o).to(e, t4), parent: (e) => (c2 = e, y), play: de, pause: () => (Z.forEach(((e) => {
    e.pause();
  })), se(), y), stop: () => {
    Z.forEach(((e) => {
      e.stop();
    })), b && (U2(), b = false), w = false, R = false, D = true, v = void 0, m = void 0, u = void 0, k = 0, T = false, j = true, F = false, I.forEach(((e) => e.c(0, y))), I.length = 0;
  }, destroy: (e) => (Z.forEach(((o) => {
    o.destroy(e);
  })), ((e2) => {
    U2(), e2 && V();
  })(e), M.length = 0, Z.length = 0, p.length = 0, P.length = 0, W.length = 0, b = false, D = true, y), keyframes: (e) => {
    const o = p !== e;
    return p = e, o && ((e2) => {
      L2 && N().forEach(((o2) => {
        const t4 = o2.effect;
        if (t4.setKeyframes) t4.setKeyframes(e2);
        else {
          const i2 = new KeyframeEffect(t4.target, e2, t4.getTiming());
          o2.effect = i2;
        }
      }));
    })(p), y;
  }, addAnimation: (e) => {
    if (null != e) if (Array.isArray(e)) for (const o of e) o.parent(y), Z.push(o);
    else e.parent(y), Z.push(e);
    return y;
  }, addElement: (o) => {
    if (null != o) if (1 === o.nodeType) M.push(o);
    else if (o.length >= 0) for (let e = 0; e < o.length; e++) M.push(o[e]);
    else h("createAnimation - Invalid addElement value.");
    return y;
  }, update: ae, fill: (e) => (f2 = e, ae(true), y), direction: (e) => (l2 = e, ae(true), y), iterations: (e) => (d2 = e, ae(true), y), duration: (e) => (L2 || 0 !== e || (e = 1), a = e, ae(true), y), easing: (e) => (s2 = e, ae(true), y), delay: (e) => (r3 = e, ae(true), y), getWebAnimations: N, getKeyframes: () => p, getFill: X, getDirection: Y, getDelay: oe, getIterations: ee, getEasing: $, getDuration: _, afterAddRead: (e) => (B.push(e), y), afterAddWrite: (e) => (G.push(e), y), afterClearStyles: (e = []) => {
    for (const o of e) S[o] = "";
    return y;
  }, afterStyles: (e = {}) => (S = e, y), afterRemoveClass: (e) => (h2 = n(h2, e), y), afterAddClass: (e) => (E2 = n(E2, e), y), beforeAddRead: (e) => (q.push(e), y), beforeAddWrite: (e) => (z.push(e), y), beforeClearStyles: (e = []) => {
    for (const o of e) C[o] = "";
    return y;
  }, beforeStyles: (e = {}) => (C = e, y), beforeRemoveClass: (e) => (A = n(A, e), y), beforeAddClass: (e) => (g = n(g, e), y), onFinish: Q, isRunning: () => 0 !== k && !F, progressStart: (e = false, o) => (Z.forEach(((t4) => {
    t4.progressStart(e, o);
  })), se(), w = e, b || ie(), ae(false, true, o), y), progressStep: (e) => (Z.forEach(((o) => {
    o.progressStep(e);
  })), ne(e), y), progressEnd: (e, o, t4) => (w = false, Z.forEach(((i2) => {
    i2.progressEnd(e, o, t4);
  })), void 0 !== t4 && (m = t4), T = false, j = true, 0 === e ? (v = "reverse" === Y() ? "normal" : "reverse", "reverse" === v && (j = false), L2 ? (ae(), ne(1 - o)) : (u = (1 - o) * _() * -1, ae(false, false))) : 1 === e && (L2 ? (ae(), ne(o)) : (u = o * _() * -1, ae(false, false))), void 0 === e || c2 || de(), y) };
};

// node_modules/@ionic/core/components/p-BgjAK-TD.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var t2 = "ionViewWillEnter";
var r2 = "ionViewDidEnter";
var s = "ionViewWillLeave";
var c = "ionViewDidLeave";
var l = "ionViewWillUnload";
var E = () => new Promise(((n2) => f((() => f((() => n2()))))));
var L = async (n2) => {
  const e = n2;
  if (e) {
    if (null != e.componentOnReady) {
      if (null != await e.componentOnReady()) return;
    } else if (null != e.__registerHost) {
      const n3 = new Promise(((n4) => f(n4)));
      return void await n3;
    }
    await Promise.all(Array.from(e.children).map(L));
  }
};
var U = (n2) => {
  if (n2.classList.contains("ion-page")) return n2;
  return n2.querySelector(":scope > .ion-page, :scope > ion-nav, :scope > ion-tabs") || n2;
};

export {
  r,
  t2 as t,
  r2,
  s,
  c,
  l,
  E,
  L,
  U
};
//# debugId=f8aaf43a-3b02-5a85-bb7e-64872d780279
//# sourceMappingURL=chunk-T2UE3WPJ.js.map
