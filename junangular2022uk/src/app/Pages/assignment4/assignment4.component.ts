import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-assignment4',
  templateUrl: './assignment4.component.html',
  styleUrls: ['./assignment4.component.css']
})
export class Assignment4Component implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  courses = [
    {course:"PHP",likes:0,dislikes:0},
    {course:"Angular",likes:0,dislikes:0},
    {course:"Python",likes:0,dislikes:0} 
  ]
  likedislike(course:any, like:boolean) {
    if(like) {
      course.likes++;
    }
    else {
      course.dislikes++;    
    }
    
  }

}
