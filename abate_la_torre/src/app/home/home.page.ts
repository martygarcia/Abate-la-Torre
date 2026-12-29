import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonContent, ModalController } from '@ionic/angular';

import { environment } from '../../environments/environment';
import {
  ModalHomePageComponent,
  type NewGamePlayerData,
} from '../components/modal-home-page/modal-home-page.component';
import { RUN_KEY, savedCards } from '../game-page/cards';
import { MusicService } from '../music.service';
import { resetHealth } from '../run-health';
import { resetRelics } from '../relics';
import { ChestAudio } from '../treasure-page/chest-audio';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['./home.page.scss', './atmosphere.scss'],
  standalone: true,
  imports: [IonContent, RouterLink],
})
export class HomePage {
  readonly music = inject(MusicService);
  readonly embers = Array.from({ length: 42 }, (_, index) => ({
    left: (index * 37.42) % 100,
    bottom: ((index * 0.4142) % 1) ** 2 * 67,
    delay: -(index % 11),
    duration: 5 + (index % 7),
  }));
  readonly chestPreview = environment.chestPreview;
  private readonly router = inject(Router);
  private readonly chestAudio = inject(ChestAudio);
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
      resetRelics();
      resetHealth();
      localStorage.setItem('player_data', JSON.stringify(data));
      for (const key of [RUN_KEY, 'map.current', 'map.rooms', 'map.pending', 'map.encounter'])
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
    if (room === '/treasure') this.chestAudio.prepare();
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
