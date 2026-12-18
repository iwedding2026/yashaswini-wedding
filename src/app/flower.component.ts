import { Component, Input } from '@angular/core';

/** Five-petal blossom, matching the corner flowers on the printed card. */
@Component({
  selector: 'app-flower',
  standalone: true,
  template: `
    <svg viewBox="-50 -50 100 100" [attr.width]="size" [attr.height]="size" aria-hidden="true">
      <g class="petals">
        @for (a of angles; track a) {
          <ellipse cx="0" cy="-24" rx="13" ry="24" [attr.transform]="'rotate(' + a + ')'" />
        }
      </g>
      <circle class="core" r="10" />
      <circle class="core-dot" r="4" />
    </svg>
  `,
  styles: [`
    :host { display: inline-block; line-height: 0; }
    svg { overflow: visible; }
    .petals ellipse { fill: var(--flower-petal, #f2c2cf); opacity: .95; }
    .core { fill: var(--flower-core, #d4758f); }
    .core-dot { fill: #fff; opacity: .35; }
  `],
})
export class FlowerComponent {
  @Input() size = 72;
  readonly angles = [0, 72, 144, 216, 288];
}
