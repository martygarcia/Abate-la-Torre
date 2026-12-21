import { type CardDef, effect } from './cards';

export class CombatEffects {
  free = 0;
  discount = 0;
  thorns = 0;
  retain = false;
  reserve = 0;
  attacked = false;

  strength = 0;
  armor = 0;
  venom = 0;
  lifesteal = 0;
  firstAttack = 1;
  turnBlock = 0;
  turnEnergy = 0;
  rhythm = 0;
  rhythmCount = 0;

  cost(card: CardDef): number {
    return this.free ? 0 : Math.max(0, card.cost - this.discount);
  }

  spend(card: CardDef): number {
    const cost = this.cost(card);
    if (this.free) this.free--;
    this.discount = 0;
    return cost;
  }

  // Los beneficios de una carta se activan después de resolver sus golpes.
  resolve(card: CardDef): number {
    let energy = effect(card, 'gain_energy');
    if (this.rhythm && ++this.rhythmCount === 3) {
      energy += this.rhythm;
      this.rhythmCount = 0;
    }
    this.free += effect(card, 'next_card_free');
    this.discount += effect(card, 'discount');
    this.thorns += effect(card, 'thorns');
    this.retain ||= !!effect(card, 'retain_block');
    this.reserve += effect(card, 'reserve');
    this.strength += effect(card, 'strength');
    this.armor += effect(card, 'armor');
    this.venom += effect(card, 'venom');
    this.lifesteal += effect(card, 'lifesteal');
    this.firstAttack = Math.max(this.firstAttack, effect(card, 'first_attack'));
    this.turnBlock += effect(card, 'turn_block');
    this.turnEnergy += effect(card, 'turn_energy');
    this.rhythm += effect(card, 'rhythm');
    this.attacked ||=
      card.type === 'attack' &&
      (card.damage > 0 || !!effect(card, 'block_damage') || !!effect(card, 'detonate_poison'));
    return energy;
  }

  nextTurn(block: number): { block: number; bonus: number } {
    const nextBlock = (this.retain ? block : 0) + this.turnBlock;
    const bonus = this.reserve + this.turnEnergy;
    this.free = this.discount = this.thorns = this.reserve = 0;
    this.attacked = this.retain = false;
    return { block: nextBlock, bonus };
  }

  get labels(): string[] {
    return [
      this.free && 'Gratis ×' + this.free,
      this.discount && 'Coste −' + this.discount,
      this.thorns && 'Espinas ' + this.thorns,
      this.retain && 'Conserva bloqueo',
      this.reserve && 'Reserva +' + this.reserve,
      this.strength && 'Fuerza +' + this.strength,
      this.armor && 'Armadura +' + this.armor,
      this.venom && 'Veneno por golpe +' + this.venom,
      this.lifesteal && 'Vida por baja +' + this.lifesteal,
      this.firstAttack > 1 && !this.attacked && 'Primer ataque ×' + this.firstAttack,
      this.turnBlock && 'Bloqueo por turno +' + this.turnBlock,
      this.turnEnergy && 'Energía por turno +' + this.turnEnergy,
      this.rhythm && 'Ritmo ' + this.rhythmCount + '/3',
    ].filter((label): label is string => typeof label === 'string');
  }
}
