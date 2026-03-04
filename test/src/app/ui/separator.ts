import { Component, input } from '@angular/core';
import { twMerge } from 'tailwind-merge';

@Component({
  selector: 'ui-separator',
  host: { class: 'block' },
  template: `<div role="separator" [class]="classes()"></div>`,
})
export class Separator {
  class = input<string>('');
  classes() {
    return twMerge('shrink-0 bg-border h-px w-full', this.class());
  }
}
