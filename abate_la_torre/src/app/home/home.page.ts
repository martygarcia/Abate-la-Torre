import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton],
})
export class HomePage {
  constructor(private readonly router: Router) {}

  startRun(): void {
    // TODO: navegar a la pantalla de partida
    console.log('Nueva partida');
  }

  continueRun(): void {
    // TODO: navegar a la pantalla de continuar
    console.log('Continuar partida');
  }

  openSettings(): void {
    // TODO: navegar a ajustes
    console.log('Ajustes');
  }
}
