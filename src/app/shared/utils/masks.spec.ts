import { applyMask, maskCep, maskCpf, maskData, maskMoeda, maskTelefone, unmaskDigits } from './masks';

describe('masks', () => {
  it('formata CPF', () => {
    expect(maskCpf('52998224725')).toBe('529.982.247-25');
    expect(maskCpf('5299')).toBe('529.9');
    expect(maskCpf('999999999999')).toBe('999.999.999-99');
  });

  it('formata CEP', () => {
    expect(maskCep('01001000')).toBe('01001-000');
    expect(maskCep('01001')).toBe('01001');
    expect(maskCep('01001000999')).toBe('01001-000');
  });

  it('formata telefone fixo e celular', () => {
    expect(maskTelefone('1133334444')).toBe('(11) 3333-4444');
    expect(maskTelefone('11999998888')).toBe('(11) 99999-8888');
  });

  it('formata data', () => {
    expect(maskData('01012024')).toBe('01/01/2024');
    expect(maskData('0101')).toBe('01/01');
  });

  it('formata moeda', () => {
    expect(maskMoeda('150000')).toContain('1.500,00');
    expect(maskMoeda('')).toBe('');
  });

  it('unmask só dígitos', () => {
    expect(unmaskDigits('(11) 99999-8888')).toBe('11999998888');
  });

  it('applyMask roteia tipos', () => {
    expect(applyMask('cpf', '52998224725')).toBe('529.982.247-25');
    expect(applyMask('cep', '01001000')).toBe('01001-000');
    expect(applyMask('telefone', '11999998888')).toBe('(11) 99999-8888');
    expect(applyMask('data', '01012024')).toBe('01/01/2024');
    expect(applyMask('moeda', '150000')).toContain('1.500,00');
  });
});
