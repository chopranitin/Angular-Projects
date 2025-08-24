import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-first-assignment',
  templateUrl: './first-assignment.component.html',
  styleUrls: ['./first-assignment.component.css']
})
export class FirstAssignmentComponent implements OnInit {
  
  FirstName = 'PETER'
  LastName = 'PARKER'
  policyAccepted=true
  age = 45
  username= "Mike Tyson"
  isAdmin = true
  salary = 5000.98
  isDisabled = false
  description = "Hello<b>world</b><Script>alert('Hacked')</script>"
  imagePath = 'https://tutorialsforangular.com/wp-content/uploads/sites/2/2019/12/TutorialsForAngularLogo.png'
buttonText: string = "Show Details";
  constructor() { }

  ngOnInit(): void {
  }
  showFullName(){
    return  `${this.FirstName} ${this.LastName}`
 }

 sayHI(name:string){
   alert(`Hi ${name}`)
 }

}
