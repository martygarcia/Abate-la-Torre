import {
  a,
  h,
  l
} from "./chunk-GPGADFHQ.js";
import {
  c,
  d as d2,
  n,
  r
} from "./chunk-XL5AMBOO.js";
import "./chunk-ETB6QYVF.js";
import {
  e,
  t
} from "./chunk-KQQH3YTO.js";
import {
  d,
  o
} from "./chunk-DI3VEDFV.js";
import "./chunk-GOMI4DH3.js";

// node_modules/@ionic/core/components/p-CmDwAGfM.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var l2 = /* @__PURE__ */ new WeakMap();
var f = (o2, t2, n2, i = 0, e2 = false) => {
  l2.has(o2) !== n2 && (n2 ? w(o2, t2, i, e2) : p(o2, t2));
};
var w = (o2, t2, n2, i = false) => {
  const e2 = t2.parentNode, a2 = t2.cloneNode(false);
  a2.classList.add("cloned-input"), a2.tabIndex = -1, i && (a2.disabled = true);
  const r2 = r(o2);
  a2.style.insetInlineStart = r2 ? e2.offsetWidth - t2.offsetLeft - t2.offsetWidth + "px" : `${t2.offsetLeft}px`, e2.appendChild(a2), l2.set(o2, a2);
  const s = r2 ? 9999 : -9999;
  o2.style.pointerEvents = "none", t2.style.transform = `translate3d(${s}px,${n2}px,0) scale(0)`;
};
var p = (o2, t2) => {
  const n2 = l2.get(o2);
  n2 && (l2.delete(o2), n2.remove()), o2.style.pointerEvents = "", t2.style.transform = "";
};
var m = "input, textarea, [no-blur], [contenteditable]";
var h2 = "$ionPaddingTimer";
var b = (o2, t2, n2) => {
  const i = o2[h2];
  i && clearTimeout(i), t2 > 0 ? o2.style.setProperty("--keyboard-offset", `${t2}px`) : o2[h2] = setTimeout((() => {
    o2.style.setProperty("--keyboard-offset", "0px"), n2 && n2();
  }), 120);
};
var y = (o2, t2, n2) => {
  o2.addEventListener("focusout", (() => {
    t2 && b(t2, 0, n2);
  }), { once: true });
};
var S = 0;
var D = "data-ionic-skip-scroll-assist";
var x = (o2) => {
  if (document.activeElement === o2) return;
  const t2 = o2.getAttribute("id"), n2 = o2.closest(`label[for="${t2}"]`), i = document.activeElement?.closest(`label[for="${t2}"]`);
  null !== n2 && n2 === i || (o2.setAttribute(D, "true"), o2.focus());
};
var M = async (o2, t2, e2, a2, r2, s, d3 = false, c2 = 0, u = true) => {
  if (!e2 && !a2) return;
  const l3 = ((o3, t3, n2, i) => ((o4, t4, n3, i2) => {
    const e3 = o4.top, a3 = o4.bottom, r3 = t4.top, s2 = r3 + 15, d4 = Math.min(t4.bottom, i2 - n3) - 50 - a3, c3 = s2 - e3, u2 = Math.round(d4 < 0 ? -d4 : c3 > 0 ? -c3 : 0), l4 = Math.min(u2, e3 - r3), f2 = Math.abs(l4);
    return { scrollAmount: l4, scrollDuration: Math.min(400, Math.max(150, f2 / 0.3)), scrollPadding: n3, inputSafeY: 4 - (e3 - s2) };
  })((o3.closest("ion-item,[ion-item]") ?? o3).getBoundingClientRect(), t3.getBoundingClientRect(), n2, i))(o2, e2 || a2, r2, c2);
  if (e2 && Math.abs(l3.scrollAmount) < 4) return x(t2), void (s && null !== e2 && (b(e2, S), y(t2, e2, (() => S = 0))));
  if (f(o2, t2, true, l3.inputSafeY, d3), x(t2), s && e2 && (S = l3.scrollPadding, b(e2, S)), "undefined" != typeof window) {
    let a3;
    const r3 = async () => {
      void 0 !== a3 && clearTimeout(a3), window.removeEventListener("ionKeyboardDidShow", d4), window.removeEventListener("ionKeyboardDidShow", r3), e2 && await h(e2, 0, l3.scrollAmount, l3.scrollDuration), f(o2, t2, false, l3.inputSafeY), document.activeElement === t2 && x(t2), s && y(t2, e2, (() => S = 0));
    }, d4 = () => {
      window.removeEventListener("ionKeyboardDidShow", d4), window.addEventListener("ionKeyboardDidShow", r3);
    };
    if (e2) {
      const o3 = await a(e2);
      if (u && l3.scrollAmount > o3.scrollHeight - o3.clientHeight - o3.scrollTop) return "password" === t2.type ? (l3.scrollAmount += 50, window.addEventListener("ionKeyboardDidShow", d4)) : window.addEventListener("ionKeyboardDidShow", r3), void (a3 = setTimeout(r3, 1e3));
    }
    r3();
  }
};
var K = async (n2, i) => {
  if (void 0 === o) return;
  const u = "ios" === i, l3 = "android" === i, w2 = n2.getNumber("keyboardHeight", 290), p2 = n2.getBoolean("scrollAssist", true), h3 = n2.getBoolean("hideCaretOnScroll", u), b2 = n2.getBoolean("inputBlurring", false), y2 = n2.getBoolean("scrollPadding", true), S2 = Array.from(o.querySelectorAll("ion-input, ion-textarea")), x2 = /* @__PURE__ */ new WeakMap(), K2 = /* @__PURE__ */ new WeakMap(), v = await e.getResizeMode(), j = async (t2) => {
    await new Promise(((o2) => n(t2, o2)));
    const n3 = t2.shadowRoot || t2, i2 = n3.querySelector("input") || n3.querySelector("textarea"), c2 = l(t2), u2 = c2 ? null : t2.closest("ion-footer");
    if (i2) {
      if (c2 && h3 && !x2.has(t2)) {
        const o2 = ((o3, t3, n4) => {
          if (!n4 || !t3) return () => {
          };
          const i3 = (n5) => {
            var i4;
            (i4 = t3) === i4.getRootNode().activeElement && f(o3, t3, n5);
          }, e2 = () => f(o3, t3, false), s = () => i3(true), d3 = () => i3(false);
          return d2(n4, "ionScrollStart", s), d2(n4, "ionScrollEnd", d3), t3.addEventListener("blur", e2), () => {
            c(n4, "ionScrollStart", s), c(n4, "ionScrollEnd", d3), t3.removeEventListener("blur", e2);
          };
        })(t2, i2, c2);
        x2.set(t2, o2);
      }
      if ("date" !== i2.type && "datetime-local" !== i2.type && (c2 || u2) && p2 && !K2.has(t2)) {
        const n4 = ((t3, n5, i3, e2, a2, r2, s, c3 = false) => {
          const u3 = r2 && (void 0 === s || s.mode === t.None);
          let l4 = false;
          const f2 = void 0 !== d ? d.innerHeight : 0, w3 = (o2) => {
            false !== l4 ? M(t3, n5, i3, e2, o2.detail.keyboardHeight, u3, c3, f2, false) : l4 = true;
          }, p3 = () => {
            l4 = false, d?.removeEventListener("ionKeyboardDidShow", w3), t3.removeEventListener("focusout", p3);
          }, m2 = async () => {
            n5.hasAttribute(D) ? n5.removeAttribute(D) : (M(t3, n5, i3, e2, a2, u3, c3, f2), d?.addEventListener("ionKeyboardDidShow", w3), t3.addEventListener("focusout", p3));
          };
          return t3.addEventListener("focusin", m2), () => {
            t3.removeEventListener("focusin", m2), d?.removeEventListener("ionKeyboardDidShow", w3), t3.removeEventListener("focusout", p3);
          };
        })(t2, i2, c2, u2, w2, y2, v, l3);
        K2.set(t2, n4);
      }
    }
  };
  b2 && (() => {
    let o2 = true, t2 = false;
    const n3 = document;
    d2(n3, "ionScrollStart", (() => {
      t2 = true;
    })), n3.addEventListener("focusin", (() => {
      o2 = true;
    }), true), n3.addEventListener("touchend", ((i2) => {
      if (t2) return void (t2 = false);
      const e2 = n3.activeElement;
      if (!e2) return;
      if (e2.matches(m)) return;
      const a2 = i2.target;
      a2 !== e2 && (a2.matches(m) || a2.closest(m) || (o2 = false, setTimeout((() => {
        o2 || e2.blur();
      }), 50)));
    }), false);
  })();
  for (const o2 of S2) j(o2);
  o.addEventListener("ionInputDidLoad", ((o2) => {
    j(o2.detail);
  })), o.addEventListener("ionInputDidUnload", ((o2) => {
    ((o3) => {
      if (h3) {
        const t2 = x2.get(o3);
        t2 && t2(), x2.delete(o3);
      }
      if (p2) {
        const t2 = K2.get(o3);
        t2 && t2(), K2.delete(o3);
      }
    })(o2.detail);
  }));
};
export {
  K as startInputShims
};
//# debugId=c9419e21-f86f-5df3-8b38-681a7079c982
//# sourceMappingURL=p-CmDwAGfM-4XWXXYC7.js.map
