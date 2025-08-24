import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { IPOST } from 'src/app/ipost';
import { PostTestService } from 'src/app/Services/post-test.service';

@Component({
  selector: 'app-post-example',
  templateUrl: './post-example.component.html',
  styleUrls: ['./post-example.component.css']
})
export class PostExampleComponent implements OnInit {
  showFormField: boolean= false;
  showEditForm: boolean = false;

  constructor(private ps:PostTestService) { }
  testData : IPOST[] = []
  postForm: FormGroup = new FormGroup({})

  ngOnInit(): void {
    this.getTestDataDetails();
    this.postForm = new FormGroup({
      id:new FormControl(),
      title: new FormControl(),
      body: new FormControl()
 })

  }

  getTestDataDetails() {
    this.ps.getTestData().subscribe(
      (response) => {
        this.testData = response
      },
      (error) => {
        console.log(error);
      }
    )
  }
  showAddForm(){
    this.showFormField = !this.showFormField
}
sendDataToApi(){
   this.ps.addNewRecord(this.postForm.value).subscribe({
    next:(response)=>{
      alert('Data Added successfully')
      console.log(response)
      this.showFormField = false
      this.getTestDataDetails()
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

DeleteRecord(postForm:IPOST) {
  let text = "Are you sure you want to delete this Record?";
  if (confirm(text) == true) {
    this.ps.deleteExistingRecord(postForm.id).subscribe({
      next:()=>{
        alert('Data Deleted successfully')
        this.getTestDataDetails()
      },
      error:(error)=>{
        console.log(error.message)
      }
    })
   
  } else {
    alert("Operation Cancelled")
  }
  
}


updateData() {
  this.ps.updateExistingRecord(this.postForm.value).subscribe({
    next:()=>{
      alert('Data Added successfully')
      this.showEditForm = false
      this.getTestDataDetails()
    },
    error:(error) =>{
      console.log(error.message)
    }

  })
}
}



