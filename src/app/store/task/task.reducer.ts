import { createReducer, on } from "@ngrx/store";
import { Task } from "../../models/task.model";
import { loadTasksSuccess } from "./task.actions";
import * as TaskActions from "./task.actions";

// Initial state is just an empty array of tasks.
export const initialState: Task[] = [];

export const taskReducer = createReducer(
  initialState,
  // on: lets us define how the state changes for each action.
  on(TaskActions.loadTasksSuccess, (_state, { tasks }) => tasks), //_state is unused
  // When the addTask action is dispatched, update the store by returning
  // a new array that includes all the existing tasks plus the new one.
  //  Parameter Breakdown
  // state:
  // The current state before this action runs — in this case, an array of tasks (Task[]).

  // { task }:
  // Destructures the action object to extract the task payload.
  // next, take all existing tasks in state (...state), add them to a new array, include the added task to this new array(Task[])
  on(TaskActions.addTask, (state, { task }) => [
    ...state,
    task
  ]),
  // when deleteTask action is invoked, we want to remove the deleted task from the state (Task[])
  // state: The current state — an array of tasks (Task[]).
  // state.filter(t => t.id !== id) This returns a new array that: Includes only the tasks where the id is not equal to the one provided.
  // In other words, it removes the task with the matching id.
  on(TaskActions.deleteTask, (state, { id }) => state.filter(t => t.id !== id)),


);
