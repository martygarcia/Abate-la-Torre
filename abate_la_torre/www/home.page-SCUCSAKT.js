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
} from "./chunk-SFHHPGIX.js";
import "./chunk-GPGADFHQ.js";
import {
  Router
} from "./chunk-V35FOWFP.js";
import {
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-4RYWMQRC.js";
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
_ModalHomePageComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalHomePageComponent, selectors: [["app-modal-home-page"]], decls: 19, vars: 4, consts: [[1, "modal-toolbar"], ["slot", "start"], ["color", "medium", 3, "click"], ["slot", "end"], [1, "confirm-btn", 3, "click", "strong"], [1, "ion-padding", "modal-content"], [1, "modal-intro"], ["lines", "full", 1, "modal-item"], ["labelPlacement", "stacked", "label", "Nombre", "placeholder", "Tu nombre", "type", "text", "autocomplete", "name", 3, "ngModelChange", "ngModel"], ["labelPlacement", "stacked", "label", "Nickname", "placeholder", "Tu apodo en la torre", "type", "text", "autocomplete", "nickname", 3, "ngModelChange", "ngModel"], ["labelPlacement", "stacked", "label", "Correo", "placeholder", "correo@ejemplo.com", "type", "email", "autocomplete", "email", 3, "ngModelChange", "ngModel"]], template: function ModalHomePageComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-buttons", 1)(3, "ion-button", 2);
    \u0275\u0275listener("click", function ModalHomePageComponent_Template_ion_button_click_3_listener() {
      return ctx.cancel();
    });
    \u0275\u0275text(4, "Cancelar");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "ion-title");
    \u0275\u0275text(6, "Nueva partida");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "ion-buttons", 3)(8, "ion-button", 4);
    \u0275\u0275listener("click", function ModalHomePageComponent_Template_ion_button_click_8_listener() {
      return ctx.confirm();
    });
    \u0275\u0275text(9, "Comenzar");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(10, "ion-content", 5)(11, "p", 6);
    \u0275\u0275text(12, "Forja tu identidad antes de entrar a la torre.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "ion-item", 7)(14, "ion-input", 8);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ModalHomePageComponent_Template_ion_input_ngModelChange_14_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.nombre, $event) || (ctx.nombre = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "ion-item", 7)(16, "ion-input", 9);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ModalHomePageComponent_Template_ion_input_ngModelChange_16_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.nickname, $event) || (ctx.nickname = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "ion-item", 7)(18, "ion-input", 10);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ModalHomePageComponent_Template_ion_input_ngModelChange_18_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.correo, $event) || (ctx.correo = $event);
      return $event;
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(8);
    \u0275\u0275property("strong", true);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx.nombre);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx.nickname);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx.correo);
    \u0275\u0275control();
  }
}, dependencies: [
  FormsModule,
  NgControlStatus,
  NgModel,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonItem,
  IonInput
], styles: ['\n[_nghost-%COMP%] {\n  --%NS%background: #0f0d0b;\n}\n.modal-toolbar[_ngcontent-%COMP%] {\n  --%NS%background:\n    linear-gradient(\n      180deg,\n      #1a1612 0%,\n      #0f0d0b 100%);\n  --%NS%color: #e8e0d4;\n  --%NS%border-color: #6b5a42;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  letter-spacing: 0.08em;\n}\n.modal-toolbar[_ngcontent-%COMP%]   ion-title[_ngcontent-%COMP%] {\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: #e8dcc8;\n}\n.confirm-btn[_ngcontent-%COMP%] {\n  --%NS%color: #c9a86c;\n  font-weight: 700;\n}\n.modal-content[_ngcontent-%COMP%] {\n  --%NS%background: #0f0d0b;\n  color: #e8e0d4;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n}\n.modal-intro[_ngcontent-%COMP%] {\n  margin: 0 0 20px;\n  font-size: 0.85rem;\n  color: #a89a86;\n  line-height: 1.5;\n}\n.modal-item[_ngcontent-%COMP%] {\n  --%NS%background: #141210;\n  --%NS%color: #e8e0d4;\n  --%NS%border-color: #4a4032;\n  --%NS%highlight-color-focused: #c9a86c;\n  margin-bottom: 8px;\n  border-radius: 2px;\n}\n.modal-item[_ngcontent-%COMP%]   ion-input[_ngcontent-%COMP%] {\n  --%NS%color: #e8e0d4;\n  --%NS%placeholder-color: #5c5346;\n}\n/*# sourceMappingURL=modal-home-page.component.css.map */'] });
var ModalHomePageComponent = _ModalHomePageComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalHomePageComponent, [{
    type: Component,
    args: [{ selector: "app-modal-home-page", standalone: true, imports: [
      FormsModule,
      IonHeader,
      IonToolbar,
      IonTitle,
      IonButtons,
      IonButton,
      IonContent,
      IonItem,
      IonInput
    ], template: '<ion-header>\r\n  <ion-toolbar class="modal-toolbar">\r\n    <ion-buttons slot="start">\r\n      <ion-button color="medium" (click)="cancel()">Cancelar</ion-button>\r\n    </ion-buttons>\r\n    <ion-title>Nueva partida</ion-title>\r\n    <ion-buttons slot="end">\r\n      <ion-button class="confirm-btn" (click)="confirm()" [strong]="true">Comenzar</ion-button>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n<ion-content class="ion-padding modal-content">\r\n  <p class="modal-intro">Forja tu identidad antes de entrar a la torre.</p>\r\n  <ion-item class="modal-item" lines="full">\r\n    <ion-input labelPlacement="stacked" label="Nombre" [(ngModel)]="nombre" placeholder="Tu nombre" type="text"\r\n      autocomplete="name"></ion-input>\r\n  </ion-item>\r\n  <ion-item class="modal-item" lines="full">\r\n    <ion-input labelPlacement="stacked" label="Nickname" [(ngModel)]="nickname" placeholder="Tu apodo en la torre"\r\n      type="text" autocomplete="nickname"></ion-input>\r\n  </ion-item>\r\n  <ion-item class="modal-item" lines="full">\r\n    <ion-input labelPlacement="stacked" label="Correo" [(ngModel)]="correo" placeholder="correo@ejemplo.com"\r\n      type="email" autocomplete="email"></ion-input>\r\n  </ion-item>\r\n</ion-content>', styles: ['/* src/app/components/modal-home-page/modal-home-page.component.scss */\n:host {\n  --background: #0f0d0b;\n}\n.modal-toolbar {\n  --background:\n    linear-gradient(\n      180deg,\n      #1a1612 0%,\n      #0f0d0b 100%);\n  --color: #e8e0d4;\n  --border-color: #6b5a42;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n  letter-spacing: 0.08em;\n}\n.modal-toolbar ion-title {\n  font-family:\n    Georgia,\n    "Times New Roman",\n    serif;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: #e8dcc8;\n}\n.confirm-btn {\n  --color: #c9a86c;\n  font-weight: 700;\n}\n.modal-content {\n  --background: #0f0d0b;\n  color: #e8e0d4;\n  font-family:\n    "Trebuchet MS",\n    "Segoe UI",\n    sans-serif;\n}\n.modal-intro {\n  margin: 0 0 20px;\n  font-size: 0.85rem;\n  color: #a89a86;\n  line-height: 1.5;\n}\n.modal-item {\n  --background: #141210;\n  --color: #e8e0d4;\n  --border-color: #4a4032;\n  --highlight-color-focused: #c9a86c;\n  margin-bottom: 8px;\n  border-radius: 2px;\n}\n.modal-item ion-input {\n  --color: #e8e0d4;\n  --placeholder-color: #5c5346;\n}\n/*# sourceMappingURL=modal-home-page.component.css.map */\n'] }]
  }], () => [{ type: ModalController }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalHomePageComponent, { className: "ModalHomePageComponent", filePath: "src/app/components/modal-home-page/modal-home-page.component.ts", lineNumber: 38 });
})();

