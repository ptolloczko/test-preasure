export interface BloodPressureReading {
  id: string;
  systolic: number;
  diastolic: number;
  pulse: number;
  notes: string;
  recordedAt: Date;
}

export type BpCategory = 'normal' | 'elevated' | 'high-1' | 'high-2' | 'crisis';

export function classifyBp(systolic: number, diastolic: number): BpCategory {
  if (systolic > 180 || diastolic > 120) return 'crisis';
  if (systolic >= 140 || diastolic >= 90) return 'high-2';
  if (systolic >= 130 || diastolic >= 80) return 'high-1';
  if (systolic >= 120 && diastolic < 80) return 'elevated';
  return 'normal';
}

export const BP_CATEGORY_LABELS: Record<BpCategory, string> = {
  normal: 'Normal',
  elevated: 'Elevated',
  'high-1': 'High Stage 1',
  'high-2': 'High Stage 2',
  crisis: 'Crisis',
};

export const BP_CATEGORY_VARIANTS: Record<
  BpCategory,
  'success' | 'warning' | 'danger' | 'critical' | 'outline'
> = {
  normal: 'success',
  elevated: 'warning',
  'high-1': 'danger',
  'high-2': 'critical',
  crisis: 'critical',
};
