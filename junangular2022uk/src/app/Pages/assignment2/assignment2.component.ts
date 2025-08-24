import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-assignment2',
  templateUrl: './assignment2.component.html',
  styleUrls: ['./assignment2.component.css']
})
export class Assignment2Component implements OnInit {

  constructor() { }
  buttonText: string = "Show Details";
  salary = 5000.98
  ngOnInit(): void {
  }
  showDetails = true;
  FirstName = 'PETER'
    LastName = 'PARKER'
   toggleText() {
     this.showDetails = !this.showDetails
      this.buttonText = this.showDetails ? "Show Details" : "Hide Details";
   }
   showFullName():string{
    return  `${this.FirstName} ${this.LastName}`
 }

}
