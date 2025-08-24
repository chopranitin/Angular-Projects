import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PostRoutingModule } from './post-routing.module';
import { AddPostFormComponent } from 'src/app/Pages/add-post-form/add-post-form.component';
import { DetailsFormComponent } from 'src/app/Pages/details-form/details-form.component';
import { SharedModule } from 'src/app/shared/shared.module';




@NgModule({
  declarations: [
    AddPostFormComponent,
    DetailsFormComponent
  ],
  imports: [
    CommonModule,
    PostRoutingModule,
    SharedModule   
  ]
})
export class PostModule { }
