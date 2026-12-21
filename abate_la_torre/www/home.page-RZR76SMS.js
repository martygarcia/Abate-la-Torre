import {
  FormsModule,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonTitle,
  IonToolbar,
  ModalController,
  NgControlStatus,
  NgModel
} from "./chunk-RHNZGRI5.js";
import "./chunk-54FVMDQY.js";
import {
  Component,
  Router,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-DZIAGXAQ.js";
import "./chunk-NHWM3LM7.js";
import "./chunk-TFA2Z5LL.js";
import "./chunk-T2UE3WPJ.js";
import "./chunk-7FQHTU4O.js";
import "./chunk-P64JEH6T.js";
import "./chunk-3JURHGCQ.js";
import "./chunk-T5G66Q2B.js";
import "./chunk-B2FR76ZV.js";
import "./chunk-KQQH3YTO.js";
import "./chunk-DI3VEDFV.js";
import "./chunk-GOMI4DH3.js";

// src/app/components/modal-home-page/modal-home-page.component.ts
var _ModalHomePageComponent = class _ModalHomePageComponent {
  constructor(modalCtrl) {
    this.modalCtrl = modalCtrl;
    this.nombre = "";
    this.nickname = "";
    this.correo = "";
  }
  cancel() {
    this.modalCtrl.dismiss(null, "cancel");
  }
  confirm() {
    const data = {
      nombre: this.nombre.trim(),
      nickname: this.nickname.trim(),
      correo: this.correo.trim()
    };
    if (!data.nombre || !data.nickname || !data.correo) {
      return;
    }
    this.modalCtrl.dismiss(data, "confirm");
  }
};
_ModalHomePageComponent.\u0275fac = function ModalHomePageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ModalHomePageComponent)(\u0275\u0275directiveInject(ModalController));
};
_ModalHomePageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalHomePageComponent, selectors: [["app-modal-home-page"]], decls: 20, vars: 5, consts: [[1, "modal-toolbar"], ["slot", "start"], [3, "click"], ["slot", "end"], [1, "confirm-btn", 3, "click", "disabled", "strong"], [1, "ion-padding", "modal-content"], ["src", "assets/icon/LunaAngelical.jpeg", "alt", ""], [1, "modal-intro"], ["lines", "full", 1, "modal-item"], ["labelPlacement", "stacked", "label", "Nombre", "placeholder", "Tu nombre", "type", "text", "autocomplete", "name", 3, "ngModelChange", "ngModel"], ["labelPlacement", "stacked", "label", "Apodo", "placeholder", "Tu apodo en la torre", "type", "text", "autocomplete", "nickname", 3, "ngModelChange", "ngModel"], ["labelPlacement", "stacked", "label", "Correo", "placeholder", "correo@ejemplo.com", "type", "email", "autocomplete", "email", 3, "ngModelChange", "ngModel"]], template: function ModalHomePageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-buttons", 1)(3, "ion-button", 2);
    \u0275\u0275listener("click", function ModalHomePageComponent_Template_ion_button_click_3_listener() {
      return ctx.cancel();
    });
    \u0275\u0275text(4, "Cancelar");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "ion-title");
    \u0275\u0275text(6, "Partida");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "ion-buttons", 3)(8, "ion-button", 4);
    \u0275\u0275listener("click", function ModalHomePageComponent_Template_ion_button_click_8_listener() {
      return ctx.confirm();
    });
    \u0275\u0275text(9, "Comenzar");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "ion-content", 5);
    \u0275\u0275element(11, "img", 6);
    \u0275\u0275elementStart(12, "p", 7);
    \u0275\u0275text(13, "Completa los tres campos para entrar en la torre.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "ion-item", 8)(15, "ion-input", 9);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ModalHomePageComponent_Template_ion_input_ngModelChange_15_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.nombre, $event) || (ctx.nombre = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "ion-item", 8)(17, "ion-input", 10);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ModalHomePageComponent_Template_ion_input_ngModelChange_17_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.nickname, $event) || (ctx.nickname = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "ion-item", 8)(19, "ion-input", 11);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ModalHomePageComponent_Template_ion_input_ngModelChange_19_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.correo, $event) || (ctx.correo = $event);
      return $event;
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", !ctx.nombre.trim() || !ctx.nickname.trim() || !ctx.correo.trim())("strong", true);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx.nombre);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx.nickname);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx.correo);
    \u0275\u0275control();
  }
}, dependencies: [FormsModule, NgControlStatus, NgModel, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonItem, IonInput], styles: ["\nion-toolbar[_ngcontent-%COMP%], \nion-content[_ngcontent-%COMP%] {\n  --%NS%background: #10182a;\n  --%NS%color: var(--%NS%ivory);\n}\nion-button[_ngcontent-%COMP%] {\n  --%NS%color: var(--%NS%gold);\n  text-transform: none;\n}\nion-item[_ngcontent-%COMP%] {\n  --%NS%background: #19253b;\n  --%NS%color: white;\n  --%NS%border-color: #746143;\n  margin: 12px auto;\n  border-radius: 8px;\n}\nion-input[_ngcontent-%COMP%] {\n  --%NS%highlight-color-focused: var(--%NS%gold);\n}\nimg[_ngcontent-%COMP%] {\n  display: block;\n  width: 86px;\n  height: 86px;\n  object-fit: cover;\n  border: 2px solid var(--%NS%gold);\n  border-radius: 50%;\n  margin: auto;\n}\np[_ngcontent-%COMP%] {\n  text-align: center;\n  color: var(--%NS%gold);\n}\n@media (max-width: 420px) {\n  ion-title[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=modal-home-page.component.css.map */"] });
var ModalHomePageComponent = _ModalHomePageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalHomePageComponent, [{
    type: Component,
    args: [{ selector: "app-modal-home-page", standalone: true, imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonItem, IonInput], template: '<ion-header>\n  <ion-toolbar class="modal-toolbar">\n    <ion-buttons slot="start">\n      <ion-button (click)="cancel()">Cancelar</ion-button>\n    </ion-buttons>\n    <ion-title>Partida</ion-title>\n    <ion-buttons slot="end">\n      <ion-button\n        class="confirm-btn"\n        [disabled]="!nombre.trim() || !nickname.trim() || !correo.trim()"\n        (click)="confirm()"\n        [strong]="true"\n        >Comenzar</ion-button\n      >\n    </ion-buttons>\n  </ion-toolbar>\n</ion-header>\n<ion-content class="ion-padding modal-content">\n  <img src="assets/icon/LunaAngelical.jpeg" alt="" />\n  <p class="modal-intro">Completa los tres campos para entrar en la torre.</p>\n  <ion-item class="modal-item" lines="full">\n    <ion-input\n      labelPlacement="stacked"\n      label="Nombre"\n      [(ngModel)]="nombre"\n      placeholder="Tu nombre"\n      type="text"\n      autocomplete="name"\n    ></ion-input>\n  </ion-item>\n  <ion-item class="modal-item" lines="full">\n    <ion-input\n      labelPlacement="stacked"\n      label="Apodo"\n      [(ngModel)]="nickname"\n      placeholder="Tu apodo en la torre"\n      type="text"\n      autocomplete="nickname"\n    ></ion-input>\n  </ion-item>\n  <ion-item class="modal-item" lines="full">\n    <ion-input\n      labelPlacement="stacked"\n      label="Correo"\n      [(ngModel)]="correo"\n      placeholder="correo@ejemplo.com"\n      type="email"\n      autocomplete="email"\n    ></ion-input>\n  </ion-item>\n</ion-content>\n', styles: ["/* src/app/components/modal-home-page/modal-home-page.component.scss */\nion-toolbar,\nion-content {\n  --background: #10182a;\n  --color: var(--ivory);\n}\nion-button {\n  --color: var(--gold);\n  text-transform: none;\n}\nion-item {\n  --background: #19253b;\n  --color: white;\n  --border-color: #746143;\n  margin: 12px auto;\n  border-radius: 8px;\n}\nion-input {\n  --highlight-color-focused: var(--gold);\n}\nimg {\n  display: block;\n  width: 86px;\n  height: 86px;\n  object-fit: cover;\n  border: 2px solid var(--gold);\n  border-radius: 50%;\n  margin: auto;\n}\np {\n  text-align: center;\n  color: var(--gold);\n}\n@media (max-width: 420px) {\n  ion-title {\n    display: none;\n  }\n}\n/*# sourceMappingURL=modal-home-page.component.css.map */\n"] }]
  }], () => [{ type: ModalController }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalHomePageComponent, { className: "ModalHomePageComponent", filePath: "src/app/components/modal-home-page/modal-home-page.component.ts", lineNumber: 28 });
})();

