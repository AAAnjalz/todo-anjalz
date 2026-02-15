import { Routes } from '@angular/router';
import { AddTask } from './add-task/add-task';

import { Signup } from './auth/signup/signup'; // Add signup import
import { TaskComponent } from './task-component/task-component';
import { UpdateComponent } from './update-component/update-component';
import { authGuard } from './auth/auth/auth-guard';
import { Login } from './auth/login/login';

export const routes: Routes = [
  { path: 'login', component: Login }, // Public - no guard
  { path: 'signup', component: Signup }, // Add signup route

  // Protected routes - require authentication
  {
    path: 'addtask',
    component: AddTask,
    canActivate: [authGuard], // Protect this route
  },
  {
    path: 'task',
    component: TaskComponent,
    canActivate: [authGuard], // Protect this route
  },
  {
    path: 'updateComp/:id',
    component: UpdateComponent,
    canActivate: [authGuard], // Protect this route
  },

  { path: '', redirectTo: '/login', pathMatch: 'full' }, // Redirect to login first
  { path: '**', redirectTo: '/login' }, // Unknown paths go to login
];
