import { Component } from '@angular/core';

interface Petal {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  spin: number;
  hue: string;
}

/** Soft petals drifting down behind the content. Pure CSS animation. */
@Component({
  selector: 'app-petals',
  standalone: true,
  template: `
    @for (p of petals; track $index) {
      <span
        class="petal"
        [style.left.%]="p.left"
        [style.width.px]="p.size"
        [style.height.px]="p.size * 0.75"
        [style.background]="p.hue"
        [style.animation-duration.s]="p.duration"
        [style.animation-delay.s]="p.delay"
        [style.--drift]="p.drift + 'px'"
        [style.--spin]="p.spin + 'deg'"
      ></span>
    }
  `,
  styles: [`
    :host {
      position: fixed;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 1;
    }
    .petal {
      position: absolute;
      top: -40px;
      border-radius: 80% 0 80% 0;
      opacity: 0;
      animation-name: fall;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
      filter: blur(.3px);
    }
    @keyframes fall {
      0%   { transform: translate3d(0, 0, 0) rotate(0deg); opacity: 0; }
      10%  { opacity: .85; }
      50%  { transform: translate3d(var(--drift), 55vh, 0) rotate(calc(var(--spin) / 2)); }
      90%  { opacity: .7; }
      100% { transform: translate3d(calc(var(--drift) * -0.4), 110vh, 0) rotate(var(--spin)); opacity: 0; }
    }
  `],
})
export class PetalsComponent {
  private readonly hues = ['#f4c7d3', '#efb3c4', '#f8d9e1', '#e79bb1', '#f6cdb8'];

  readonly petals: Petal[] = Array.from({ length: 22 }, (_, i) => ({
    left: Math.random() * 100,
    size: 10 + Math.random() * 14,
    duration: 11 + Math.random() * 12,
    delay: -Math.random() * 20 + (i % 3),
    drift: (Math.random() - 0.5) * 220,
    spin: 240 + Math.random() * 480,
    hue: this.hues[i % this.hues.length],
  }));
}
