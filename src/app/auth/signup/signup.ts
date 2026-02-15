import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TodoService } from '../../service/todo-service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class Signup {
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  loading: boolean = false;

  constructor(
    private todoService: TodoService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  async onSignup() {
    if (!this.email || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 character';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.loading = true;
    this.cdr.detectChanges(); // Force UI update

    try {
      await this.todoService.signUp(this.email, this.password);
      this.successMessage = 'Account created! Redirecting to login';
      this.cdr.detectChanges(); // Force UI update
      // alert('Account created');
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 2000);
    } catch (error: any) {
      this.errorMessage = error.message || 'Signup failed. Please try again.';
    } finally {
      this.loading = false;
    }
    this.cdr.detectChanges(); // Force UI update
  }
}
