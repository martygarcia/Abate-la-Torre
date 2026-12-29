import { inject } from '@angular/core';
import { Router } from '@angular/router';
import type { Routes, UrlTree } from '@angular/router';

import { environment } from '../environments/environment';

import { savedCards } from './game-page/cards';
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
    canActivate: [
      (): boolean | UrlTree => {
        const pending = localStorage.getItem('map.pending');
        if (pending === '/rest' || pending === '/treasure') return inject(Router).parseUrl(pending);
        const saved = savedCards();
        return saved && !saved.offers.length && saved.room === localStorage.getItem('map.current')
          ? inject(Router).parseUrl('/map')
          : true;
      },
    ],
    loadComponent: () => import('./game-page/game-page.component').then((m) => m.GamePageComponent),
  },
  {
    path: 'map',
    canActivate: [
      (): boolean | UrlTree => {
        const pending = localStorage.getItem('map.pending');
        if (pending === '/rest') return inject(Router).parseUrl('/rest');
        const saved = savedCards();
        const completed = saved?.room === localStorage.getItem('map.current') && !saved?.offers.length;
        return saved?.offers.length || (pending === '/game' && !completed) ? inject(Router).parseUrl('/game') : true;
      },
    ],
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
