import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberlogic'
})
export class NumberlogicPipe implements PipeTransform {

  transform(num: number): string  {
    let def  = "th";
    if(num === 1) {
      def = "st"
    }
    else if(num === 2) {
      def = "nd"
    }
    else if(num === 3) {
      def = "rd"
    }
    return num.toString() + def;
  }

}
