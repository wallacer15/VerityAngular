export interface ViaCepResponse {
  cep: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  complemento?: string;
  erro?: boolean;
}

export interface AddressLookup {
  logradouro: string;
  bairro: string;
  cidade: string;
  estado: string;
}

export interface AddressData {
  cep: string;
  endereco: string;
  bairro: string;
  cidade: string;
  estado: string;
}
