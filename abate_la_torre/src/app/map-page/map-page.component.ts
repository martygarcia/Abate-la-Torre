import { Component } from '@angular/core';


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
  imports: [],
})
export class MapPageComponent  {
  // Mapa de abajo (inicio) arriba (jefe), con bifurcaciones y re-encuentros
  
  // 1 node, tienen que hacerse random más adelante
  readonly nodes: MapNode[] = [
    { id: 'start', x: 50, y: 92, type: 'start' },

    { id: 'n1', x: 30, y: 80, type: rollType() },
    { id: 'n2', x: 70, y: 80, type: rollType() },

    { id: 'n3', x: 18, y: 68, type: rollType() },
    { id: 'n5', x: 82, y: 68, type: rollType() },

    { id: 'n6', x: 32, y: 56, type: rollType() },
    { id: 'n7', x: 68, y: 56, type: rollType() },

    { id: 'n8', x: 18, y: 44, type: rollType() },
    { id: 'n9', x: 50, y: 44, type: rollType() },

    { id: 'n11', x: 32, y: 32, type: rollType() },
    { id: 'n12', x: 68, y: 32, type: rollType() },

    { id: 'n14', x: 50, y: 20, type: rollType() },
    { id: 'n15', x: 75, y: 20, type: rollType() },

    { id: 'boss', x: 50, y: 8, type: 'boss' },
  ];

  readonly edges: MapEdge[] = [
    { from: 'start', to: 'n1' },
    { from: 'start', to: 'n2' },

    { from: 'n1', to: 'n3' },
    { from: 'n1', to: 'n4' },
    { from: 'n2', to: 'n4' },
    { from: 'n2', to: 'n5' },

    { from: 'n3', to: 'n6' },
    { from: 'n4', to: 'n6' },
    { from: 'n4', to: 'n7' },
    { from: 'n5', to: 'n7' },

    { from: 'n6', to: 'n8' },
    { from: 'n6', to: 'n9' },
    { from: 'n7', to: 'n9' },
    { from: 'n7', to: 'n10' },

    { from: 'n8', to: 'n11' },
    { from: 'n9', to: 'n11' },
    { from: 'n9', to: 'n12' },
    { from: 'n10', to: 'n12' },

    { from: 'n11', to: 'n13' },
    { from: 'n11', to: 'n14' },
    { from: 'n12', to: 'n14' },
    { from: 'n12', to: 'n15' },

    { from: 'n13', to: 'boss' },
    { from: 'n14', to: 'boss' },
    { from: 'n15', to: 'boss' },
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