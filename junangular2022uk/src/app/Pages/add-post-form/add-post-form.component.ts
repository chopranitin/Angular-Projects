import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IPOST } from 'src/app/ipost';
import { PostTestService } from 'src/app/Services/post-test.service';

@Component({
  selector: 'app-add-post-form',
  templateUrl: './add-post-form.component.html',
  styleUrls: ['./add-post-form.component.css']
})
export class AddPostFormComponent implements OnInit {
  postForm: FormGroup = new FormGroup({}) 
  showFormField: boolean= false;
  showEditForm: boolean = false;
  testData : IPOST[] = []
  parametervalue: string | null = '';
  constructor(private ps:PostTestService, private rt:Router, private actr:ActivatedRoute) { }

  ngOnInit(): void {
    this.postForm = new FormGroup({
      id:new FormControl(),
      title: new FormControl(),
      body: new FormControl()
 })
 this.actr.paramMap.subscribe(
  params=>{
     this.parametervalue = params.get('info')
     if(this.parametervalue!=='createpost'){
      this.ps.getPostDetailsById(this.parametervalue as string).subscribe({
        next:(response)=> {
          this.postForm.patchValue(response)
        },
        error:(err)=>{
          console.log(err.message)
        }
      })
    }
  })

  }
  getTestDataDetails() {
    this.ps.getTestData().subscribe({
      next:(response) => {
        this.testData = response
      },
      error:(err) => {
        console.log(err.message);
      }
    })      
  }
  sendDataToApi(){
    this.ps.addNewRecord(this.postForm.value).subscribe({
     next:(response)=>{
       alert('Data Added successfully')
       console.log(response)
       this.showFormField = false
       this.rt.navigate(['/posts'])
     },
     error:(error) =>{
       console.log(error.message)
     }
    } 
    )
 }
 EditRecord(postData:IPOST){
   this.showEditForm = !this.showEditForm
   this.postForm.patchValue(postData)
 }

 updateRecord(){
  this.ps.updateExistingRecord(this.postForm.value).subscribe(
      ()=>{
           alert('Data updated succesfully')
           this.rt.navigate(['/posts'])
      },
      (error)=>{
         console.log(error)
      }
  )
 }

 

}
