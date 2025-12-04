import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ParentComponent } from './shared/component/parent/parent.component';
import { ChildComponent } from './shared/component/child/child.component';
import {HttpClientModule} from '@angular/common/http';
import { Child1Component } from './shared/component/child1/child1.component';
import { Parent1Component } from './shared/component/parent1/parent1.component'

@NgModule({
  declarations: [
    AppComponent,
    ParentComponent,
    ChildComponent,
    Child1Component,
    Parent1Component
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
