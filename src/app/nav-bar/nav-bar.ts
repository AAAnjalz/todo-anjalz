import { Component } from '@angular/core';
import { Route, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TodoService } from '../service/todo-service';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLinkActive, RouterLink, RouterOutlet],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  constructor(
    private todoService: TodoService,
    private router: Router,
  ) {}

  async logout() {
    try {
      await this.todoService.signOut();
      this.router.navigate(['/login']);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }
}
