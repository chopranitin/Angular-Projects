import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { IUSER } from '../IUSER';
import { PostTestService } from '../Services/post-test.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm: FormGroup = new FormGroup({})
 
  constructor(
      private router:Router,
      private ps:PostTestService
  ) { }
 
  ngOnInit(): void {
    this.loginForm = new FormGroup({
     
        password: new FormControl(null),
        email: new FormControl(null),
     
    })
  }
 
  loginProcess(){
      this.ps.getuserDetail(this.loginForm.value.email,this.loginForm.value.password).subscribe({
        next: (response) => {
          if(response.length === 0) {
            alert('invalid user name or password supplied')
          }
          else {
            let username = this.loginForm.value.email
            let password = this.loginForm.value.password           
            sessionStorage.setItem('role',response[0].role.toLowerCase())
            this.router.navigate(['/posts'])
          }
        },
        error: (err) => {console.log(err.message)}
      }
        
      )
  }
  canExit() {
    if(confirm('Are u sure u want to leave this page?')) {
      return true
    }
    return false
  }


}
