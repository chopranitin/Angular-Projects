import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map,retry,catchError } from 'rxjs/operators';
import { IPOST } from '../ipost';
import { Observable,throwError } from 'rxjs';
import { Router } from '@angular/router';
import { IUSER } from '../IUSER';

@Injectable({
  providedIn: 'root'
})
export class PostTestService {

  constructor(private http:HttpClient, private router:Router) { }
  ApiUrl = 'http://localhost:3000/posts';
  userApi = 'http://localhost:3000/users';
 
  getTestData():Observable<IPOST[]> {
    return this.http.get<IPOST[]>(this.ApiUrl).pipe(map(apidata => apidata.filter(data=> data.id > 1)),retry(3),catchError(error=> throwError('There was a problem with the network')))

  }
  getUserData():Observable<IUSER[]>{
    return this.http.get<IUSER[]>(`${this.userApi}`)
  }
  getPostDetailsById(id:string):Observable<IPOST>{
    return this.http.get<IPOST>(`${this.ApiUrl}/${id}`)
 }
 getuserDetail(userName:string, pwd:string):Observable<IUSER[]>{
  return this.http.get<IUSER[]>(`${this.userApi}?username=${userName}&pasword=${pwd}`)
}


  addNewRecord(postForm:IPOST):Observable<number>{
    return this.http.post<IPOST>(
       this.ApiUrl,
       postForm,
      { headers: new HttpHeaders({
        'content-type':"application/json"
       }),observe:'response'

      }
     ).pipe(map(res=> res.status))

  }

  updateExistingRecord(postForm:IPOST):Observable<IPOST> {
    return this.http.put<IPOST>(
      ` ${this.ApiUrl}/${postForm.id} `,
      postForm,
      { headers: new HttpHeaders({
        'content-type':"application/json"
       })
      }
    ).pipe()
  }

  deleteExistingRecord(id:number):Observable<IPOST> {
    return this.http.delete<IPOST>(
      ` ${this.ApiUrl}/${id} `
    )
  }

  isloggedIn() {
    return sessionStorage.getItem('role')
  }

  logout() {
    sessionStorage.removeItem('role')
    alert('logged out succesfully')
    this.router.navigate(['/login'])
  }
 isAdmin() {
    return sessionStorage.getItem('role') === 'admin'
  }
  
} 
