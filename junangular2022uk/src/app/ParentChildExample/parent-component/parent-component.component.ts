import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-parent-component',
  templateUrl: './parent-component.component.html',
  styleUrls: ['./parent-component.component.css']
})
export class ParentComponentComponent implements OnInit {

  constructor() { }
  message = "Hi, This is an order from your Parent";
  childMessage = "";
  ngOnInit(): void {
  }

  SendMessageToParent(data:any) {
    this.childMessage = data;
  }

}
