import { Component, OnInit } from '@angular/core';
import { StudentService } from 'src/app/student.service';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.css']
})
export class CompBComponent implements OnInit {
  userName = "commB"
  constructor(private ss:StudentService) { }

  ngOnInit(): void {
    this.ss.username.subscribe(
      name => this.userName = name
    )
  }

}
