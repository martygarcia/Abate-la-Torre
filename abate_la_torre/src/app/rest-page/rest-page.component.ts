import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({ selector: 'app-rest-page', templateUrl: './rest-page.component.html', imports: [RouterLink] })
export class RestPageComponent {
  claimed = localStorage.getItem('map.pending') !== '/rest';
  claim() {
    if (this.claimed) return;
    localStorage.setItem('map.bonus', 'rest');
    localStorage.removeItem('map.pending');
    this.claimed = true;
  }
}
