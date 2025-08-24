import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl,FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-model-driven',
  templateUrl: './model-driven.component.html',
  styleUrls: ['./model-driven.component.css']
})
export class ModelDrivenComponent implements OnInit {


  constructor(private fb:FormBuilder) { }
  loginForm: FormGroup = new FormGroup({})
  notallowednames  = ['admin','nitin']

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.minLength(4), Validators.required,this.notAllowedNameChecks.bind(this)]],
      password: ['',[Validators.required, this.passwordCheck.bind(this)]],
      email: ['',[Validators.required, this.checkEmail]],
      address: this.fb.group({
        city: [''],
        state: [''],
        zip: ['']
      }),
      skills: new FormArray([
        new FormControl(null)
      ])
    })  
}

  loginProcess(){
    console.log(this.loginForm.value)
 }
 passwordCheck(control:AbstractControl){
  console.log(control.value)
  if(control.value !== null && control.value === this.loginForm.get('username')?.value){
    return {"userandpasswordsame":true}
  }
  return null;
 }

 notAllowedNameChecks(control:AbstractControl) {
   if(this.notallowednames.indexOf(control.value) !== -1) {
     return {"nameNotAllowed":true}
   }
   return null

 }
 checkEmail(control:AbstractControl):Promise<any> {
   var prm = new Promise((resolve) =>{
     setTimeout(() => {
       if(control.value === "chopranitin82@gmail.com") {
         resolve({'emailnotallowed':true})
       }
       else {
         resolve(null);
       }

     }, 1500)
   })
   return prm
 
  }
  get skills(){
    return this.loginForm.get('skills') as FormArray
  }

  onAddSkill(){
    (<FormArray>this.loginForm.get('skills')).push(new FormControl(null))
 }
 onRemoveSkill(index:number){
   (<FormArray>this.loginForm.get('skills')).removeAt(index)
 }
 reset() {
   this.loginForm.reset();
  (<FormArray>this.loginForm.get('skills')).clear()

    this.onAddSkill()


  

  }




  

}
