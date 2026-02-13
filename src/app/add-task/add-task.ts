import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Task, TodoService } from '../service/todo-service';

@Component({
  selector: 'app-add-task',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
  standalone: true,
})
export class AddTask {
  constructor(private todoService: TodoService) {}
  taskForm = new FormGroup({
    title: new FormControl<string | null>(null, [
      Validators.required,
      Validators.minLength(1),
      Validators.maxLength(50),
    ]),

    date: new FormControl<string | null>(null, Validators.required),

    estimatedCompletion: new FormControl<string | null>(null, Validators.required),

    description: new FormControl<string | null>(null, [
      Validators.required,
      Validators.minLength(1),
    ]),
  });

  onSubmit(event?: Event) {
    event?.preventDefault(); // Prevent default form submission
    // console.log('Form valid?', this.taskForm.valid);
    if (this.taskForm.invalid) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      done: false,
      ...this.taskForm.value,
    } as Task;

    console.log('Sending task:', newTask);

    this.todoService.setTasks(newTask).subscribe({
      next: (data: Task) => {
        console.log('Created:', data);
        this.taskForm.reset();
      },
      error: (error) => {
        console.error('Error details:', error);
      },
    });
  }
}
