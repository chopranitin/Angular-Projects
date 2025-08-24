import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent implements OnInit {

  constructor() { }
  allEmployee : number  = 0
  maleEmployee : number = 0
  femaleEmployee : number = 0 
  selectionOption = 'All'
  employees = [
    {id:100,name:"Alan",Gender:"Male", age:20},
    {id:101,name:"Lucie",Gender:"Female", age:21},
    {id:102,name:"El",Gender:"Female", age:20},
    {id:103,name:"Fredy",Gender:"Male", age:22}
 
  ]
  employeesTemp = this.employees.slice();

  ngOnInit(): void {
    this.getAllEmployee();
    this.getMaleEmployee();
    this.getFemaleEmployee();
  }
  

  getAllEmployee() {
    this.allEmployee = this.employees.length;
  }
  getMaleEmployee() {
    this.maleEmployee = this.employees.filter(ml => ml.Gender === "Male").length;
  }
  getFemaleEmployee() {
    this.femaleEmployee = this.employees.filter(ml => ml.Gender === "Female").length;
  }
  hideshowData(choice:number) {
    console.log(choice);
     if(choice == 0) {
      this.employees = this.employeesTemp
     }
     else if(choice == 1) {
      this.employees =  this.employeesTemp.filter(ml => ml.Gender === "Male")
     }
     else {
      this.employees = this.employeesTemp.filter(ml => ml.Gender === "Female")
     }
  }

}
