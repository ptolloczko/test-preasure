import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BloodPressureReading } from '../../models/reading.model';
import { Button } from '../../../../ui/button';
import { Input } from '../../../../ui/input';
import { Label } from '../../../../ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../../ui/card';

@Component({
  selector: 'app-reading-form',
  host: { class: 'block' },
  imports: [ReactiveFormsModule, Button, Input, Label, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter],
  templateUrl: './reading-form.html',
})
export class ReadingForm {
  @Output() submitted = new EventEmitter<Omit<BloodPressureReading, 'id' | 'recordedAt'>>();

  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    systolic: [null as number | null, [Validators.required, Validators.min(50), Validators.max(250)]],
    diastolic: [null as number | null, [Validators.required, Validators.min(30), Validators.max(150)]],
    pulse: [null as number | null, [Validators.required, Validators.min(30), Validators.max(220)]],
    notes: ['', Validators.maxLength(200)],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { systolic, diastolic, pulse, notes } = this.form.getRawValue();
    this.submitted.emit({
      systolic: systolic!,
      diastolic: diastolic!,
      pulse: pulse!,
      notes: notes ?? '',
    });
    this.form.reset();
  }

  hasError(field: string): boolean {
    const control = this.form.get(field);
    return !!(control?.invalid && control.touched);
  }

  errorMessage(field: string): string {
    const control = this.form.get(field);
    if (!control?.errors) return '';
    if (control.errors['required']) return 'This field is required.';
    if (control.errors['min']) return `Minimum value is ${control.errors['min'].min}.`;
    if (control.errors['max']) return `Maximum value is ${control.errors['max'].max}.`;
    if (control.errors['maxlength']) return 'Maximum 200 characters.';
    return '';
  }
}
