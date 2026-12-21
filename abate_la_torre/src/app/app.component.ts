import { RouterOutlet } from '@angular/router';
import { Component } from '@angular/core';
import { IonApp } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, RouterOutlet],
})
export class AppComponent {
  constructor() {
    document.documentElement.classList.toggle('still', localStorage.getItem('reduceMotion') === 'true');
  }
}
