import { Component } from '@angular/core';
import { TodoService } from '../../service/todo-service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private todoService: TodoService,
    private router: Router,
  ) {}

  async onLogin() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }
    this.loading = true;
    this.errorMessage = ''; //reset error mesasge

    try {
      await this.todoService.signIn(this.email, this.password);

      await this.router.navigateByUrl('/task'); // Changed to navigateByUrl
    } catch (error: any) {
      this.errorMessage = error.mesasge || 'Login failed. Please try again.';
    } finally {
      this.loading = false;
    }
  }
}
