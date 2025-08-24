import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateChild, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { PostTestService } from './Services/post-test.service';

@Injectable({
  providedIn: 'root'
})
export class CanactivatechildGuard implements CanActivateChild {
  constructor(private ps:PostTestService){}
  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {    
    if(!this.ps.isAdmin()){
      alert('Opertion not allowed')
      return false;
    }
      return true
  }
  
}
