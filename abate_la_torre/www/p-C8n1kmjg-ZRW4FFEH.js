import {
  c,
  l
} from "./chunk-54FVMDQY.js";
import {
  n
} from "./chunk-P64JEH6T.js";
import {
  J,
  Y
} from "./chunk-T5G66Q2B.js";
import "./chunk-DI3VEDFV.js";
import "./chunk-GOMI4DH3.js";

// node_modules/@ionic/core/components/p-C8n1kmjg.js
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
var n2 = () => {
  const n3 = window;
  n3.addEventListener("statusTap", (() => {
    J((() => {
      const o = document.elementFromPoint(n3.innerWidth / 2, n3.innerHeight / 2);
      if (!o) return;
      const e = l(o);
      e && new Promise(((o2) => n(e, o2))).then((() => {
        Y((async () => {
          e.style.setProperty("--overflow", "hidden"), await c(e, 300), e.style.removeProperty("--overflow");
        }));
      }));
    }));
  }));
};
export {
  n2 as startStatusTap
};
//# debugId=a4b92f80-392d-532a-adde-f700299fa42e
//# sourceMappingURL=p-C8n1kmjg-ZRW4FFEH.js.map
