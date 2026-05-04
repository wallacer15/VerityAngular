import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

function calcDigit(digits: string, factor: number): number {
  let total = 0;
  for (let i = 0; i < digits.length; i++) {
    total += Number(digits[i]) * (factor - i);
  }
  const rest = (total * 10) % 11;
  return rest === 10 ? 0 : rest;
}

export function isValidCpf(value: string): boolean {
  const digits = (value ?? '').replace(/\D/g, '');
  if (digits.length !== 11) {
    return false;
  }
  if (/^(\d)\1+$/.test(digits)) {
    return false;
  }
  const d1 = calcDigit(digits.slice(0, 9), 10);
  const d2 = calcDigit(digits.slice(0, 10), 11);
  return d1 === Number(digits[9]) && d2 === Number(digits[10]);
}

export const cpfValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const value: string | null = control.value;
  if (!value) {
    return null;
  }
  return isValidCpf(value) ? null : { cpf: true };
};
