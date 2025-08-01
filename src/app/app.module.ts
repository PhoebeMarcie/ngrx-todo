import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TodoComponent } from './components/todo/todo.component';
import { TaskComponent } from './components/task/task.component';
import { StoreModule } from '@ngrx/store';
import { AppState } from './store/app.state';
import { taskReducer } from './store/task/task.reducer';
import { EffectsModule } from '@ngrx/effects';
import { TaskEffects } from './store/task/task.effects';
import { TaskService } from './services/task.service';
import { HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    TodoComponent,
    TaskComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    StoreModule.forRoot<AppState>({
      tasks: taskReducer
    }),
    EffectsModule.forRoot([TaskEffects])
  ],
  providers: [
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
