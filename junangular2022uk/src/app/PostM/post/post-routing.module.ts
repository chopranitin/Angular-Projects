import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostExampleComponent } from 'src/app/APIDemo/post-example/post-example.component';
import { AuthorizerGuard } from 'src/app/authorizer.guard';
import { CanactivatechildGuard } from 'src/app/canactivatechild.guard';
import { AddPostFormComponent } from 'src/app/Pages/add-post-form/add-post-form.component';
import { DetailsFormComponent } from 'src/app/Pages/details-form/details-form.component';
import { PageNotFoundComponent } from 'src/app/Pages/page-not-found/page-not-found.component';

const routes: Routes = [
  {path:'',component:PostExampleComponent,canActivate:[AuthorizerGuard],canActivateChild:[CanactivatechildGuard],
  children:[
    {path:'addpost/:info',component:AddPostFormComponent},
    {path:'details/:id',component:DetailsFormComponent},
  ],  
},
{path:'**',component:PageNotFoundComponent} 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PostRoutingModule { }
