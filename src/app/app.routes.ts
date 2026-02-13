import { Routes } from '@angular/router';
import { AddTask } from './add-task/add-task';
import { NavBar } from './nav-bar/nav-bar';

import { Login } from './login/login';
import { TaskComponent } from './task-component/task-component';
import { UpdateComponent } from './update-component/update-component';

export const routes: Routes = [
  { path: 'addtask', component: AddTask }, // no navbar, standalone page
  { path: 'login', component: Login }, // no navbar, standalone page
  { path: 'task', component: TaskComponent },
  { path: 'updateComp/:id', component: UpdateComponent },
  { path: '', redirectTo: '/task', pathMatch: 'full' }, // redirect empty path to task
  { path: '**', redirectTo: '/task' }, // wildcard - redirect any unknown path to task
];
