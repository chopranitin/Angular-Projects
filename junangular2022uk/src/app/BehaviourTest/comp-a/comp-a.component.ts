import { Component, OnInit } from '@angular/core';
import { StudentService } from 'src/app/student.service';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent implements OnInit {

  constructor(private ss:StudentService) { }
  userName = "COMPA"
  ngOnInit(): void {
    this.ss.username.subscribe(
      name => this.userName = name
    )
  }
  updateName(uservalue:string){
    this.ss.username.next(uservalue)
}


}
