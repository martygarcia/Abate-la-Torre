import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-rest-burst',
  templateUrl: './rest-burst.html',
  styleUrls: ['./rest-burst.scss', './jackpot.scss'],
  host: { 'aria-hidden': 'true', '[attr.data-grade]': 'level()' },
})
export class RestBurstComponent {
  readonly level = input.required<number>();
  readonly points = input.required<number>();
  readonly titles = ['Descanso', 'Buen descanso', 'Gran descanso', 'Descanso épico', 'Premio máximo'];
  readonly sparks = computed(() => {
    const grade = this.level();
    const count = [6, 12, 22, 38, 72][grade];
    return Array.from({ length: count }, (_, i) => {
      const angle = i * 2.4;
      const radius = (14 + grade * 8) * (0.62 + (i % 7) / 14);
      return {
        x: Math.cos(angle) * radius + 'vmin',
        y: (grade === 1 ? -Math.abs(Math.sin(angle)) : Math.sin(angle)) * radius + 'vmin',
        delay: (i % 5) * 31 + (grade === 4 && i >= 36 ? 355 : 0),
        size: 4 + (i % 4) * 2 + grade,
      };
    });
  });
}
