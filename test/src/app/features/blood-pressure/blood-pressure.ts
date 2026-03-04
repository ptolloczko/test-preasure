import { Component, inject } from '@angular/core';
import { BloodPressureService } from './services/blood-pressure.service';
import { BloodPressureReading } from './models/reading.model';
import { ReadingForm } from './components/reading-form/reading-form';
import { ReadingList } from './components/reading-list/reading-list';
import { Separator } from '../../ui/separator';

@Component({
  selector: 'app-blood-pressure-page',
  host: { class: 'block' },
  imports: [ReadingForm, ReadingList, Separator],
  templateUrl: './blood-pressure.html',
  styleUrl: './blood-pressure.scss',
})
export class BloodPressurePage {
  private readonly bpService = inject(BloodPressureService);

  readonly readings = this.bpService.readings;

  onReadingSubmitted(data: Omit<BloodPressureReading, 'id' | 'recordedAt'>): void {
    this.bpService.add(data);
  }

  onReadingDeleted(id: string): void {
    this.bpService.remove(id);
  }
}
