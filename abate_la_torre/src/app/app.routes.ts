import type { Routes } from '@angular/router';

import { environment } from '../environments/environment';

import type { TreasurePageComponent } from './treasure-page/treasure-page.component';

const treasure = (): Promise<typeof TreasurePageComponent> =>
  import('./treasure-page/treasure-page.component').then((m) => m.TreasurePageComponent);

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'game',
    loadComponent: () => import('./game-page/game-page.component').then((m) => m.GamePageComponent),
  },
  {
    path: 'map',
    loadComponent: () => import('./map-page/map-page.component').then((m) => m.MapPageComponent),
  },
  {
    path: 'rest',
    loadComponent: () => import('./rest-page/rest-page.component').then((m) => m.RestPageComponent),
  },
  {
    path: 'treasure',
    loadComponent: treasure,
  },
  ...(environment.chestPreview ? [{ path: 'test-cofres', loadComponent: treasure, data: { preview: true } }] : []),
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
