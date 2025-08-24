import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchpipe'
})
export class SearchpipePipe implements PipeTransform {

  transform(student:any , searchText:String): any {
    if(searchText === ''){
      return student;
    }
    return student.filter((std:any)=>std.name.startsWith(searchText))
  }

}
