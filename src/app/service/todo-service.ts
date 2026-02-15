import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Observable, from, map } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Task {
  id: string;
  title: string;
  date: string;
  estimatedCompletion: string;
  description: string;
  done: boolean;
}

interface SupabaseTask {
  id: string;
  title: string;
  date: string;
  estimated_completion: string;
  description: string;
  done: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  // Convert Supabase format to Task format
  private mapToTask(supabaseTask: SupabaseTask): Task {
    return {
      id: supabaseTask.id,
      title: supabaseTask.title,
      date: supabaseTask.date,
      estimatedCompletion: supabaseTask.estimated_completion,
      description: supabaseTask.description,
      done: supabaseTask.done,
    };
  }

  // Convert my Task format to Supabase format
  private mapToSupabaseTask(task: Partial<Task>): Partial<SupabaseTask> {
    const supabaseTask: any = {
      title: task.title,
      date: task.date,
      description: task.description,
      done: task.done,
    };

    if (task.estimatedCompletion !== undefined) {
      supabaseTask.estimated_completion = task.estimatedCompletion;
    }

    return supabaseTask;
  }

  getTasks(): Observable<Task[]> {
    return from(
      this.supabase.from('tasks').select('*').order('created_at', { ascending: false }),
    ).pipe(
      map(({ data, error }) => {
        if (error) throw error;
        return (data as SupabaseTask[]).map((t) => this.mapToTask(t));
      }),
    );
  }

  setTasks(task: Task): Observable<Task> {
    const supabaseTask = this.mapToSupabaseTask(task);

    return from(this.supabase.from('tasks').insert([supabaseTask]).select().single()).pipe(
      map(({ data, error }) => {
        if (error) throw error;
        return this.mapToTask(data as SupabaseTask);
      }),
    );
  }

  deleteTask(id: string): Observable<void> {
    return from(this.supabase.from('tasks').delete().eq('id', id)).pipe(
      map(({ error }) => {
        if (error) throw error;
        return;
      }),
    );
  }

  getSelectedTask(id: string): Observable<Task> {
    return from(this.supabase.from('tasks').select('*').eq('id', id).single()).pipe(
      map(({ data, error }) => {
        if (error) throw error;
        return this.mapToTask(data as SupabaseTask);
      }),
    );
  }

  updateTask(id: string, task: Task): Observable<Task> {
    const supabaseTask = this.mapToSupabaseTask(task);

    return from(
      this.supabase.from('tasks').update(supabaseTask).eq('id', id).select().single(),
    ).pipe(
      map(({ data, error }) => {
        if (error) throw error;
        return this.mapToTask(data as SupabaseTask);
      }),
    );
  }
}
