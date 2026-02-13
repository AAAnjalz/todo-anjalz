import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Task {
  id: string;
  title: string;
  date: string;
  estimatedCompletion: string;
  description: string;
  done: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  url = 'https://todo-backend-foit.onrender.com/taskList';
  constructor(private http: HttpClient) {}
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.url);
  }
  setTasks(task: Task): Observable<Task> {
    return this.http.post<Task>(this.url, task);
  }
  deleteTask(id: string) {
    return this.http.delete<void>(this.url + '/' + id);
  }
  getSelectedTask(id: string): Observable<Task> {
    return this.http.get<Task>(this.url + '/' + id);
  }
  updateTask(id: string, task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.url}/${id}`, task);
  }
}
