import { Component, OnInit } from '@angular/core';
//import { DumbComponent } from '../dumb/dumb.component';

@Component({
  selector: 'app-smart',
  templateUrl: './smart.component.html',
  styleUrls: ['./smart.component.css']
})
export class SmartComponent implements OnInit {

  constructor() { }
   pets = [
    {id:100,name:"Fiffy",type:"Cat", age:2},
    {id:101,name:"Fido",type:"Dog", age:1},
    {id:102,name:"Mimi",type:"Turtle", age:2}];

  ngOnInit(): void {
  }


}
