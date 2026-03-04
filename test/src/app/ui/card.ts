import { Component, input } from '@angular/core';
import { twMerge } from 'tailwind-merge';

@Component({
  selector: 'ui-card',
  host: { class: 'block' },
  template: `<div [class]="classes()"><ng-content /></div>`,
})
export class Card {
  class = input<string>('');
  classes() {
    return twMerge('rounded-lg border border-border bg-card text-card-foreground shadow-sm', this.class());
  }
}

@Component({
  selector: 'ui-card-header',
  host: { class: 'block' },
  template: `<div [class]="classes()"><ng-content /></div>`,
})
export class CardHeader {
  class = input<string>('');
  classes() {
    return twMerge('flex flex-col space-y-1.5 p-6', this.class());
  }
}

@Component({
  selector: 'ui-card-title',
  host: { class: 'block' },
  template: `<h3 [class]="classes()"><ng-content /></h3>`,
})
export class CardTitle {
  class = input<string>('');
  classes() {
    return twMerge('text-lg font-semibold leading-none tracking-tight', this.class());
  }
}

@Component({
  selector: 'ui-card-description',
  host: { class: 'block' },
  template: `<p [class]="classes()"><ng-content /></p>`,
})
export class CardDescription {
  class = input<string>('');
  classes() {
    return twMerge('text-sm text-muted-foreground', this.class());
  }
}

@Component({
  selector: 'ui-card-content',
  host: { class: 'block' },
  template: `<div [class]="classes()"><ng-content /></div>`,
})
export class CardContent {
  class = input<string>('');
  classes() {
    return twMerge('p-6 pt-0', this.class());
  }
}

@Component({
  selector: 'ui-card-footer',
  host: { class: 'block' },
  template: `<div [class]="classes()"><ng-content /></div>`,
})
export class CardFooter {
  class = input<string>('');
  classes() {
    return twMerge('flex items-center p-6 pt-0', this.class());
  }
}
