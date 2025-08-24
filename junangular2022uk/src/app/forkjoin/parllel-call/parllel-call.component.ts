import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { PostTestService } from 'src/app/Services/post-test.service';

@Component({
  selector: 'app-parllel-call',
  templateUrl: './parllel-call.component.html',
  styleUrls: ['./parllel-call.component.css']
})
export class ParllelCallComponent implements OnInit {

  constructor(private ps:PostTestService) { }

  ngOnInit(): void {
    let post = this.ps.getTestData()
    let user = this.ps.getUserData()
    forkJoin([post,user]).subscribe((response : any) =>{
      console.log(response[0])
      console.log(response[1])
    })
  }

}
