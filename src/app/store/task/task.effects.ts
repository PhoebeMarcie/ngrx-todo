import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as TaskActions from './task.actions';
import { map, mergeMap } from 'rxjs';
import { TaskService } from '../../services/task.service';

@Injectable()
export class TaskEffects {
  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.loadTasks),
      mergeMap(() =>
        this.taskService
          .getTasks()
          .pipe(map((tasks) => TaskActions.loadTasksSuccess({ tasks })))
      )
    )
  );

  constructor(private actions$: Actions, private taskService: TaskService) {}

  /**
   *Actions: an NgRx stream of all dispatched actions.
   ofType: filters actions by their type.

   *  */
  /**
   *export class TaskEffects {}  reacts to actions and performs side-effects (e.g., API calls).
   *Defines an effect loadTasks$.
   Listens for the loadTasks action.
   Uses the service to fetch tasks.
  Then maps the result to loadTasksSuccess, which updates the state.
   */
  /**
   *this.actions$.pipe(ofType - actions$ is an observable stream of every action dispatched in your app
   *.pipe(...): Standard RxJS syntax for chaining operators
   *ofType(...): A filter that allows only specific action types to pass through
   *“Listen to the global stream of all actions. Only continue when the action is loadTasks.”
   *
   * mergeMap(() =>
   * mergeMap is an RxJS operator used in pipe() to flatten inner observables.
   * we often use it to handle async logic, such as calling a service and dispatching a follow-up action.
   *mergeMap(() => ...): For each loadTasks action, call the service and merge the result back into the stream.
   *map(...): Once the data comes back, dispatch loadTasksSuccess.
   */
}
