import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent implements OnInit {

  constructor() { }
  @Input() allEmployee = 0;
  @Input() maleEmployee = 0 ;
  @Input() femaleEmployee = 0;
  @Output() showonradioclick = new EventEmitter()
  ngOnInit(): void {
  }

getAllEmployee(type:number) {
  if(type == 0) {
    return "All(" + this.allEmployee + ")";
  }
  else if(type == 1) {
    return "Male(" + this.maleEmployee + ")";
  }
  else {
    return "Female(" + this.femaleEmployee + ")";
  }

}
sendRadioDataToParent(choice:any) {
  this.showonradioclick.emit(choice);
}

}
