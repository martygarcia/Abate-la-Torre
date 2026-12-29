import { Component, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { readHealth } from '../run-health';
import { ChestAudio } from '../treasure-page/chest-audio';

export type MapNodeType = 'start' | 'battle' | 'rest' | 'treasure' | 'elite' | 'boss';

export interface MapNode {
  id: string;
  /** Posición horizontal en % (0 = izquierda, 100 = derecha) */
  x: number;
  /** Posición vertical en % (0 = arriba, 100 = abajo) */
  y: number;
  type: MapNodeType;
}

export interface MapEdge {
  from: string;
  to: string;
}

interface MapLine {
  id: string;
  /** Nodo del que sale la línea: permite iluminar sólo los movimientos posibles. */
  from: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

// Probabilidad de sala intermedia: battle 4/10, rest 2/10, treasure 2/10, elite 2/10
function rollType(): MapNodeType {
  const roll = Math.random() * 10;
  if (roll < 4) return 'battle';
  if (roll < 6) return 'rest';
  if (roll < 8) return 'treasure';
  return 'elite';
}

function rollTypeFirst(): MapNodeType {
  const roll = Math.random() * 10;
  if (roll < 6) return 'battle';
  if (roll < 8) return 'treasure';
  return 'elite';
}

@Component({
  selector: 'app-map-page',
  templateUrl: './map-page.component.html',
  styleUrls: ['./map-page.component.scss'],
  imports: [RouterLink],
})
export class MapPageComponent {
  private readonly chestAudio = inject(ChestAudio);
  // Mapa de abajo (inicio) arriba (jefe), con bifurcaciones y re-encuentros

  // 1 node, tienen que hacerse random más adelante
  readonly nodes: MapNode[] = [
    { id: 'start', x: 46, y: 7, type: 'start' },

    { id: 'a1', x: 20, y: 17, type: rollTypeFirst() },
    { id: 'a2', x: 52, y: 17, type: rollTypeFirst() },
    { id: 'a3', x: 80, y: 17, type: rollTypeFirst() },

    { id: 'b1', x: 10, y: 27, type: rollType() },
    { id: 'b2', x: 36, y: 27, type: rollType() },
    { id: 'b3', x: 62, y: 27, type: rollType() },
    { id: 'b4', x: 87, y: 27, type: rollType() },

    { id: 'c1', x: 24, y: 37, type: rollType() },
    { id: 'c2', x: 50, y: 37, type: rollType() },
    { id: 'c3', x: 76, y: 37, type: rollType() },

    { id: 'd1', x: 14, y: 47, type: rollType() },
    { id: 'd2', x: 42, y: 47, type: rollType() },
    { id: 'd3', x: 68, y: 47, type: rollType() },
    { id: 'd4', x: 90, y: 47, type: rollType() },

    { id: 'e1', x: 26, y: 57, type: rollType() },
    { id: 'e2', x: 55, y: 57, type: rollType() },
    { id: 'e3', x: 82, y: 57, type: rollType() },

    { id: 'f1', x: 16, y: 67, type: rollType() },
    { id: 'f2', x: 46, y: 67, type: rollType() },
    { id: 'f3', x: 74, y: 67, type: rollType() },

    { id: 'g1', x: 30, y: 77, type: rollType() },
    { id: 'g2', x: 58, y: 77, type: rollType() },
    { id: 'g3', x: 86, y: 77, type: rollType() },

    { id: 'h1', x: 40, y: 87, type: 'rest' },
    { id: 'h2', x: 68, y: 87, type: 'rest' },

    { id: 'boss', x: 52, y: 96, type: 'boss' },
  ];

  readonly edges: MapEdge[] = [
    { from: 'start', to: 'a1' },
    { from: 'start', to: 'a2' },
    { from: 'start', to: 'a3' },

    { from: 'a1', to: 'b1' },
    { from: 'a1', to: 'b2' },
    { from: 'a2', to: 'b2' },
    { from: 'a2', to: 'b3' },
    { from: 'a3', to: 'b3' },
    { from: 'a3', to: 'b4' },

    { from: 'b1', to: 'c1' },
    { from: 'b2', to: 'c1' },
    { from: 'b2', to: 'c2' },
    { from: 'b3', to: 'c2' },
    { from: 'b3', to: 'c3' },
    { from: 'b4', to: 'c3' },

    { from: 'c1', to: 'd1' },
    { from: 'c1', to: 'd2' },
    { from: 'c2', to: 'd2' },
    { from: 'c2', to: 'd3' },
    { from: 'c3', to: 'd3' },
    { from: 'c3', to: 'd4' },

    { from: 'd1', to: 'e1' },
    { from: 'd2', to: 'e1' },
    { from: 'd2', to: 'e2' },
    { from: 'd3', to: 'e2' },
    { from: 'd3', to: 'e3' },
    { from: 'd4', to: 'e3' },

    { from: 'e1', to: 'f1' },
    { from: 'e1', to: 'f2' },
    { from: 'e2', to: 'f2' },
    { from: 'e2', to: 'f3' },
    { from: 'e3', to: 'f3' },

    { from: 'f1', to: 'g1' },
    { from: 'f2', to: 'g1' },
    { from: 'f2', to: 'g2' },
    { from: 'f3', to: 'g2' },
    { from: 'f3', to: 'g3' },

    { from: 'g1', to: 'h1' },
    { from: 'g2', to: 'h1' },
    { from: 'g2', to: 'h2' },
    { from: 'g3', to: 'h2' },

    { from: 'h1', to: 'boss' },
    { from: 'h2', to: 'boss' },
  ];

  private readonly positions = new Map(this.nodes.map((n) => [n.id, n]));

  // Coordenadas (en % del lienzo) de cada "rallita" de conexión
  readonly lines: MapLine[] = this.edges.flatMap((e) => {
    const from = this.positions.get(e.from);
    const to = this.positions.get(e.to);
    if (!from || !to) {
      return [];
    }
    return [{ id: `${e.from}-${e.to}`, from: e.from, x1: from.x, y1: from.y, x2: to.x, y2: to.y }];
  });

  private static readonly STORE_KEY = 'map.current';

  /**
   * Valor de `currentId` antes de empezar: no estás en ninguna sala y el único
   * nodo que se ofrece como opción es el `start`; todo lo demás queda capado.
   */
  private static readonly IDLE = '';

  /** Sala en la que está el jugador ahora mismo. */
  currentId: string;

  readonly health = readHealth();

  readonly labels = {
    start: 'Inicio',
    rest: 'Hoguera',
    treasure: 'Tesoro',
    battle: 'Batalla',
    elite: 'Élite',
    boss: 'Jefe',
  };
  constructor() {
    afterNextRender(() => this.centerRoom());
    const rooms = localStorage.getItem('map.rooms')?.split(',');
    if (rooms?.length === this.nodes.length) {
      this.nodes.forEach((node, i) => {
        if (['battle', 'elite', 'rest', 'treasure'].includes(rooms[i]) && node.type !== 'start' && node.type !== 'boss')
          node.type = rooms[i] as MapNodeType;
      });
    }
    localStorage.setItem('map.rooms', this.nodes.map((n) => n.type).join(','));

    // Guardamos en currentId para volver y estar en el mismo piso
    // arrancamos "apagados": sólo el start será clicable.
    const saved = localStorage.getItem(MapPageComponent.STORE_KEY);
    this.currentId = saved !== null && this.positions.has(saved) ? saved : MapPageComponent.IDLE;

    // El capado sólo es correcto si TODAS las líneas van hacia delante.
    // Si alguna va hacia atrás se avisa.
    for (const edge of this.edges) {
      const from = this.positions.get(edge.from);
      const to = this.positions.get(edge.to);
      if (!from || !to) {
        console.warn(`[map] Línea inexistente: ${edge.from} -> ${edge.to}`);
      } else if (to.y <= from.y) {
        console.warn(`[map] Línea hacia atrás: ${edge.from} -> ${edge.to}`);
      }
    }
  }

  /**
   * Únicos movimientos posibles: los destinos de las líneas que salen de donde
   * estás. De aquí salen solas las tres reglas pedidas:
   *   · sólo hacia delante -> ninguna línea retrocede (comprobado en el constructor)
   *   · sólo conectados    -> hay que ser el origen de la línea
   *   · sin saltos         -> "e1 -> boss" no existe como línea, luego es imposible
   * Antes de empezar (IDLE) no hay posición, así que sólo se ofrece el `start`.
   */
  get available(): ReadonlySet<string> {
    if (this.currentId === MapPageComponent.IDLE) {
      return new Set(['start']);
    }
    return new Set(this.edges.filter((e) => e.from === this.currentId).map((e) => e.to));
  }

  /** 'current' = dónde estás · 'available' = siguiente paso · 'locked' = capado */
  stateOf(id: string): 'current' | 'available' | 'locked' {
    if (this.currentId !== MapPageComponent.IDLE && id === this.currentId) {
      return 'current';
    }
    return this.available.has(id) ? 'available' : 'locked'; // donde estabamos pasa a ser locked
  }

  /**
   * Ruta de la sala, pero sólo si el nodo es un movimiento posible.
   * `null` desactiva el <a>: no navega y no entra en el tabulador.
   * Cuando existan /rest y /treasure, añádelos aquí.
   */
  linkFor(node: MapNode): string | null {
    if (this.stateOf(node.id) !== 'available') return null;
    if (node.type === 'start') return null;
    return node.type === 'rest' || node.type === 'treasure' ? '/' + node.type : '/game';
  }

  /** Mueve al jugador. Si la sala no está conectada con una línea, no hace nada. */
  moveTo(id: string): void {
    if (!this.available.has(id)) return;
    const node = this.positions.get(id)!;
    const route = this.linkFor(node);
    if (route === '/treasure') this.chestAudio.prepare();
    if (route === '/game') localStorage.setItem('map.encounter', node.type);
    if (route) localStorage.setItem('map.pending', route);
    this.currentId = id;
    localStorage.setItem(MapPageComponent.STORE_KEY, id);
  }

  /**
   * Enter sólo actúa en las salas sin href. Si lo tienen, el navegador dispara
   * el click por su cuenta: mover aquí borraría el href antes de que el
   * navegador lo siga y se perdería la navegación.
   */
  centerRoom() {
    document.querySelector('.map-screen .map-node[data-state="current"]')?.scrollIntoView({ block: 'center' });
  }

  onEnter(node: MapNode): void {
    if (this.linkFor(node) === null) {
      this.moveTo(node.id);
    }
  }
}
