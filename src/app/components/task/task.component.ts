import { Component } from '@angular/core';
import { AppState } from '../../store/app.state';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Task } from '../../models/task.model';
import * as TaskActions from '../../store/task/task.actions';
import { TaskService } from '../../services/task.service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.component.html',
  styleUrl: './task.component.scss'
})
export class TaskComponent {


  tasks$:Observable<Task[]>
  newTitle:string = '';

  constructor(private store: Store<{ tasks: Task[] }>,
    private taskService: TaskService
  ){
    this.tasks$ = this.store.select('tasks');
    // .select('tasks') — selects the slice of state called 'tasks' from the store.
    // tasks$ — a variable that holds the Observable of this state.
    // store.select('tasks')	Reads a specific part of the state (based on the key)
    console.log(this.tasks$);
  }


  ngOnInit(): void {
    this.store.dispatch(TaskActions.loadTasks());
    this.taskService.fetchTodos().subscribe((res:any)=>{
      console.log(res);
    })
  }
delete(id: number) {
this.store.dispatch(TaskActions.deleteTask({id}))
}
add(){
const newTask:Task = {
  id:Date.now(),
  title:this.newTitle
}
this.store.dispatch(TaskActions.addTask({task:newTask}));
this.newTitle = '';
}

}
