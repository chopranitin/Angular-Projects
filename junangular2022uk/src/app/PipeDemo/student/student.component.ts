import { Component, OnInit } from '@angular/core';
import { StudentService } from 'src/app/student.service';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css'],
  // providers:[StudentService] //register at component level
})
export class StudentComponent implements OnInit {

  constructor(private stdService : StudentService) { }
  dob = new Date()
  searchText = ''
  students:any =[]


  ngOnInit(): void {
    this.students = this.stdService.getStudentDetails()
  }

}
