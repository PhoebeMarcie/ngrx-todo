import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';
import { delay, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  constructor(protected http: HttpClient,) { }
  private mockTasks: Task[] = [
    { id: 1, title: 'Initial Task' },
    { id: 2, title: 'Second Task' },
  ];

  getTasks() {
    return of(this.mockTasks).pipe(delay(100));
  }

  fetchTodos() {
    const headers = {};
    return this.http.get('https://dummyjson.com/todos',{headers});
  }
}
