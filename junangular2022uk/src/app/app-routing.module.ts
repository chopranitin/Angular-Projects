import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostExampleComponent } from './APIDemo/post-example/post-example.component';
import { ParentComponent } from './ComplexParentChild/parent/parent.component';
import { FormDrivenComponent } from './FormExamples/form-driven/form-driven.component';
import { ModelDrivenComponent } from './FormExamples/model-driven/model-driven.component';
import { AddPostFormComponent } from './Pages/add-post-form/add-post-form.component';
import { Assignment1Component } from './Pages/assignment1/assignment1.component';
import { Assignment2Component } from './Pages/assignment2/assignment2.component';
import { Assignment3Component } from './Pages/assignment3/assignment3.component';
import { Assignment4Component } from './Pages/assignment4/assignment4.component';
import { FirstAssignmentComponent } from './Pages/first-assignment/first-assignment.component';
import { HomeComponent } from './Pages/home/home.component';
import { PageNotFoundComponent } from './Pages/page-not-found/page-not-found.component';
import { TwoWayBindingComponent } from './Pages/two-way-binding/two-way-binding.component';
import { ParentComponentComponent } from './ParentChildExample/parent-component/parent-component.component';
import { StudentComponent } from './PipeDemo/student/student.component';
import { SmartComponent } from './smartdumb/smart/smart.component';
import { CompAComponent } from './BehaviourTest/comp-a/comp-a.component';
import { DetailsFormComponent } from './Pages/details-form/details-form.component';
import { AuthorizerGuard } from './authorizer.guard';
import { LoginComponent } from './login/login.component';
import { CanleaveGuard } from './canleave.guard';
import { CanactivatechildGuard } from './canactivatechild.guard';
import { ParllelCallComponent } from './forkjoin/parllel-call/parllel-call.component';



const routes: Routes = [
  {path:'',redirectTo:'home',pathMatch:'full'},
  {path:'home',component:HomeComponent},
  {path:'firstAssignement', component:FirstAssignmentComponent},
  {path:'twoWayBinding', component:TwoWayBindingComponent},
  {path:'assignment1', component:Assignment1Component} ,
  {path:'assignment2', component:Assignment2Component} ,
  {path:'assignment3', component:Assignment3Component} ,
  {path:'assignment4', component:Assignment4Component} ,
  {path:'compocommunication', component:ParentComponentComponent},
  {path:'smartDumb', component:SmartComponent},
  {path:'complexParent', component:ParentComponent},
  {path:'formDriven', component:FormDrivenComponent},
  {path:'modelDriven', component:ModelDrivenComponent},
  {path:'pipeDemo', component:StudentComponent},
  {path:'behaviorRXJS', component:CompAComponent},
  {path:'ParllelCall', component:ParllelCallComponent},
  {path:'login', component:LoginComponent, canDeactivate:[CanleaveGuard]},
  {path:'posts',loadChildren:()=>import('./PostM/post/post.module').then(m => m.PostModule)}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
