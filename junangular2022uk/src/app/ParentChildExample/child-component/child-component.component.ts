import { Component, Input, OnInit, Output,EventEmitter } from '@angular/core';


@Component({
  selector: 'app-child-component',
  templateUrl: './child-component.component.html',
  styleUrls: ['./child-component.component.css']
})
export class ChildComponentComponent implements OnInit {

  constructor() { }
  @Input() parentMsg = ''; 
  @Output() childEvent = new EventEmitter();
  ngOnInit(): void {
  }
  ReplyToParent() {
    this.childEvent.emit("Hi, this has been politely declined");
  }

}
