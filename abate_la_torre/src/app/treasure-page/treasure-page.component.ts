import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({ selector: 'app-treasure-page', templateUrl: './treasure-page.component.html', imports: [RouterLink] })
export class TreasurePageComponent {
  claimed = localStorage.getItem('map.pending') !== '/treasure';
  claim() {
    if (this.claimed) return;
    localStorage.setItem('map.bonus', 'treasure');
    localStorage.removeItem('map.pending');
    this.claimed = true;
  }
}