// src/app/home/home.page.ts
function HomePage_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function HomePage_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleMotion());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-pressed", ctx_r1.reduced);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Reducir movimiento \xB7 ", ctx_r1.reduced ? "S\xED" : "No", " ");
  }
}
var _HomePage = class _HomePage {
  constructor() {
    this.router = inject(Router);
    this.modalCtrl = inject(ModalController);
    this.settings = false;
    this.reduced = localStorage.getItem("reduceMotion") === "true";
  }
  //se carga al hacer nueva partida
  async startRun() {
    const modal = await this.modalCtrl.create({
      component: ModalHomePageComponent,
      cssClass: "identity"
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (role === "confirm" && data) {
      localStorage.setItem("player_data", JSON.stringify(data));
      for (const key of ["map.current", "map.rooms", "map.pending", "map.bonus", "map.encounter"])
        localStorage.removeItem(key);
      this.router.navigate(["/map"]);
    }
  }
  get saved() {
    return !!localStorage.getItem("player_data");
  }
  continueRun() {
    const room = localStorage.getItem("map.pending");
    void this.router.navigateByUrl(room === "/game" || room === "/rest" || room === "/treasure" ? room : "/map");
  }
  openSettings() {
    this.settings = !this.settings;
  }
  toggleMotion() {
    this.reduced = !this.reduced;
    document.documentElement.classList.toggle("still", this.reduced);
    localStorage.setItem("reduceMotion", String(this.reduced));
  }
};
_HomePage.\u0275fac = function HomePage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePage)();
};
_HomePage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomePage, selectors: [["app-home"]], decls: 29, vars: 5, consts: [[1, "home-content", 3, "fullscreen"], ["aria-hidden", "true", 1, "bg-atmosphere"], [1, "home-wrap"], [1, "hero"], [1, "eyebrow"], [1, "title"], [1, "title-top"], [1, "title-bottom"], ["aria-hidden", "true", 1, "title-rule"], [1, "tagline"], ["aria-label", "Men\xFA principal", 1, "menu"], ["expand", "block", 1, "btn", "btn-primary", 3, "click"], ["expand", "block", "fill", "outline", 1, "btn", "btn-secondary", 3, "click", "disabled"], ["expand", "block", "fill", "clear", 1, "btn", "btn-ghost", 3, "click"], ["type", "button", 1, "rune"], [1, "footer-note"], ["aria-hidden", "true", 1, "dot"], ["type", "button", 1, "rune", 3, "click"]], template: function HomePage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-content", 0);
    \u0275\u0275element(1, "div", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "header", 3)(4, "p", 4);
    \u0275\u0275text(5, "Ascenso a la torre");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h1", 5)(7, "span", 6);
    \u0275\u0275text(8, "Slay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 7);
    \u0275\u0275text(10, "The NUVS");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(11, "div", 8);
    \u0275\u0275elementStart(12, "p", 9);
    \u0275\u0275text(13, "Forja tu mazo. Enfr\xE9ntate a lo desconocido.");
    \u0275\u0275element(14, "br");
    \u0275\u0275text(15, "Sobrevive a la torre\u2026 o cae intent\xE1ndolo.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "section", 10)(17, "ion-button", 11);
    \u0275\u0275listener("click", function HomePage_Template_ion_button_click_17_listener() {
      return ctx.startRun();
    });
    \u0275\u0275text(18, " Nueva partida ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "ion-button", 12);
    \u0275\u0275listener("click", function HomePage_Template_ion_button_click_19_listener() {
      return ctx.continueRun();
    });
    \u0275\u0275text(20, " Continuar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "ion-button", 13);
    \u0275\u0275listener("click", function HomePage_Template_ion_button_click_21_listener() {
      return ctx.openSettings();
    });
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, HomePage_Conditional_23_Template, 2, 2, "button", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "footer", 15);
    \u0275\u0275element(25, "span", 16);
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275element(28, "span", 16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275property("fullscreen", true);
    \u0275\u0275advance(19);
    \u0275\u0275property("disabled", !ctx.saved);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx.settings ? "Cerrar ajustes" : "Ajustes", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx.settings ? 23 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx.saved ? "Partida guardada en este dispositivo" : "Bienvenido, viajero");
  }
}, dependencies: [IonContent, IonButton], styles: ['\n.home-content[_ngcontent-%COMP%] {\n  --%NS%background: #0b1020;\n}\n.bg-atmosphere[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(7, 14, 29, 0.9882352941) 0%,\n      rgba(9, 16, 35, 0.862745098) 30%,\n      transparent 86%),\n    url(/assets/icon/fondo-inicio.jpeg) center/cover;\n}\n.home-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  align-content: center;\n  justify-items: center;\n  min-height: 100%;\n  width: min(660px, 55%);\n  padding: 36px 20px;\n  text-align: center;\n  color: var(--%NS%ivory);\n  animation: arrive 0.65s ease-out;\n}\n.eyebrow[_ngcontent-%COMP%], \n.footer-note[_ngcontent-%COMP%] {\n  color: #e1cda8;\n  font-size: 0.9rem;\n  letter-spacing: 0.08em;\n}\n.title[_ngcontent-%COMP%] {\n  font: bold clamp(52px, 7vw, 100px)/0.95 Georgia;\n  margin: 20px auto;\n  color: var(--%NS%gold);\n  text-shadow: 0 3px #71432b, 0 8px 24px #000;\n}\n.title-top[_ngcontent-%COMP%] {\n  display: block;\n  color: white;\n}\n.title-rule[_ngcontent-%COMP%] {\n  margin: 28px auto 20px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      var(--%NS%gold),\n      transparent);\n  height: 1px;\n  width: 80%;\n}\n.title-rule[_ngcontent-%COMP%]:after {\n  content: "";\n  display: block;\n  width: 11px;\n  height: 11px;\n  transform: translateY(-5px) rotate(45deg);\n  background: var(--%NS%gold);\n  margin: auto;\n}\n.tagline[_ngcontent-%COMP%] {\n  line-height: 1.65;\n  text-shadow: 0 1px 5px black;\n}\n.menu[_ngcontent-%COMP%] {\n  width: min(100%, 320px);\n  margin: 14px auto;\n}\n.btn[_ngcontent-%COMP%] {\n  --%NS%border-radius: 8px;\n  --%NS%color: var(--%NS%ivory);\n  --%NS%border-color: #b29a71;\n  min-height: 48px;\n  margin: 10px auto;\n  text-transform: none;\n  font: bold 18px Georgia;\n  transition: transform 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  --%NS%background: linear-gradient(#ffe5aa, #dca55b);\n  --%NS%color: #261528;\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  --%NS%background: #0b1729bd;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  filter: brightness(1.15);\n}\n@media (max-width: 760px) {\n  .home-wrap[_ngcontent-%COMP%] {\n    width: 100%;\n    background: rgba(7, 14, 29, 0.5333333333);\n  }\n  .bg-atmosphere[_ngcontent-%COMP%] {\n    background-position: 65% center;\n  }\n}\n/*# sourceMappingURL=home.page.css.map */'] });
var HomePage = _HomePage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePage, [{
    type: Component,
    args: [{ selector: "app-home", standalone: true, imports: [IonContent, IonButton], template: `<ion-content [fullscreen]="true" class="home-content">
  <div class="bg-atmosphere" aria-hidden="true"></div>

  <div class="home-wrap">
    <header class="hero">
      <p class="eyebrow">Ascenso a la torre</p>
      <h1 class="title">
        <span class="title-top">Slay</span>
        <span class="title-bottom">The NUVS</span>
      </h1>
      <div class="title-rule" aria-hidden="true"></div>
      <p class="tagline">Forja tu mazo. Enfr\xE9ntate a lo desconocido.<br />Sobrevive a la torre\u2026 o cae intent\xE1ndolo.</p>
    </header>

    <section class="menu" aria-label="Men\xFA principal">
      <ion-button expand="block" class="btn btn-primary" (click)="startRun()"> Nueva partida </ion-button>
      <ion-button expand="block" fill="outline" class="btn btn-secondary" [disabled]="!saved" (click)="continueRun()">
        Continuar
      </ion-button>
      <ion-button expand="block" fill="clear" class="btn btn-ghost" (click)="openSettings()">
        {{ settings ? 'Cerrar ajustes' : 'Ajustes' }}
      </ion-button>
      @if (settings) {
      <button class="rune" type="button" [attr.aria-pressed]="reduced" (click)="toggleMotion()">
        Reducir movimiento \xB7 {{ reduced ? 'S\xED' : 'No' }}
      </button>
      }
    </section>

    <footer class="footer-note">
      <span class="dot" aria-hidden="true"></span>
      <span>{{ saved ? 'Partida guardada en este dispositivo' : 'Bienvenido, viajero' }}</span>
      <span class="dot" aria-hidden="true"></span>
    </footer>
  </div>
</ion-content>
`, styles: ['/* src/app/home/home.page.scss */\n.home-content {\n  --background: #0b1020;\n}\n.bg-atmosphere {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(7, 14, 29, 0.9882352941) 0%,\n      rgba(9, 16, 35, 0.862745098) 30%,\n      transparent 86%),\n    url(/assets/icon/fondo-inicio.jpeg) center/cover;\n}\n.home-wrap {\n  position: relative;\n  display: grid;\n  align-content: center;\n  justify-items: center;\n  min-height: 100%;\n  width: min(660px, 55%);\n  padding: 36px 20px;\n  text-align: center;\n  color: var(--ivory);\n  animation: arrive 0.65s ease-out;\n}\n.eyebrow,\n.footer-note {\n  color: #e1cda8;\n  font-size: 0.9rem;\n  letter-spacing: 0.08em;\n}\n.title {\n  font: bold clamp(52px, 7vw, 100px)/0.95 Georgia;\n  margin: 20px auto;\n  color: var(--gold);\n  text-shadow: 0 3px #71432b, 0 8px 24px #000;\n}\n.title-top {\n  display: block;\n  color: white;\n}\n.title-rule {\n  margin: 28px auto 20px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      var(--gold),\n      transparent);\n  height: 1px;\n  width: 80%;\n}\n.title-rule:after {\n  content: "";\n  display: block;\n  width: 11px;\n  height: 11px;\n  transform: translateY(-5px) rotate(45deg);\n  background: var(--gold);\n  margin: auto;\n}\n.tagline {\n  line-height: 1.65;\n  text-shadow: 0 1px 5px black;\n}\n.menu {\n  width: min(100%, 320px);\n  margin: 14px auto;\n}\n.btn {\n  --border-radius: 8px;\n  --color: var(--ivory);\n  --border-color: #b29a71;\n  min-height: 48px;\n  margin: 10px auto;\n  text-transform: none;\n  font: bold 18px Georgia;\n  transition: transform 0.2s;\n}\n.btn-primary {\n  --background: linear-gradient(#ffe5aa, #dca55b);\n  --color: #261528;\n}\n.btn-secondary {\n  --background: #0b1729bd;\n}\n.btn:hover {\n  transform: translateY(-2px);\n  filter: brightness(1.15);\n}\n@media (max-width: 760px) {\n  .home-wrap {\n    width: 100%;\n    background: rgba(7, 14, 29, 0.5333333333);\n  }\n  .bg-atmosphere {\n    background-position: 65% center;\n  }\n}\n/*# sourceMappingURL=home.page.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomePage, { className: "HomePage", filePath: "src/app/home/home.page.ts", lineNumber: 17 });
})();
export {
  HomePage
};
//# debugId=c83e5e82-64e3-578f-bce9-ddb3f883d5eb
//# sourceMappingURL=home.page-RZR76SMS.js.map
