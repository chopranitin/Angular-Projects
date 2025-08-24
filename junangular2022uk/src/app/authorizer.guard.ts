import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { PostTestService } from './Services/post-test.service';

@Injectable({
  providedIn: 'root'
})
export class AuthorizerGuard implements CanActivate {
  constructor(private ps:PostTestService, private router:Router){}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
   if(!this.ps.isloggedIn()) {
    alert('You are not authorized to visit this page, please login first')
    this.router.navigate(['/login'])
    return false;
   }
    return true;
  }
  
}
