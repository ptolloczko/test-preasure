import { Component, input } from '@angular/core';
import { twMerge } from 'tailwind-merge';

@Component({
  selector: 'ui-label',
  host: { class: 'block' },
  template: `<label [for]="for()" [class]="classes()"><ng-content /></label>`,
})
export class Label {
  for = input<string>('');
  class = input<string>('');
  classes() {
    return twMerge(
      'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
      this.class()
    );
  }
}
