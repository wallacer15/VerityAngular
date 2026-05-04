import { FormControl } from '@angular/forms';
import { cpfValidator, isValidCpf } from './cpf.validator';

describe('cpfValidator', () => {
  it('aceita CPFs válidos', () => {
    expect(isValidCpf('529.982.247-25')).toBeTrue();
    expect(isValidCpf('11144477735')).toBeTrue();
  });

  it('rejeita CPFs inválidos', () => {
    expect(isValidCpf('529.982.247-26')).toBeFalse();
    expect(isValidCpf('123.456.789-00')).toBeFalse();
  });

  it('rejeita dígitos repetidos', () => {
    expect(isValidCpf('111.111.111-11')).toBeFalse();
    expect(isValidCpf('00000000000')).toBeFalse();
  });

  it('rejeita comprimento inválido', () => {
    expect(isValidCpf('123')).toBeFalse();
    expect(isValidCpf('')).toBeFalse();
  });

  it('passa pelo validator quando vazio (deixa required tratar)', () => {
    const control = new FormControl('');
    expect(cpfValidator(control)).toBeNull();
  });

  it('retorna { cpf: true } quando inválido', () => {
    const control = new FormControl('111.111.111-11');
    expect(cpfValidator(control)).toEqual({ cpf: true });
  });

  it('retorna null quando válido', () => {
    const control = new FormControl('529.982.247-25');
    expect(cpfValidator(control)).toBeNull();
  });
});
