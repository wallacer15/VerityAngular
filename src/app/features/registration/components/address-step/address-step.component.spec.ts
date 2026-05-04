import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AddressStepComponent } from './address-step.component';
import { RegistrationStore } from '../../../../core/store/registration.store';

describe('AddressStepComponent', () => {
  let fixture: ComponentFixture<AddressStepComponent>;
  let component: AddressStepComponent;
  let store: RegistrationStore;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddressStepComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    fixture = TestBed.createComponent(AddressStepComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(RegistrationStore);
    httpMock = TestBed.inject(HttpTestingController);
    store.reset();
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('cria o componente', () => {
    expect(component).toBeTruthy();
  });

  it('save bloqueia avanço quando inválido', () => {
    expect(component.save()).toBeFalse();
    expect(store.address()).toBeNull();
  });

  it('preenche endereço automaticamente após CEP válido', () => {
    component.form.controls['cep'].setValue('01001-000');

    const req = httpMock.expectOne('https://viacep.com.br/ws/01001000/json/');
    req.flush({
      cep: '01001-000',
      logradouro: 'Praça da Sé',
      bairro: 'Sé',
      localidade: 'São Paulo',
      uf: 'SP',
    });

    fixture.detectChanges();

    expect(component.form.value.endereco).toBe('Praça da Sé');
    expect(component.form.value.cidade).toBe('São Paulo');
    expect(component.form.value.estado).toBe('SP');
  });

  it('mostra erro quando ViaCEP retorna { erro: true }', () => {
    component.form.controls['cep'].setValue('99999-999');
    const req = httpMock.expectOne('https://viacep.com.br/ws/99999999/json/');
    req.flush({ erro: true });
    fixture.detectChanges();
    expect(component.errorMessage()).toContain('não encontrado');
  });

  it('save persiste no store quando válido', () => {
    component.form.setValue({
      cep: '01001-000',
      endereco: 'Praça da Sé',
      bairro: 'Sé',
      cidade: 'São Paulo',
      estado: 'SP',
    });
    const req = httpMock.expectOne('https://viacep.com.br/ws/01001000/json/');
    req.flush({
      cep: '01001-000',
      logradouro: 'Praça da Sé',
      bairro: 'Sé',
      localidade: 'São Paulo',
      uf: 'SP',
    });
    expect(component.save()).toBeTrue();
    expect(store.address()?.cidade).toBe('São Paulo');
  });
});
