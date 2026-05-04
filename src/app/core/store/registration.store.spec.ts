import { TestBed } from '@angular/core/testing';
import { RegistrationStore } from './registration.store';

describe('RegistrationStore', () => {
  let store: RegistrationStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    store = TestBed.inject(RegistrationStore);
  });

  it('inicia vazia no step 0', () => {
    expect(store.personal()).toBeNull();
    expect(store.address()).toBeNull();
    expect(store.professional()).toBeNull();
    expect(store.currentStep()).toBe(0);
    expect(store.completedSteps().size).toBe(0);
  });

  it('setPersonal salva e marca step 0 como concluído', () => {
    store.setPersonal({
      nome: 'João',
      dataNascimento: '01/01/1990',
      cpf: '529.982.247-25',
      telefone: '(11) 99999-8888',
      email: 'a@b.c',
    });
    expect(store.personal()?.nome).toBe('João');
    expect(store.completedSteps().has(0)).toBeTrue();
  });

  it('setAddress salva e marca step 1', () => {
    store.setAddress({
      cep: '01001-000',
      endereco: 'Rua X',
      bairro: 'Centro',
      cidade: 'SP',
      estado: 'SP',
    });
    expect(store.completedSteps().has(1)).toBeTrue();
  });

  it('setProfessional salva e marca step 2', () => {
    store.setProfessional({
      empresa: 'ACME',
      profissao: 'Front',
      salario: 5000,
      tempoEmpresa: '1 ano',
    });
    expect(store.completedSteps().has(2)).toBeTrue();
  });

  it('next/previous transita steps respeitando bordas', () => {
    expect(store.currentStep()).toBe(0);
    store.next();
    expect(store.currentStep()).toBe(1);
    store.previous();
    expect(store.currentStep()).toBe(0);
    store.previous();
    expect(store.currentStep()).toBe(0);

    store.goTo(3);
    store.next();
    expect(store.currentStep()).toBe(3);
  });

  it('previous remove ícones de concluído a partir do passo atual', () => {
    store.setPersonal({
      nome: 'João da Silva',
      dataNascimento: '15/03/1990',
      cpf: '529.982.247-25',
      telefone: '(11) 99999-8888',
      email: 'j@e.c',
    });
    store.setAddress({
      cep: '01001-000',
      endereco: 'Rua X',
      bairro: 'Centro',
      cidade: 'SP',
      estado: 'SP',
    });
    store.goTo(2);
    expect(store.completedSteps().has(0)).toBeTrue();
    expect(store.completedSteps().has(1)).toBeTrue();

    store.previous();
    expect(store.currentStep()).toBe(1);
    expect(store.completedSteps().has(0)).toBeTrue();
    expect(store.completedSteps().has(1)).toBeFalse();

    store.previous();
    expect(store.currentStep()).toBe(0);
    expect(store.completedSteps().size).toBe(0);
  });

  it('goTo move para step específico', () => {
    store.goTo(2);
    expect(store.currentStep()).toBe(2);
  });

  it('reset limpa tudo', () => {
    store.setPersonal({
      nome: 'João',
      dataNascimento: '01/01/1990',
      cpf: '529.982.247-25',
      telefone: '(11) 99999-8888',
      email: 'a@b.c',
    });
    store.goTo(2);
    store.reset();

    expect(store.personal()).toBeNull();
    expect(store.currentStep()).toBe(0);
    expect(store.completedSteps().size).toBe(0);
  });

  it('isComplete e fullRegistration funcionam', () => {
    expect(store.isComplete()).toBeFalse();
    expect(store.fullRegistration()).toBeNull();
    store.setPersonal({
      nome: 'João',
      dataNascimento: '01/01/1990',
      cpf: '529.982.247-25',
      telefone: '(11) 99999-8888',
      email: 'a@b.c',
    });
    store.setAddress({
      cep: '01001-000',
      endereco: 'Rua X',
      bairro: 'Centro',
      cidade: 'SP',
      estado: 'SP',
    });
    store.setProfessional({
      empresa: 'ACME',
      profissao: 'Front',
      salario: 5000,
      tempoEmpresa: '1 ano',
    });
    expect(store.isComplete()).toBeTrue();
    expect(store.fullRegistration()).not.toBeNull();
  });
});
