import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export interface ParsedDate {
  day: number;
  month: number;
  year: number;
  date: Date;
}

export function parseBrDate(value: string): ParsedDate | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value ?? '');
  if (!match) {
    return null;
  }
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return { day, month, year, date };
}

export function calcAge(birth: Date, today: Date = new Date()): number {
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

export const birthDateValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const value: string | null = control.value;
  if (!value) {
    return null;
  }
  const parsed = parseBrDate(value);
  if (!parsed) {
    return { birthDate: 'invalid' };
  }
  const today = new Date();
  if (parsed.date.getTime() > today.getTime()) {
    return { birthDate: 'future' };
  }
  const age = calcAge(parsed.date, today);
  if (age < 16) {
    return { birthDate: 'tooYoung' };
  }
  if (age > 120) {
    return { birthDate: 'tooOld' };
  }
  return null;
};
