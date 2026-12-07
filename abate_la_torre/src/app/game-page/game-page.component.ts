import { Component, OnInit, signal } from '@angular/core';

interface CombatEntity {
  name: string;
  hp: number;
  maxHp: number;
  block: number;
}

interface Card {
  id: number;
  name: string;
  cost: number;
  desc: string;
  art?: string;
}

interface EnemyDef {
  id: string;
  name: string;
  tier: string;
  minFloor: number;
  maxFloor: number;
  baseMaxHp: number;
  initialBlock: number;
}

@Component({
  selector: 'app-game-page',
  templateUrl: './game-page.component.html',
  styleUrls: ['./game-page.component.scss'],
  standalone: true,
  imports: [],
})
export class GamePageComponent implements OnInit {
  nickname = '';
  floor = 1;
  energy = 3;

  player: CombatEntity = {
    name: 'Viajero',
    hp: 65,
    maxHp: 80,
    block: 6,
  };

  enemies = signal<CombatEntity[]>([]);
  loadingEnemies = signal(true);
  loadError = signal(false);

  hand: Card[] = [
    { id: 1, name: 'Golpe', cost: 1, desc: 'Inflige 6 daño' },
    { id: 2, name: 'Defender', cost: 1, desc: 'Gana 5 bloqueo' },
    { id: 3, name: 'Golpe', cost: 1, desc: 'Inflige 6 daño' },
    { id: 4, name: 'Impacto', cost: 2, desc: 'Inflige 14 daño' },
    { id: 5, name: 'Defender', cost: 1, desc: 'Gana 5 bloqueo' },
  ];

  playedCardId: number | null = null;

  async ngOnInit(): Promise<void> {
    // Cargar datos del usuario desde localStorage (síncrono, disponible inmediatamente)
    const playerData = localStorage.getItem('player_data');
    if (playerData) {
      try {
        const parsedData = JSON.parse(playerData) as { nombre?: string; nickname?: string };
        this.nickname = parsedData.nickname?.trim() || parsedData.nombre?.trim() || 'Viajero';
        this.player.name = this.nickname;
      } catch {
        this.player.name = 'Viajero';
      }
    } else {
      this.player.name = 'Viajero';
    }

    // Cargar enemigos (async) con estado de carga
    this.loadingEnemies.set(true);
    this.loadError.set(false);
    try {
      //se llama a los enemigos
      const res = await fetch('assets/data/enemies.json');
      const data = (await res.json()) as { enemies: EnemyDef[] };
      
      //se filtra entre los enemigos segun su limite de floor y su tier
      const validEnemies = data.enemies.filter(
        (e) => e.tier === 'normal' && this.floor >= e.minFloor && this.floor <= e.maxFloor
      );

      //se eligen 2 enemigos aleatorios de los validos
      const picked = validEnemies.sort(() => 0.5 - Math.random()).slice(0, 2);

      //se monta los enemigos 
      const mapped = picked.map((e) => ({
        name: e.name,
        hp: e.baseMaxHp,
        maxHp: e.baseMaxHp,
        block: e.initialBlock,
      }));
      this.enemies.set(mapped.length > 0 ? mapped : [{ name: 'Esbirro de la Torre', hp: 40, maxHp: 40, block: 0 }]);
    } catch {
      this.loadError.set(true);
      this.enemies.set([{ name: 'Esbirro de la Torre', hp: 40, maxHp: 40, block: 0 }]);
    } finally {
      this.loadingEnemies.set(false);
    }
  }

  playCard(card: Card): void {
    this.playedCardId = card.id;
    setTimeout(() => {
      this.hand = this.hand.filter((c) => c.id !== card.id);
      this.playedCardId = null;
    }, 350);
  }

  //se calcula el % real de vida 
  hpPercent(entity: CombatEntity): number {
    return Math.max(0, Math.min(100, (entity.hp / entity.maxHp) * 100));
  }
}
