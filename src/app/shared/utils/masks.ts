export type MaskType = 'cpf' | 'cep' | 'telefone' | 'data' | 'moeda';

const onlyDigits = (v: string): string => v.replace(/\D/g, '');

export function maskCpf(value: string): string {
  const d = onlyDigits(value).slice(0, 11);
  return d
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

export function maskCep(value: string): string {
  const d = onlyDigits(value).slice(0, 8);
  return d.replace(/(\d{5})(\d)/, '$1-$2');
}

export function maskTelefone(value: string): string {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length <= 10) {
    return d.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{4})(\d)/, '$1-$2');
  }
  return d.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2');
}

export function maskData(value: string): string {
  const d = onlyDigits(value).slice(0, 8);
  return d.replace(/(\d{2})(\d)/, '$1/$2').replace(/(\d{2})(\d)/, '$1/$2');
}

export function maskMoeda(value: string): string {
  const d = onlyDigits(value);
  if (!d) {
    return '';
  }
  const number = Number(d) / 100;
  return number.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  });
}

export function applyMask(type: MaskType, value: string): string {
  switch (type) {
    case 'cpf':
      return maskCpf(value);
    case 'cep':
      return maskCep(value);
    case 'telefone':
      return maskTelefone(value);
    case 'data':
      return maskData(value);
    case 'moeda':
      return maskMoeda(value);
  }
}

export function unmaskDigits(value: string): string {
  return onlyDigits(value);
}
