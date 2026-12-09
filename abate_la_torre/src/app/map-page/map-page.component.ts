import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export type MapNodeType =
  | 'start'
  | 'battle'
  | 'rest'
  | 'treasure'
  | 'elite'
  | 'boss';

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

@Component({
  selector: 'app-map-page',
  templateUrl: './map-page.component.html',
  styleUrls: ['./map-page.component.scss'],
  imports: [RouterLink],
})
export class MapPageComponent  {
  // Mapa de abajo (inicio) arriba (jefe), con bifurcaciones y re-encuentros
  
  // 1 node, tienen que hacerse random más adelante
    readonly nodes: MapNode[] = [
    { id: 'start', x: 46, y: 7, type: 'start' },

    { id: 'a1', x: 20, y: 17, type: rollType() },
    { id: 'a2', x: 52, y: 17, type: rollType() },
    { id: 'a3', x: 80, y: 17, type: rollType() },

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

    { id: 'h1', x: 40, y: 87, type: rollType() },
    { id: 'h2', x: 68, y: 87, type: rollType() },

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
    return [{ id: `${e.from}-${e.to}`, x1: from.x, y1: from.y, x2: to.x, y2: to.y }];
  });
}