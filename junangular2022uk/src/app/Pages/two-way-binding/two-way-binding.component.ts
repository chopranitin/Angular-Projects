import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-two-way-binding',
  templateUrl: './two-way-binding.component.html',
  styleUrls: ['./two-way-binding.component.css']
})
export class TwoWayBindingComponent implements OnInit {

  constructor() { }
  username= "Mike Tyson"
  email="miketyson@gmail.com"
  policyShown = false
  donotchnageemail = true
  donotchangeusername = true
  ngOnInit(): void {
    
    this.email = this.username + "@gmail.com"
    this.username = this.email.replace("@gmail.com", "")
  }
  ngaftengAfterViewInit(): void{
   
  }
  AddCssClass(){
    let cssClasses = {
       "policy-hidden":this.policyShown
    }
    return cssClasses
  }

  togglePolicy(){
   this.policyShown = !this.policyShown
  }
  converttoemail(){
   
      this.email = this.username + "@gmail.com"
   
    
    
  }
  convertoname(){ 
   
      this.username = this.email.replace("@gmail.com", "")
    
  }   
    

}
