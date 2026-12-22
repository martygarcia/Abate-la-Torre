# El cofre encadenado

## Experiencia

Cada golpe debe hacer que el jugador se pregunte si la tapa va a saltar o si el cofre aún puede mejorar. El jugador eligió combinar la evolución de color (A) con los golpes manuales (C). La secuencia automática deja menos control sobre el ritmo. Ocultar todo hasta el final (B) perdería la emoción de ver subir la rareza.

## Secuencia propuesta

El cofre toma como referencia el del mapa. Madera oscura con vetas, hierro remachado, cadenas tensas y un candado con runas. La luz de las brasas recorre el metal. La tapa tiene una cara interior y gira sobre la bisagra.

Un toque sobre el cofre o su botón inicia el sorteo y el primer golpe. Se puede usar también Intro o Espacio. La luz arranca en blanco. Tras cada impacto, la cerradura cede o se ilumina el siguiente color y espera otro toque. El primer golpe es idéntico para todos los premios.

| Golpe | Si se abre | Si sigue cerrado |
| --- | --- | --- |
| 1 · Blanco | Común · Chasquido, polvo de luz y brillos blancos | Las runas se encienden en verde |
| 2 · Verde | Poco común · Espiral de chispas y campanillas | Un arco violeta recorre la cadena |
| 3 · Violeta | Rara · Saltan eslabones entre rayos y un trueno | La sala se oscurece y la cerradura se vuelve dorada |
| 4 · Dorado | Jefe · Silencio breve, golpe grave, acorde coral y columnas de luz a cámara lenta | Fin |

Cada impacto dura alrededor de medio segundo. La pausa se alarga justo antes de la apertura dorada. La luz ilumina el suelo, la tapa se levanta y la reliquia sale girando. Aparecen su nombre letra a letra, la rareza y el efecto. El lector de pantalla recibe el texto completo una sola vez.

## Reglas y comprobaciones

- Mantener las 20 reliquias, sus efectos, las probabilidades iniciales de 55/28/14/3 % y la redistribución al agotarse una rareza. La puntería, la velocidad y la fuerza de los golpes no influyen.
- Guardar el premio al primer golpe y separar el color visible de la rareza sorteada. Evitar avances por doble toque durante cada impacto. Al recargar se recupera directamente el resultado guardado.
- Usar GSAP para coordinar los movimientos y Web Audio para sincronizar los sonidos desde la primera interacción. Permitir silenciar y recordar la preferencia. Funcionar sin audio y detener efectos al salir de la sala.
- Con movimiento reducido, mantener los toques y los colores sin sacudidas, destellos ni esperas. Comprobar los cuatro recorridos en móvil y escritorio, incluida la recuperación tras recargar.
