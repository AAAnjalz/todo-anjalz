import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TaskComponent } from '../task-component/task-component';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLinkActive, RouterLink, RouterOutlet],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {}
