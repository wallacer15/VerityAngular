import { TestBed } from '@angular/core/testing';
import { jsPDF } from 'jspdf';
import { PdfService } from './pdf.service';
import type { FullRegistration } from '../models/registration.model';

const FIXTURE: FullRegistration = {
  personal: {
    nome: 'João da Silva',
    dataNascimento: '01/01/1990',
    cpf: '529.982.247-25',
    telefone: '(11) 99999-8888',
    email: 'joao@example.com',
  },
  address: {
    cep: '01001-000',
    endereco: 'Praça da Sé',
    bairro: 'Sé',
    cidade: 'São Paulo',
    estado: 'SP',
  },
  professional: {
    empresa: 'ACME',
    profissao: 'Desenvolvedor Front-End',
    salario: 8000,
    tempoEmpresa: '2 anos',
  },
};

describe('PdfService', () => {
  let service: PdfService;
  let saveSpy: jasmine.Spy;
  let doc: jsPDF;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PdfService);
    doc = new jsPDF();
    saveSpy = spyOn(doc, 'save').and.stub();
    spyOn(service, 'createDoc').and.returnValue(doc);
  });

  it('gera PDF e chama save com filename padrão', () => {
    service.exportRegistration(FIXTURE);
    expect(saveSpy).toHaveBeenCalledTimes(1);
    expect(saveSpy).toHaveBeenCalledWith('cadastro.pdf');
  });

  it('respeita filename customizado', () => {
    service.exportRegistration(FIXTURE, 'meu.pdf');
    expect(saveSpy).toHaveBeenCalledWith('meu.pdf');
  });

  it('omite campos opcionais vazios sem quebrar', () => {
    const noTempo: FullRegistration = {
      ...FIXTURE,
      professional: { ...FIXTURE.professional, tempoEmpresa: '' },
    };
    expect(() => service.exportRegistration(noTempo)).not.toThrow();
    expect(saveSpy).toHaveBeenCalled();
  });
});
