# Slay The NUVS · La puerta de las brasas

## Objetivo

Dar a la portada y a las cinco pantallas una ambientación de fantasía oscura épica que encaje con las ilustraciones del juego. El alcance incluye el fondo de inicio y la música. Las reglas de combate y las partidas guardadas quedan fuera del cambio.

## Enfoques considerados

- **A · Tormenta sobre la torre.** El menú lateral deja el camino despejado y la luz fría destaca las antorchas.
- **B · La puerta de las brasas.** El jugador eligió el encuadre cercano de la fortaleza con luz de fuego y menú centrado. El título ocupa parte del camino, así que un degradado oscuro tras los botones mantiene el texto legible.

## Portada elegida

Usar la ilustración existente `fondo-inicio.jpeg` desde su ubicación real. Mantener la torre visible por encima del título dorado, con brasas discretas, «Nueva partida» en rojo oscuro con borde dorado, «Continuar» y «Ajustes». Conservar la selección de personaje, la disponibilidad de «Continuar» según la partida guardada y la preferencia de movimiento reducido.

En móvil, ajustar el recorte hacia la entrada y disponer el menú en la zona inferior. Permitir desplazamiento en pantallas bajas. Las brasas se detienen al reducir el movimiento. Mantener contraste mínimo de 4,5 a 1 en texto normal, foco visible y controles táctiles de al menos 44 × 44 píxeles.

## Propuesta musical

Cinco variaciones instrumentales originales comparten una melodía. La portada presenta cuerdas graves, el mapa añade un pulso de exploración y el combate incorpora percusión intensa. En la hoguera suena una versión pausada y el tesoro añade campanas luminosas.

Un servicio común de Angular gestiona los bucles y las transiciones suaves entre rutas. La música empieza con la primera interacción compatible del jugador, a un volumen inicial del 30 %. Abrir un diálogo conserva el tema en curso. Al ocultar la aplicación, la música se pausa y al volver respeta el silencio elegido. Si el navegador bloquea el audio, el jugador puede activarlo con el botón musical.

El botón de música en la esquina superior derecha permite silenciar y reactivar desde cualquier pantalla sin tapar controles. El deslizador de volumen se integra en Ajustes de la portada. El dispositivo recuerda ambos valores de forma independiente de la partida.

## Comprobación

Revisar el encuadre y los controles en escritorio y móvil. Probar nueva partida, continuar, las cinco rutas y la navegación rápida. Verificar los cambios musicales, la pausa en segundo plano, el silencio y el volumen tras recargar, así como la navegación con teclado y la reducción de movimiento.
