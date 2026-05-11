import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CutomDirective } from './shared/const/directive/cutom.directive';
import { TodoDashbordComponent } from './shared/component/todo-dashbord/todo-dashbord.component';
import { TodoFormComponent } from './shared/component/todo-form/todo-form.component';
import { TodoListComponent } from './shared/component/todo-list/todo-list.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { materialmodule } from './shared/component/todo-dashbord/model/material.module';
import { GetconformationComponent } from './shared/component/getconformation/getconformation.component';

@NgModule({
  declarations: [
    AppComponent,
    CutomDirective,
    TodoDashbordComponent,
    TodoFormComponent,
    TodoListComponent,
    GetconformationComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    materialmodule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
