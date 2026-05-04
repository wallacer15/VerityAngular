import { formatCurrency, parseCurrency } from './currency';

describe('parseCurrency', () => {
  it('retorna 0 para vazio/null', () => {
    expect(parseCurrency('')).toBe(0);
    expect(parseCurrency(null)).toBe(0);
    expect(parseCurrency(undefined)).toBe(0);
  });

  it('mantém number como está', () => {
    expect(parseCurrency(1500)).toBe(1500);
  });

  it('parseia string formatada', () => {
    expect(parseCurrency('R$ 1.500,00')).toBe(1500);
    expect(parseCurrency('R$ 99,90')).toBe(99.9);
  });
});

describe('formatCurrency', () => {
  it('formata em BRL', () => {
    expect(formatCurrency(1500)).toContain('1.500,00');
  });
});
