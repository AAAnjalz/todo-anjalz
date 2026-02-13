import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from '../service/todo-service';
import { Router, RouterLink } from '@angular/router';

interface Task {
  id: string;
  title: string;
  date: string;
  estimatedCompletion: string;
  description: string;
  done: boolean;
}

@Component({
  selector: 'app-task-component',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './task-component.html',
  styleUrl: './task-component.css',
})
export class TaskComponent implements OnInit {
  tasks: Task[] = [];

  constructor(
    private todoService: TodoService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.todoService.getTasks().subscribe({
      next: (data: Task[]) => {
        this.tasks = data;

        this.cdr.detectChanges(); //to load components , i am telling amgular "Hey, I just updated some data, please check the template and re-render"
      },
    });
  }

  toggleDone(task: Task) {
    task.done = !task.done;

    this.todoService.updateTask(task.id, task).subscribe((data) => {
      // console.log('Updated to', task.done);
    });
  }

  remove(task: Task) {
    this.tasks = this.tasks.filter((t) => t.id !== task.id);
  }

  get doneCount() {
    return this.tasks.filter((t) => t.done).length;
  }

  onDelete(id: string) {
    this.todoService.deleteTask(id).subscribe(() => {
      console.log('Deleted successfully');
      this.ngOnInit();
    });
  }
  update(id: string): void {
    console.log(id);
    this.router.navigate(['/updateComp', id]);
  }
}
