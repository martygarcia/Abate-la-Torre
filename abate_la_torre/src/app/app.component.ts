import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IonApp, IonIcon } from '@ionic/angular';
import { musicalNotes, volumeMuteOutline } from 'ionicons/icons';

import { MusicService } from './music.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrl: './app.component.scss',
  imports: [IonApp, IonIcon, RouterOutlet],
  host: {
    '(document:click)': 'music.activate()',
    '(document:keydown)': 'onKeydown($event)',
    '(document:visibilitychange)': 'music.updateVisibility()',
  },
})
export class AppComponent {
  readonly music = inject(MusicService);
  readonly icons = { musicalNotes, volumeMuteOutline };

  constructor() {
    document.documentElement.classList.toggle('still', localStorage.getItem('reduceMotion') === 'true');
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.target instanceof Element && event.target.closest('.music-toggle, .sound')) return;
    if (event.key === 'Enter' || event.key === ' ') this.music.activate();
  }
}
