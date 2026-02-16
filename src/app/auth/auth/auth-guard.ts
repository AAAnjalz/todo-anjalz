import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TodoService } from '../../service/todo-service';

export const authGuard: CanActivateFn = async (route, state) => {
  const todoService = inject(TodoService);
  const router = inject(Router);

  const user = await todoService.getCurrentUser();

  //Checks if there's a logged in user
  if (!user) {
    // If not logged in then then redirects to /login and blocks access
    router.navigate(['/login']);
    return false;
  }

  return true;
};
