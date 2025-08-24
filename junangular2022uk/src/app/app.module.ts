import { NgModule } from '@angular/core';

import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EmployeeModule } from './employee/employee.module';
import { HeaderComponent } from './header/header.component';
import { ParentComponentComponent } from './ParentChildExample/parent-component/parent-component.component';
import { ChildComponentComponent } from './ParentChildExample/child-component/child-component.component';
import { SmartComponent } from './smartdumb/smart/smart.component';
import { DumbComponent } from './smartdumb/dumb/dumb.component';
import { ParentComponent } from './ComplexParentChild/parent/parent.component';
import { ChildComponent } from './ComplexParentChild/child/child.component';
import { FormDrivenComponent } from './FormExamples/form-driven/form-driven.component';
import { ModelDrivenComponent } from './FormExamples/model-driven/model-driven.component';
import { StudentComponent } from './PipeDemo/student/student.component';
import { MypipesPipe } from './mypipes.pipe';
import { NumberlogicPipe } from './numberlogic.pipe';
import { SearchpipePipe } from './searchpipe.pipe';
import { PostExampleComponent } from './APIDemo/post-example/post-example.component';
import {HttpClientModule} from '@angular/common/http';
import { CompAComponent } from './BehaviourTest/comp-a/comp-a.component';
import { CompBComponent } from './BehaviourTest/comp-b/comp-b.component';
import { HomeComponent } from './Pages/home/home.component';
import { PageNotFoundComponent } from './Pages/page-not-found/page-not-found.component';

import { FirstAssignmentComponent } from './Pages/first-assignment/first-assignment.component';
import { TwoWayBindingComponent } from './Pages/two-way-binding/two-way-binding.component';
import { Assignment1Component } from './Pages/assignment1/assignment1.component';
import { Assignment2Component } from './Pages/assignment2/assignment2.component';
import { Assignment3Component } from './Pages/assignment3/assignment3.component';
import { Assignment4Component } from './Pages/assignment4/assignment4.component';
import { LoginComponent } from './login/login.component';
import { PostModule } from './PostM/post/post.module';
import { SharedModule } from './shared/shared.module';
import { ParllelCallComponent } from './forkjoin/parllel-call/parllel-call.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    ParentComponentComponent,
    ChildComponentComponent,
    SmartComponent,
    DumbComponent,
    ParentComponent,
    ChildComponent,
    FormDrivenComponent,
    ModelDrivenComponent,
    StudentComponent,
    MypipesPipe,
    NumberlogicPipe,
    SearchpipePipe,
    PostExampleComponent,
    CompAComponent,
    CompBComponent,
    HomeComponent,
    PageNotFoundComponent,   
    FirstAssignmentComponent,
    TwoWayBindingComponent,
    Assignment1Component,
    Assignment2Component,
    Assignment3Component,
    Assignment4Component,    
    LoginComponent, ParllelCallComponent
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    EmployeeModule,
   SharedModule,
    HttpClientModule,
    PostModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { 
  constructor(){
    console.log('App Module loaded')
  }

}
