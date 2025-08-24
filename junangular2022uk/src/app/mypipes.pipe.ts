import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mypipes'
})
export class MypipesPipe implements PipeTransform {

  transform(name:string, gender:string): string {
    let nm = name;
    if(gender.toLowerCase() === 'male') {
      nm = "MR " + name.toUpperCase();
    }
    else {
      nm =  "MRs " + name.toUpperCase();
    }
    return nm
  }

}
