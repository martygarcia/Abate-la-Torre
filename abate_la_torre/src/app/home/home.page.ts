import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonContent, ModalController } from '@ionic/angular';

import {
  ModalHomePageComponent,
  type NewGamePlayerData,
} from '../components/modal-home-page/modal-home-page.component';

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
    });
    await modal.present();

    const { data, role } = await modal.onWillDismiss<NewGamePlayerData>();

    //hace a la hora de q el usuario le de confirmar 
    if (role === 'confirm' && data) {
      localStorage.setItem('player_data', JSON.stringify(data));
      // TODO: navegar a la pantalla de nueva partida
      console.log('Datos guardados en localStorage:', data);
      this.router.navigate(['/map']);
    }
  }


  //ha de buscar dentro de localsorage si hay progresion en caso de q si la 
  //haya tiene q cargar su anteior partida 
  continueRun(): void {
    // TODO: cargar desde localStorage y navegar
    console.log('Continuar partida (pendiente)');
  }

  openSettings(): void {
    // TODO: navegar a ajustes
    console.log('Ajustes');
  }
}
