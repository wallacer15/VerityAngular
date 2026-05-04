import { FormControl } from '@angular/forms';
import { birthDateValidator, parseBrDate, calcAge } from './birth-date.validator';

describe('parseBrDate', () => {
  it('retorna null para formato inválido', () => {
    expect(parseBrDate('')).toBeNull();
    expect(parseBrDate('abc')).toBeNull();
    expect(parseBrDate('2000-01-01')).toBeNull();
  });

  it('retorna null para data impossível', () => {
    expect(parseBrDate('31/02/2000')).toBeNull();
    expect(parseBrDate('30/13/2000')).toBeNull();
  });

  it('parseia data válida', () => {
    const r = parseBrDate('15/03/1990');
    expect(r?.day).toBe(15);
    expect(r?.month).toBe(3);
    expect(r?.year).toBe(1990);
  });
});

describe('calcAge', () => {
  it('calcula idade corretamente', () => {
    const today = new Date(2024, 5, 15);
    expect(calcAge(new Date(1990, 5, 14), today)).toBe(34);
    expect(calcAge(new Date(1990, 5, 16), today)).toBe(33);
  });
});

describe('birthDateValidator', () => {
  it('passa quando vazio', () => {
    expect(birthDateValidator(new FormControl(''))).toBeNull();
  });

  it('rejeita formato inválido', () => {
    expect(birthDateValidator(new FormControl('abc'))).toEqual({ birthDate: 'invalid' });
  });

  it('rejeita data futura', () => {
    const next = new Date();
    next.setDate(next.getDate() + 1);
    const v = `${String(next.getDate()).padStart(2, '0')}/${String(next.getMonth() + 1).padStart(2, '0')}/${next.getFullYear()}`;
    expect(birthDateValidator(new FormControl(v))).toEqual({ birthDate: 'future' });
  });

  it('rejeita menor de 16', () => {
    const recent = new Date();
    recent.setFullYear(recent.getFullYear() - 10);
    const v = `${String(recent.getDate()).padStart(2, '0')}/${String(recent.getMonth() + 1).padStart(2, '0')}/${recent.getFullYear()}`;
    expect(birthDateValidator(new FormControl(v))).toEqual({ birthDate: 'tooYoung' });
  });

  it('aceita idade plausível', () => {
    expect(birthDateValidator(new FormControl('15/03/1990'))).toBeNull();
  });

  it('rejeita idade muito alta (>120)', () => {
    const old = new Date();
    old.setFullYear(old.getFullYear() - 130);
    const v = `${String(old.getDate()).padStart(2, '0')}/${String(old.getMonth() + 1).padStart(2, '0')}/${old.getFullYear()}`;
    expect(birthDateValidator(new FormControl(v))).toEqual({ birthDate: 'tooOld' });
  });
});
