# Cofre interactivo · Plan de implementación

[Diseño aprobado](../specs/2026-12-21-cofre-interactivo-design.md). Angular, Canvas 2D, GSAP y Web Audio. El sorteo sigue en `src/app/relics.ts`. Esta iteración afecta únicamente a la presentación y la interacción de la sala del tesoro.

## Casos que deben quedar cubiertos

- La primera pulsación guarda el premio y conserva el color blanco durante el impacto.
- Una pulsación durante una transición no avanza ni repite el sorteo.
- Al recargar entre dos golpes se recupera directamente el resultado.
- El sonido puede silenciarse y su ausencia nunca bloquea el cofre.
- Se puede completar cada secuencia con el teclado y con movimiento reducido.

## Pasos

- [x] Probar los cuatro resultados en `src/app/treasure-page/treasure-page.component.spec.ts`. Separar premio y etapa visible en `treasure-page.component.ts` y bloquear la entrada durante cada transición.
- [x] Dibujar el cofre y su bisagra en `chest-art.ts`, coordinar golpes y revelación en `chest-scene.ts`. Verificar encuadre y luz con capturas de Chrome.
- [x] Sintetizar los efectos en `chest-audio.ts` y sincronizarlos con los impactos. Desconectar audio y animaciones al salir.
- [x] Integrar controles, resultado y accesibilidad en la plantilla y las hojas de estilo. Ejecutar `npm run test:unit`, compilar fuera de www y probar en móvil y escritorio con `e2e/treasure.spec.ts`.
