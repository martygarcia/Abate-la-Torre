import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { relicEffects } from '../relics';

@Component({ selector: 'app-rest-page', templateUrl: './rest-page.component.html', imports: [RouterLink] })
export class RestPageComponent {
  readonly healing = relicEffects()('vela_encendida');
  claimed = localStorage.getItem('map.pending') !== '/rest';
  claim(): void {
    if (this.claimed) return;
    if (this.healing) {
      const vitality = Number(localStorage.getItem('map.vitality')) || 0;
      localStorage.setItem('map.vitality', String(vitality + this.healing));
    }
    localStorage.setItem('map.bonus', 'rest');
    localStorage.removeItem('map.pending');
    this.claimed = true;
  }
}
