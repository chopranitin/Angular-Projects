import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
//@Injectable() to make service available only in some compnent
export class StudentService {

  constructor() { }
  getStudentDetails() {
    return [
      {id:101, name:'peter',gender:'male', salary:4000},
      {id:102, name:'parker',gender:'male', salary:3000},
      {id:103, name:'jasmine',gender:'female', salary:5000},
      {id:104, name:'rose',gender:'female', salary:6000},
    ]
  }
  username = new BehaviorSubject('Temp User')
}
