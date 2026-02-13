import { ChangeDetectorRef, Component } from '@angular/core';
import { Task, TodoService } from '../service/todo-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-component',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './update-component.html',
  styleUrl: './update-component.css',
})
export class UpdateComponent {
  taskId: string = '';
  currentTask: Task | null = null;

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

  constructor(
    private todoService: TodoService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) {}

  //loading id from rouerLink navigation
  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get('id') || '';
    console.log('Task ID:', this.taskId);

    if (this.taskId) {
      this.loadTask();
    } else {
      console.error('No task ID provided');
    }
  }

  loadTask() {
    this.todoService.getSelectedTask(this.taskId).subscribe((data: Task) => {
      this.currentTask = data;
      this.taskForm.patchValue({
        title: data.title,
        date: data.date,
        estimatedCompletion: data.estimatedCompletion,
        description: data.description,
      });
      this.cdr.detectChanges();
    });
  }

  onSubmit(event?: Event) {
    event?.preventDefault(); // Prevent default form submission
    // console.log('Form valid?', this.taskForm.valid);
    if (this.taskForm.invalid) return;

    // Keep the original ID and done status
    const updatedTask: Task = {
      id: this.taskId, // Use existing ID
      done: this.currentTask?.done || false, // Keep existing done status
      title: this.taskForm.value.title!,
      date: this.taskForm.value.date!,
      estimatedCompletion: this.taskForm.value.estimatedCompletion!,
      description: this.taskForm.value.description!,
    };

    this.todoService.updateTask(this.taskId, updatedTask).subscribe({
      next: (data: Task) => {
        console.log('Update successfully', data);
        this.router.navigate(['/tasks']);
      },
      error: (error) => {
        console.error('Error details:', error);
      },
    });
  }
  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}
