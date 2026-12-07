import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonTitle,
  IonToolbar,
  ModalController,
} from '@ionic/angular';

export interface NewGamePlayerData {
  nombre: string;
  nickname: string;
  correo: string;
}

@Component({
  selector: 'app-modal-home-page',
  templateUrl: './modal-home-page.component.html',
  styleUrls: ['./modal-home-page.component.scss'],
  standalone: true,
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonItem,
    IonInput,
  ],
})
export class ModalHomePageComponent {
  nombre:string = '';
  nickname:string = '';
  correo:string = '';

  constructor(private readonly modalCtrl: ModalController) {}

  cancel(): void {
    this.modalCtrl.dismiss(null, 'cancel');
  }

  confirm(): void {
    const data: NewGamePlayerData = {
      nombre: this.nombre.trim(),
      nickname: this.nickname.trim(),
      correo: this.correo.trim(),
    };
    if (!data.nombre || !data.nickname || !data.correo) {
      return;
    }
    this.modalCtrl.dismiss(data, 'confirm');
  }
}
