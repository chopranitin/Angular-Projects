import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IPOST } from 'src/app/ipost';
import { PostTestService } from 'src/app/Services/post-test.service';

@Component({
  selector: 'app-details-form',
  templateUrl: './details-form.component.html',
  styleUrls: ['./details-form.component.css']
})
export class DetailsFormComponent implements OnInit {
  id:string  |  null = ''
  post:IPOST | undefined
  constructor(private actr:ActivatedRoute, private ps:PostTestService) { }

  ngOnInit(): void {
    this.actr.paramMap.subscribe(
      params => {
        this.id = params.get('id')    
        this.ps.getPostDetailsById(this.id as string).subscribe(
          (response)=> this.post = response,
          (error)=> console.log(error)
        )
      }
    )
  }

}
