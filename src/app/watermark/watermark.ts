import { Component } from '@angular/core';

@Component({
  selector: 'app-watermark',
  standalone: true,
  imports: [],
  template: ` <div class="watermark">Made by Anjal Adhikari</div> `,
  styles: [
    `
      .watermark {
        position: fixed;
        bottom: 20px;
        right: 20px;
        font-size: 11px;
        color: rgba(255, 255, 255, 0.4); /* White with transparency */
        pointer-events: none;
        z-index: 9999;
        font-family:
          system-ui,
          -apple-system,
          sans-serif;
      }

      @media (max-width: 768px) {
        .watermark {
          bottom: 10px;
          right: 10px;
          font-size: 9px;
        }
      }
    `,
  ],
})
export class WatermarkComponent {}
