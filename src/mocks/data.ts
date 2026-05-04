import type { Profession } from '../app/core/models/profession.model';
import type { ViaCepResponse } from '../app/core/models/address.model';

export const PROFESSIONS: Profession[] = [
  { id: 'frontend', name: 'Desenvolvedor Front-End' },
  { id: 'backend', name: 'Desenvolvedor Back-End' },
  { id: 'fullstack', name: 'Desenvolvedor Full-Stack' },
  { id: 'uxui', name: 'Designer UX/UI' },
  { id: 'po', name: 'Product Owner' },
  { id: 'qa', name: 'QA Engineer' },
  { id: 'devops', name: 'DevOps Engineer' },
  { id: 'data', name: 'Engenheiro de Dados' },
];

export const VIACEP_FIXTURE: ViaCepResponse = {
  cep: '01001-000',
  logradouro: 'Praça da Sé',
  complemento: 'lado ímpar',
  bairro: 'Sé',
  localidade: 'São Paulo',
  uf: 'SP',
};
