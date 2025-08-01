import {createAction, props} from '@ngrx/store';
import { Task } from '../../models/task.model';

export const loadTasks = createAction('[Task] Load Tasks');
export const loadTasksSuccess = createAction('[Task] Load Tasks Success',props<{tasks:Task[]}>());

export const  addTask = createAction('[Task] Add Task', props<{task:Task}>());
export const deleteTask = createAction('[Task] Delete Task', props<{id:number}>());

// ('[Task] Load Tasks') this action Load Tasks belongs to feature called Task
// When you look at actions in the NgRx DevTools, seeing [Task] helps you know what part of your app dispatched the action.
// [Source] Action Description

