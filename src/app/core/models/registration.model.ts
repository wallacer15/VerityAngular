import type { AddressData } from './address.model';

export interface PersonalData {
  nome: string;
  dataNascimento: string;
  cpf: string;
  telefone: string;
  email: string;
}

export interface ProfessionalData {
  empresa: string;
  profissao: string;
  salario: number;
  tempoEmpresa: string;
}

export interface FullRegistration {
  personal: PersonalData;
  address: AddressData;
  professional: ProfessionalData;
}
