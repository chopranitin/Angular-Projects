import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-assignment3',
  templateUrl: './assignment3.component.html',
  styleUrls: ['./assignment3.component.css']
})
export class Assignment3Component implements OnInit {

  constructor() { }
  pets = [
    {id:100,name:"Fiffy",type:"Cat", age:2},
    {id:101,name:"Fido",type:"Dog", age:1},
    {id:102,name:"Mimi",type:"Turtle", age:2},
 
  ]

  ngOnInit(): void {
  }
  getRefresh(){
    this.pets = [
     {id:100,name:"Fiffy",type:"Cat", age:2},
     {id:101,name:"Fido",type:"Dog", age:1},
     {id:102,name:"Mimi",type:"Turtle", age:2},
     {id:103,name:"Olive",type:"Jerman", age:2},

   ]
 }

 trackByPetId(pet:any):number{
    return pet.id
 }

}
