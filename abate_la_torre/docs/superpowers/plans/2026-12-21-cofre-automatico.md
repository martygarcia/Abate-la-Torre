# Apertura automática · Plan de implementación

[Diseño aprobado](../specs/2026-12-21-cofre-automatico-design.md). Se mantiene el sorteo independiente del ritmo visual.

- [ ] En `treasure-page.component.spec.ts` y `e2e/treasure.spec.ts` verificar la entrada automática, la recarga, el movimiento reducido, las cuatro rarezas y la prueba aislada.
- [ ] En `treasure-page.component.ts` iniciar la apertura tras renderizar, o al seleccionar la rareza de prueba. Retirar los botones de golpes y mostrar el progreso en la plantilla.
- [ ] En `chest-scene.ts`, `chest-art.ts` y `chest-audio.ts` sincronizar caída, salto, amago, cierre, subida y revelación en una secuencia cancelable.
- [ ] Comprobar la compilación, las pruebas y la vista de escritorio y móvil. Actualizar la copia interactiva.
