import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-form-driven',
  templateUrl: './form-driven.component.html',
  styleUrls: ['./form-driven.component.css']
})
export class FormDrivenComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  loginProcess(loginValue:NgForm){
    console.log(loginValue.value)
}


}
