import { Component } from '@angular/core';

@Component({
  selector: 'app-camp-scene',
  templateUrl: './camp-scene.html',
  styleUrl: './camp-scene.scss',
})
export class CampSceneComponent {
  readonly sparks = Array.from({ length: 16 }, (_, i) => i);
}
