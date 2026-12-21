import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonContent, ModalController } from '@ionic/angular';

import {
  ModalHomePageComponent,
  type NewGamePlayerData,
} from '../components/modal-home-page/modal-home-page.component';
import { RUN_KEY, savedCards } from '../game-page/cards';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton],
})
export class HomePage {
  private readonly router = inject(Router);
  private readonly modalCtrl = inject(ModalController);

  //se carga al hacer nueva partida
  async startRun(): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: ModalHomePageComponent,
      cssClass: 'identity',
    });
    await modal.present();

    const { data, role } = await modal.onWillDismiss<NewGamePlayerData>();

    //hace a la hora de q el usuario le de confirmar
    if (role === 'confirm' && data) {
      localStorage.setItem('player_data', JSON.stringify(data));
      for (const key of [RUN_KEY, 'map.current', 'map.rooms', 'map.pending', 'map.bonus', 'map.encounter'])
        localStorage.removeItem(key);
      this.router.navigate(['/map']);
    }
  }

  settings = false;
  reduced = localStorage.getItem('reduceMotion') === 'true';
  get saved(): boolean {
    return !!localStorage.getItem('player_data');
  }
  continueRun(): void {
    const room = savedCards()?.offers.length ? '/game' : localStorage.getItem('map.pending');
    void this.router.navigateByUrl(room === '/game' || room === '/rest' || room === '/treasure' ? room : '/map');
  }
  openSettings(): void {
    this.settings = !this.settings;
  }
  toggleMotion(): void {
    this.reduced = !this.reduced;
    document.documentElement.classList.toggle('still', this.reduced);
    localStorage.setItem('reduceMotion', String(this.reduced));
  }
}
