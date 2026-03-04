import { Component, EventEmitter, Output, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import {
  BloodPressureReading,
  BP_CATEGORY_LABELS,
  BP_CATEGORY_VARIANTS,
  classifyBp,
} from '../../models/reading.model';
import { Badge } from '../../../../ui/badge';
import { Button } from '../../../../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../../ui/card';

@Component({
  selector: 'app-reading-list',
  host: { class: 'block' },
  imports: [DatePipe, Badge, Button, Card, CardHeader, CardTitle, CardDescription, CardContent],
  templateUrl: './reading-list.html',
})
export class ReadingList {
  readings = input.required<BloodPressureReading[]>();

  @Output() deleted = new EventEmitter<string>();

  categoryLabel(reading: BloodPressureReading): string {
    return BP_CATEGORY_LABELS[classifyBp(reading.systolic, reading.diastolic)];
  }

  categoryVariant(reading: BloodPressureReading) {
    return BP_CATEGORY_VARIANTS[classifyBp(reading.systolic, reading.diastolic)];
  }
}
