import { Component, signal } from '@angular/core';

import { NavBar } from './nav-bar/nav-bar';
import { WatermarkComponent } from './watermark/watermark';

@Component({
  selector: 'app-root',
  imports: [NavBar, WatermarkComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('todo-app');
}