// src/app/home/home.page.ts
var _HomePage = class _HomePage {
  constructor() {
    this.router = inject(Router);
    this.modalCtrl = inject(ModalController);
  }
  //se carga al hacer nueva partida 
  async startRun() {
    const modal = await this.modalCtrl.create({
      component: ModalHomePageComponent
    });
    await modal.present();
    const { data, role } = await modal.onWillDismiss();
    if (role === "confirm" && data) {
      localStorage.setItem("player_data", JSON.stringify(data));
      console.log("Datos guardados en localStorage:", data);
      this.router.navigate(["/map"]);
    }
  }
  //ha de buscar dentro de localsorage si hay progresion en caso de q si la 
  //haya tiene q cargar su anteior partida 
  continueRun() {
    console.log("Continuar partida (pendiente)");
  }
  openSettings() {
    console.log("Ajustes");
  }
};
_HomePage.\u0275fac = function HomePage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePage)();
};
_HomePage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomePage, selectors: [["app-home"]], decls: 28, vars: 1, consts: [[1, "home-content", 3, "fullscreen"], ["aria-hidden", "true", 1, "bg-atmosphere"], [1, "home-wrap"], [1, "hero"], [1, "eyebrow"], [1, "title"], [1, "title-top"], [1, "title-bottom"], ["aria-hidden", "true", 1, "title-rule"], [1, "tagline"], ["aria-label", "Men\xFA principal", 1, "menu"], ["expand", "block", 1, "btn", "btn-primary", 3, "click"], ["expand", "block", "fill", "outline", 1, "btn", "btn-secondary", 3, "click"], ["expand", "block", "fill", "clear", 1, "btn", "btn-ghost", 3, "click"], [1, "footer-note"], ["aria-hidden", "true", 1, "dot"]], template: function HomePage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-content", 0);
    \u0275\u0275element(1, "div", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "header", 3)(4, "p", 4);
    \u0275\u0275text(5, "Una ascensi\xF3n te espera");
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
    \u0275\u0275text(22, " Ajustes ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "footer", 14);
    \u0275\u0275element(24, "span", 15);
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26, "Bienvenido, viajero");
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "span", 15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275property("fullscreen", true);
  }
}, dependencies: [IonContent, IonButton], styles: [`@charset "UTF-8";


[_nghost-%COMP%] {
  display: block;
  height: 100%;
}
.home-content[_ngcontent-%COMP%] {
  --%NS%background: #0b0908;
  color: #e8e0d4;
  font-family:
    Georgia,
    "Times New Roman",
    serif;
}
.bg-atmosphere[_ngcontent-%COMP%] {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse 80% 60% at 50% 0%,
      rgba(120, 30, 20, 0.35) 0%,
      transparent 55%),
    radial-gradient(
      ellipse 60% 50% at 20% 80%,
      rgba(80, 20, 10, 0.25) 0%,
      transparent 50%),
    radial-gradient(
      ellipse 50% 40% at 80% 70%,
      rgba(60, 15, 8, 0.2) 0%,
      transparent 45%),
    linear-gradient(
      180deg,
      rgba(11, 9, 8, 0.7) 0%,
      rgba(18, 16, 14, 0.55) 40%,
      rgba(10, 8, 7, 0.8) 100%),
    url(/assets/icon/fondo-inicio.jpeg) center/cover no-repeat;
  z-index: 0;
}
.bg-atmosphere[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E");
  opacity: 0.5;
  mix-blend-mode: overlay;
}
.home-wrap[_ngcontent-%COMP%] {
  position: relative;
  z-index: 1;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 20px 40px;
  max-width: 520px;
  margin: 0 auto;
  text-align: center;
}
.hero[_ngcontent-%COMP%] {
  margin-bottom: 44px;
}
.eyebrow[_ngcontent-%COMP%] {
  font-family:
    "Trebuchet MS",
    "Segoe UI",
    sans-serif;
  font-size: 0.72rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #b89b6a;
  margin: 0 0 20px;
}
.title[_ngcontent-%COMP%] {
  margin: 0;
  line-height: 0.85;
  font-weight: 700;
  text-transform: uppercase;
  color: #e8dcc8;
  text-shadow:
    0 2px 0 #3a1c14,
    0 4px 12px rgba(0, 0, 0, 0.8),
    0 0 40px rgba(180, 60, 30, 0.15);
}
.title-top[_ngcontent-%COMP%] {
  display: block;
  font-size: clamp(2.8rem, 11vw, 5.2rem);
  letter-spacing: 0.08em;
}
.title-bottom[_ngcontent-%COMP%] {
  display: block;
  font-size: clamp(2.2rem, 9vw, 4.2rem);
  letter-spacing: 0.14em;
  color: #c9a86c;
  margin-top: 8px;
}
.title-rule[_ngcontent-%COMP%] {
  width: min(220px, 60%);
  height: 2px;
  margin: 24px auto 20px;
  background:
    linear-gradient(
      90deg,
      transparent,
      #8b5a2b,
      #d4b87a,
      #8b5a2b,
      transparent);
}
.tagline[_ngcontent-%COMP%] {
  margin: 0;
  font-family:
    "Trebuchet MS",
    "Segoe UI",
    sans-serif;
  font-size: 0.95rem;
  line-height: 1.7;
  color: #a89a86;
  max-width: 360px;
  margin-left: auto;
  margin-right: auto;
}
.menu[_ngcontent-%COMP%] {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.btn[_ngcontent-%COMP%] {
  --%NS%border-radius: 2px;
  height: 52px;
  font-family:
    "Trebuchet MS",
    "Segoe UI",
    sans-serif;
  font-size: 0.85rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-weight: 700;
}
.btn-primary[_ngcontent-%COMP%] {
  --%NS%background:
    linear-gradient(
      180deg,
      #6b2418 0%,
      #4a1810 100%);
  --%NS%background-activated:
    linear-gradient(
      180deg,
      #7d2c1e 0%,
      #5a1e14 100%);
  --%NS%background-hover:
    linear-gradient(
      180deg,
      #7d2c1e 0%,
      #5a1e14 100%);
  --%NS%color: #f0e6d6;
  --%NS%border-width: 1px;
  --%NS%border-style: solid;
  --%NS%border-color: #c9a86c;
  --%NS%box-shadow: 0 4px 0 #2a0f0a, 0 8px 24px rgba(0, 0, 0, 0.5);
}
.btn-secondary[_ngcontent-%COMP%] {
  --%NS%color: #d4c4a8;
  --%NS%border-color: #6b5a42;
  --%NS%border-width: 1px;
  --%NS%background-activated: rgba(107, 90, 66, 0.15);
  --%NS%background-hover: rgba(107, 90, 66, 0.1);
  --%NS%box-shadow: none;
}
.btn-ghost[_ngcontent-%COMP%] {
  --%NS%color: #8a7d6a;
  letter-spacing: 0.12em;
  font-weight: 600;
}
.btn-ghost[_ngcontent-%COMP%]::part(native) {
  text-decoration: underline;
  text-underline-offset: 6px;
  text-decoration-color: rgba(138, 125, 106, 0.5);
}
.footer-note[_ngcontent-%COMP%] {
  margin-top: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-family:
    "Trebuchet MS",
    "Segoe UI",
    sans-serif;
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #6b5f50;
}
.dot[_ngcontent-%COMP%] {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #6b5f50;
}
@keyframes _ngcontent-%COMP%_btn-rise {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.menu[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {
  animation: _ngcontent-%COMP%_btn-rise 0.6s ease both;
}
.menu[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]:nth-child(1) {
  animation-delay: 0.1s;
}
.menu[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]:nth-child(2) {
  animation-delay: 0.25s;
}
.menu[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]:nth-child(3) {
  animation-delay: 0.4s;
}
.btn[_ngcontent-%COMP%] {
  transition: transform 0.25s ease, letter-spacing 0.3s ease;
}
.btn[_ngcontent-%COMP%]::part(native) {
  position: relative;
  overflow: hidden;
  transition: color 0.3s ease, border-color 0.3s ease;
}
.btn[_ngcontent-%COMP%]::part(native)::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: -60%;
  width: 40%;
  transform: skewX(-20deg);
  background:
    linear-gradient(
      90deg,
      transparent,
      rgba(255, 243, 212, 0.35),
      transparent);
  pointer-events: none;
  transition: left 0.7s ease;
}
@media (hover: hover) {
  .btn[_ngcontent-%COMP%]:hover::part(native)::before {
    left: 130%;
  }
  .btn-primary[_ngcontent-%COMP%]:hover {
    transform: translateY(-3px);
    letter-spacing: 0.22em;
    --%NS%border-color: #f0d9a0;
    --%NS%box-shadow:
      0 7px 0 #2a0f0a,
      0 14px 30px rgba(0, 0, 0, 0.55),
      0 0 22px rgba(201, 168, 108, 0.35);
  }
  .btn-secondary[_ngcontent-%COMP%]:hover {
    transform: translateY(-2px);
    letter-spacing: 0.22em;
    --%NS%color: #f0e6d6;
    --%NS%border-color: #c9a86c;
    --%NS%background-hover: rgba(201, 168, 108, 0.14);
    --%NS%box-shadow: 0 0 20px rgba(201, 168, 108, 0.22);
  }
  .btn-ghost[_ngcontent-%COMP%]:hover {
    --%NS%color: #d4b87a;
    letter-spacing: 0.2em;
  }
  .btn-ghost[_ngcontent-%COMP%]:hover::part(native) {
    text-decoration-color: #d4b87a;
  }
}
.btn-primary[_ngcontent-%COMP%]:active {
  transform: translateY(1px);
  --%NS%box-shadow: 0 2px 0 #2a0f0a, 0 4px 12px rgba(0, 0, 0, 0.5);
}
.btn-secondary[_ngcontent-%COMP%]:active, 
.btn-ghost[_ngcontent-%COMP%]:active {
  transform: scale(0.98);
}
.btn-primary.ion-focused[_ngcontent-%COMP%] {
  transform: translateY(-3px);
  --%NS%border-color: #f0d9a0;
  --%NS%box-shadow:
    0 7px 0 #2a0f0a,
    0 14px 30px rgba(0, 0, 0, 0.55),
    0 0 22px rgba(201, 168, 108, 0.35);
}
.btn-secondary.ion-focused[_ngcontent-%COMP%] {
  --%NS%border-color: #c9a86c;
  --%NS%box-shadow: 0 0 20px rgba(201, 168, 108, 0.22);
}
@media (prefers-reduced-motion: reduce) {
  .menu[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%], 
   .btn[_ngcontent-%COMP%], 
   .btn[_ngcontent-%COMP%]::part(native)::before {
    animation: none;
    transition: none;
  }
}
/*# sourceMappingURL=home.page.css.map */`] });
var HomePage = _HomePage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePage, [{
    type: Component,
    args: [{ selector: "app-home", standalone: true, imports: [IonContent, IonButton], template: '<ion-content [fullscreen]="true" class="home-content">\r\n  <div class="bg-atmosphere" aria-hidden="true"></div>\r\n\r\n  <div class="home-wrap">\r\n    <header class="hero">\r\n      <p class="eyebrow">Una ascensi\xF3n te espera</p>\r\n      <h1 class="title">\r\n        <span class="title-top">Slay</span>\r\n        <span class="title-bottom">The NUVS</span>\r\n      </h1>\r\n      <div class="title-rule" aria-hidden="true"></div>\r\n      <p class="tagline">Forja tu mazo. Enfr\xE9ntate a lo desconocido.<br />Sobrevive a la torre\u2026 o cae intent\xE1ndolo.</p>\r\n    </header>\r\n\r\n    <section class="menu" aria-label="Men\xFA principal">\r\n      <ion-button expand="block" class="btn btn-primary" (click)="startRun()">\r\n        Nueva partida\r\n      </ion-button>\r\n      <ion-button expand="block" fill="outline" class="btn btn-secondary" (click)="continueRun()">\r\n        Continuar\r\n      </ion-button>\r\n      <ion-button expand="block" fill="clear" class="btn btn-ghost" (click)="openSettings()">\r\n        Ajustes\r\n      </ion-button>\r\n    </section>\r\n\r\n    <footer class="footer-note">\r\n      <span class="dot" aria-hidden="true"></span>\r\n      <span>Bienvenido, viajero</span>\r\n      <span class="dot" aria-hidden="true"></span>\r\n    </footer>\r\n  </div>\r\n</ion-content>', styles: [`@charset "UTF-8";

/* src/app/home/home.page.scss */
:host {
  display: block;
  height: 100%;
}
.home-content {
  --background: #0b0908;
  color: #e8e0d4;
  font-family:
    Georgia,
    "Times New Roman",
    serif;
}
.bg-atmosphere {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(
      ellipse 80% 60% at 50% 0%,
      rgba(120, 30, 20, 0.35) 0%,
      transparent 55%),
    radial-gradient(
      ellipse 60% 50% at 20% 80%,
      rgba(80, 20, 10, 0.25) 0%,
      transparent 50%),
    radial-gradient(
      ellipse 50% 40% at 80% 70%,
      rgba(60, 15, 8, 0.2) 0%,
      transparent 45%),
    linear-gradient(
      180deg,
      rgba(11, 9, 8, 0.7) 0%,
      rgba(18, 16, 14, 0.55) 40%,
      rgba(10, 8, 7, 0.8) 100%),
    url(/assets/icon/fondo-inicio.jpeg) center/cover no-repeat;
  z-index: 0;
}
.bg-atmosphere::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E");
  opacity: 0.5;
  mix-blend-mode: overlay;
}
.home-wrap {
  position: relative;
  z-index: 1;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 20px 40px;
  max-width: 520px;
  margin: 0 auto;
  text-align: center;
}
.hero {
  margin-bottom: 44px;
}
.eyebrow {
  font-family:
    "Trebuchet MS",
    "Segoe UI",
    sans-serif;
  font-size: 0.72rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #b89b6a;
  margin: 0 0 20px;
}
.title {
  margin: 0;
  line-height: 0.85;
  font-weight: 700;
  text-transform: uppercase;
  color: #e8dcc8;
  text-shadow:
    0 2px 0 #3a1c14,
    0 4px 12px rgba(0, 0, 0, 0.8),
    0 0 40px rgba(180, 60, 30, 0.15);
}
.title-top {
  display: block;
  font-size: clamp(2.8rem, 11vw, 5.2rem);
  letter-spacing: 0.08em;
}
.title-bottom {
  display: block;
  font-size: clamp(2.2rem, 9vw, 4.2rem);
  letter-spacing: 0.14em;
  color: #c9a86c;
  margin-top: 8px;
}
.title-rule {
  width: min(220px, 60%);
  height: 2px;
  margin: 24px auto 20px;
  background:
    linear-gradient(
      90deg,
      transparent,
      #8b5a2b,
      #d4b87a,
      #8b5a2b,
      transparent);
}
.tagline {
  margin: 0;
  font-family:
    "Trebuchet MS",
    "Segoe UI",
    sans-serif;
  font-size: 0.95rem;
  line-height: 1.7;
  color: #a89a86;
  max-width: 360px;
  margin-left: auto;
  margin-right: auto;
}
.menu {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.btn {
  --border-radius: 2px;
  height: 52px;
  font-family:
    "Trebuchet MS",
    "Segoe UI",
    sans-serif;
  font-size: 0.85rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-weight: 700;
}
.btn-primary {
  --background:
    linear-gradient(
      180deg,
      #6b2418 0%,
      #4a1810 100%);
  --background-activated:
    linear-gradient(
      180deg,
      #7d2c1e 0%,
      #5a1e14 100%);
  --background-hover:
    linear-gradient(
      180deg,
      #7d2c1e 0%,
      #5a1e14 100%);
  --color: #f0e6d6;
  --border-width: 1px;
  --border-style: solid;
  --border-color: #c9a86c;
  --box-shadow: 0 4px 0 #2a0f0a, 0 8px 24px rgba(0, 0, 0, 0.5);
}
.btn-secondary {
  --color: #d4c4a8;
  --border-color: #6b5a42;
  --border-width: 1px;
  --background-activated: rgba(107, 90, 66, 0.15);
  --background-hover: rgba(107, 90, 66, 0.1);
  --box-shadow: none;
}
.btn-ghost {
  --color: #8a7d6a;
  letter-spacing: 0.12em;
  font-weight: 600;
}
.btn-ghost::part(native) {
  text-decoration: underline;
  text-underline-offset: 6px;
  text-decoration-color: rgba(138, 125, 106, 0.5);
}
.footer-note {
  margin-top: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-family:
    "Trebuchet MS",
    "Segoe UI",
    sans-serif;
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #6b5f50;
}
.dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #6b5f50;
}
@keyframes btn-rise {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.menu .btn {
  animation: btn-rise 0.6s ease both;
}
.menu .btn:nth-child(1) {
  animation-delay: 0.1s;
}
.menu .btn:nth-child(2) {
  animation-delay: 0.25s;
}
.menu .btn:nth-child(3) {
  animation-delay: 0.4s;
}
.btn {
  transition: transform 0.25s ease, letter-spacing 0.3s ease;
}
.btn::part(native) {
  position: relative;
  overflow: hidden;
  transition: color 0.3s ease, border-color 0.3s ease;
}
.btn::part(native)::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: -60%;
  width: 40%;
  transform: skewX(-20deg);
  background:
    linear-gradient(
      90deg,
      transparent,
      rgba(255, 243, 212, 0.35),
      transparent);
  pointer-events: none;
  transition: left 0.7s ease;
}
@media (hover: hover) {
  .btn:hover::part(native)::before {
    left: 130%;
  }
  .btn-primary:hover {
    transform: translateY(-3px);
    letter-spacing: 0.22em;
    --border-color: #f0d9a0;
    --box-shadow:
      0 7px 0 #2a0f0a,
      0 14px 30px rgba(0, 0, 0, 0.55),
      0 0 22px rgba(201, 168, 108, 0.35);
  }
  .btn-secondary:hover {
    transform: translateY(-2px);
    letter-spacing: 0.22em;
    --color: #f0e6d6;
    --border-color: #c9a86c;
    --background-hover: rgba(201, 168, 108, 0.14);
    --box-shadow: 0 0 20px rgba(201, 168, 108, 0.22);
  }
  .btn-ghost:hover {
    --color: #d4b87a;
    letter-spacing: 0.2em;
  }
  .btn-ghost:hover::part(native) {
    text-decoration-color: #d4b87a;
  }
}
.btn-primary:active {
  transform: translateY(1px);
  --box-shadow: 0 2px 0 #2a0f0a, 0 4px 12px rgba(0, 0, 0, 0.5);
}
.btn-secondary:active,
.btn-ghost:active {
  transform: scale(0.98);
}
.btn-primary.ion-focused {
  transform: translateY(-3px);
  --border-color: #f0d9a0;
  --box-shadow:
    0 7px 0 #2a0f0a,
    0 14px 30px rgba(0, 0, 0, 0.55),
    0 0 22px rgba(201, 168, 108, 0.35);
}
.btn-secondary.ion-focused {
  --border-color: #c9a86c;
  --box-shadow: 0 0 20px rgba(201, 168, 108, 0.22);
}
@media (prefers-reduced-motion: reduce) {
  .menu .btn,
  .btn,
  .btn::part(native)::before {
    animation: none;
    transition: none;
  }
}
/*# sourceMappingURL=home.page.css.map */
`] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomePage, { className: "HomePage", filePath: "src/app/home/home.page.ts", lineNumber: 17 });
})();
export {
  HomePage
};
//# debugId=01945f21-e225-50b9-87de-a69f21b21831
//# sourceMappingURL=home.page-SCUCSAKT.js.map
