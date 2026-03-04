import { Injectable, signal } from '@angular/core';
import { BloodPressureReading } from '../models/reading.model';

const STORAGE_KEY = 'bp_readings';

const SEED_DATA: BloodPressureReading[] = [
  {
    id: '1',
    systolic: 118,
    diastolic: 76,
    pulse: 68,
    notes: 'Morning reading, before coffee',
    recordedAt: new Date('2026-03-04T07:30:00'),
  },
  {
    id: '2',
    systolic: 125,
    diastolic: 82,
    pulse: 74,
    notes: 'After light walk',
    recordedAt: new Date('2026-03-03T18:15:00'),
  },
  {
    id: '3',
    systolic: 138,
    diastolic: 88,
    pulse: 80,
    notes: 'Stressful meeting',
    recordedAt: new Date('2026-03-03T14:00:00'),
  },
  {
    id: '4',
    systolic: 115,
    diastolic: 74,
    pulse: 65,
    notes: '',
    recordedAt: new Date('2026-03-02T08:00:00'),
  },
  {
    id: '5',
    systolic: 145,
    diastolic: 92,
    pulse: 85,
    notes: 'Feeling dizzy',
    recordedAt: new Date('2026-03-01T20:45:00'),
  },
];

@Injectable({ providedIn: 'root' })
export class BloodPressureService {
  private readonly _readings = signal<BloodPressureReading[]>(this.load());

  readonly readings = this._readings.asReadonly();

  add(data: Omit<BloodPressureReading, 'id' | 'recordedAt'>): void {
    const reading: BloodPressureReading = {
      ...data,
      id: crypto.randomUUID(),
      recordedAt: new Date(),
    };
    const updated = [reading, ...this._readings()];
    this._readings.set(updated);
    this.persist(updated);
  }

  remove(id: string): void {
    const updated = this._readings().filter((r) => r.id !== id);
    this._readings.set(updated);
    this.persist(updated);
  }

  private load(): BloodPressureReading[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return SEED_DATA;
      const parsed = JSON.parse(raw) as Array<Omit<BloodPressureReading, 'recordedAt'> & { recordedAt: string }>;
      return parsed.map((r) => ({ ...r, recordedAt: new Date(r.recordedAt) }));
    } catch {
      return SEED_DATA;
    }
  }

  private persist(readings: BloodPressureReading[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(readings));
  }
}
