import { Component } from '@angular/core';

/**
 * "DY · DeeYash" logo drawn in gold, sized to sit inside the maroon seal.
 * The D is a double outline (built with a mask), the Y is solid and
 * knocks the D's lines out where they overlap.
 */
@Component({
  selector: 'app-monogram',
  standalone: true,
  template: `
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="dyGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f3e0b5" />
          <stop offset="1" stop-color="#cfa96c" />
        </linearGradient>

        <!-- Double-line outline of the D -->
        <mask id="dyOutline" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <text x="77" y="116" class="letter" fill="#fff" stroke="#fff" stroke-width="7">D</text>
          <text x="77" y="116" class="letter" fill="#000" stroke="#000" stroke-width="4.4">D</text>
          <text x="77" y="116" class="letter" fill="none" stroke="#fff" stroke-width="1.4">D</text>
          <text x="77" y="116" class="letter" fill="#000">D</text>
        </mask>
      </defs>

      <g transform="translate(3 -4)">
      <!-- Laurel branches -->
      <g class="laurel">
        <path d="M54 58 Q30 94 54 130" />
        <ellipse cx="40" cy="70" rx="7" ry="3.1" transform="rotate(-28 40 70)" />
        <ellipse cx="35.5" cy="84" rx="7" ry="3.1" transform="rotate(-12 35.5 84)" />
        <ellipse cx="34.5" cy="98" rx="7" ry="3.1" transform="rotate(8 34.5 98)" />
        <ellipse cx="37.5" cy="112" rx="7" ry="3.1" transform="rotate(26 37.5 112)" />
      </g>
      <g class="laurel" transform="translate(200 0) scale(-1 1)">
        <path d="M54 58 Q30 94 54 130" />
        <ellipse cx="40" cy="70" rx="7" ry="3.1" transform="rotate(-28 40 70)" />
        <ellipse cx="35.5" cy="84" rx="7" ry="3.1" transform="rotate(-12 35.5 84)" />
        <ellipse cx="34.5" cy="98" rx="7" ry="3.1" transform="rotate(8 34.5 98)" />
        <ellipse cx="37.5" cy="112" rx="7" ry="3.1" transform="rotate(26 37.5 112)" />
      </g>

      <!-- D (outlined) + Y (solid) -->
      <rect width="200" height="200" fill="url(#dyGold)" mask="url(#dyOutline)" />
      <text x="113" y="116" class="letter y">Y</text>

      <!-- Wordmark -->
      <text x="97" y="145" class="script">DeeYash</text>
      <text x="97" y="163" class="caps">DEE <tspan class="heart">♥</tspan> YASH</text>
      </g>
    </svg>
  `,
  styles: [`
    :host { display: block; }
    svg { width: 100%; height: 100%; overflow: visible; }
    .letter {
      font-family: 'Playfair Display', 'Young Serif', Georgia, serif;
      font-size: 84px;
      font-weight: 400;
      text-anchor: middle;
    }
    .y {
      fill: url(#dyGold);
      stroke: #6b2338;
      stroke-width: 3.5;
      paint-order: stroke;
    }
    .laurel path { fill: none; stroke: #d9bc85; stroke-width: 1.3; }
    .laurel ellipse { fill: #d9bc85; }
    .script {
      font-family: 'Great Vibes', cursive;
      font-size: 26px;
      fill: url(#dyGold);
      text-anchor: middle;
    }
    .caps {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 3px;
      fill: #e6cf9c;
      text-anchor: middle;
    }
    .heart { font-size: 8px; }
  `],
})
export class MonogramComponent {}
